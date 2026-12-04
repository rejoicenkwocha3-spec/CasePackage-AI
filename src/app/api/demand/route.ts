import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { z } from "zod";

const body = z.object({ caseId: z.string().uuid() });
const PLAN_LIMITS: Record<string, number> = { free: 2, starter: 10, growth: 40, firm: 200 };

export async function POST(req: Request) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  // Per-request client carrying the user's JWT so Row Level Security applies to every query.
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { cookies: { getAll: () => [], setAll: () => {} }, global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data: { user } } = await supabase.auth.getUser(token);
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "AI generation is not configured yet. Set GEMINI_API_KEY on the server." }, { status: 503 });

  const { data: c, error } = await supabase.from("cases").select("*").eq("id", parsed.data.caseId).single();
  if (error || !c) return NextResponse.json({ error: "Case not found." }, { status: 404 });
  const { data: evs } = await supabase.from("medical_events").select("*").eq("case_id", c.id).order("event_date");

  const { data: sub } = await supabase.from("subscriptions").select("plan,status").eq("user_id", user.id).maybeSingle();
  const plan = sub?.status === "active" ? sub.plan : "free";
  const since = new Date(); since.setDate(1); since.setHours(0, 0, 0, 0);
  const { count } = await supabase.from("demand_letters").select("id", { count: "exact", head: true }).gte("created_at", since.toISOString());
  if ((count ?? 0) >= (PLAN_LIMITS[plan] ?? 2)) return NextResponse.json({ error: `Monthly demand-letter limit reached for the ${plan} plan. Upgrade on the Billing page.` }, { status: 402 });

  // Deterministic arithmetic: the model never calculates dollar figures.
  const specials = (evs ?? []).reduce((s, e) => s + Number(e.billed_amount), 0);
  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
  const facts = {
    client: c.client_name, incident_date: c.incident_date, incident_type: c.incident_type, facts: c.facts, injuries: c.injuries, insurer: c.insurer,
    policy_limit: c.policy_limit ? fmt(Number(c.policy_limit)) : null,
    treatment: (evs ?? []).map((e) => `${e.event_date} — ${e.provider} (${e.category}): ${fmt(Number(e.billed_amount))}${e.description ? ` — ${e.description}` : ""}`),
    total_medical_specials: fmt(specials),
  };
  const prompt = `You are drafting a personal injury pre-litigation demand letter for attorney review. Use ONLY the facts below. Do not invent facts, names, dates or dollar amounts; where information is missing write "[ATTORNEY TO CONFIRM: ...]". Use the total medical specials figure exactly as given and do not compute any other totals. Sections: Introduction, Liability, Injuries and Treatment, Damages, Demand.\n\nCASE DATA (JSON):\n${JSON.stringify(facts, null, 2)}`;

  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
  if (!r.ok) return NextResponse.json({ error: "The AI provider returned an error. Please try again." }, { status: 502 });
  const j = await r.json();
  const text: string | undefined = j?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join("");
  if (!text) return NextResponse.json({ error: "The AI returned an empty response." }, { status: 502 });

  const ins = await supabase.from("demand_letters").insert({ case_id: c.id, user_id: user.id, content: text, medical_specials: specials });
  if (ins.error) return NextResponse.json({ error: ins.error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
