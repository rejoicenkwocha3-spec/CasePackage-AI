"use client";
import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { SetupNotice } from "./SetupNotice";

type Ev = { id: string; provider: string; category: string; event_date: string; description: string | null; billed_amount: number };
type Doc = { id: string; file_name: string; storage_path: string };
type Letter = { id: string; content: string; created_at: string; medical_specials: number | null };
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export function CaseWorkspace({ caseId }: { caseId: string }) {
  const supabase = createClient();
  const [c, setC] = useState<any>(null); const [evs, setEvs] = useState<Ev[]>([]); const [docs, setDocs] = useState<Doc[]>([]); const [letters, setLetters] = useState<Letter[]>([]);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(""); const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const a = await supabase.from("cases").select("*").eq("id", caseId).single();
    if (a.error) return setErr(a.error.message);
    setC(a.data);
    const [e, d, l] = await Promise.all([
      supabase.from("medical_events").select("*").eq("case_id", caseId).order("event_date"),
      supabase.from("case_documents").select("*").eq("case_id", caseId).order("created_at", { ascending: false }),
      supabase.from("demand_letters").select("*").eq("case_id", caseId).order("created_at", { ascending: false }),
    ]);
    setEvs((e.data as Ev[]) ?? []); setDocs((d.data as Doc[]) ?? []); setLetters((l.data as Letter[]) ?? []);
  }, [caseId]); // eslint-disable-line
  useEffect(() => { load(); }, [load]);

  const specials = evs.reduce((s, e) => s + Number(e.billed_amount), 0);

  async function saveDetails(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget); setBusy("details");
    const { error } = await supabase.from("cases").update({ injuries: f.get("injuries"), facts: f.get("facts"), insurer: f.get("insurer"), policy_limit: f.get("policy_limit") || null }).eq("id", caseId);
    setBusy(""); setMsg(error ? error.message : "Case details saved."); load();
  }
  async function addEvent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); setBusy("event");
    const { error } = await supabase.from("medical_events").insert({ case_id: caseId, provider: f.get("provider"), category: f.get("category"), event_date: f.get("event_date"), description: f.get("description"), billed_amount: Number(f.get("billed_amount") || 0) });
    setBusy(""); if (error) setMsg(error.message); else form.reset(); load();
  }
  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return; setBusy("upload");
    const { data: { user } } = await supabase.auth.getUser();
    const path = `${user!.id}/${caseId}/${Date.now()}-${file.name.replace(/[^\w.\-]/g, "_")}`;
    const up = await supabase.storage.from("case-files").upload(path, file);
    if (up.error) { setBusy(""); return setMsg(up.error.message); }
    const { error } = await supabase.from("case_documents").insert({ case_id: caseId, file_name: file.name, storage_path: path, size_bytes: file.size });
    setBusy(""); setMsg(error ? error.message : "File uploaded."); e.target.value = ""; load();
  }
  async function openDoc(d: Doc) { const { data } = await supabase.storage.from("case-files").createSignedUrl(d.storage_path, 60); if (data) window.open(data.signedUrl, "_blank"); }
  async function generate() {
    setBusy("ai"); setMsg("");
    const { data: { session } } = await supabase.auth.getSession();
    const r = await fetch("/api/demand", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${session?.access_token}` }, body: JSON.stringify({ caseId }) });
    const j = await r.json(); setBusy("");
    if (!r.ok) return setMsg(j.error ?? "Generation failed."); setMsg("Demand letter generated."); load();
  }

  if (err) return <SetupNotice message={err} />;
  if (!c) return <p>Loading case…</p>;
  return (<div className="mx-auto max-w-5xl space-y-8">
    <div><div className="text-sm text-neutral-500">Case</div><h1 className="h-serif text-4xl">{c.client_name}</h1></div>
    {msg && <p role="status" className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-900">{msg}</p>}
    <section className="rounded-2xl bg-white p-6 shadow-sm"><h2 className="mb-4 text-xl font-semibold">Facts & coverage</h2>
      <form onSubmit={saveDetails} className="grid gap-3 md:grid-cols-2">
        <textarea name="facts" defaultValue={c.facts ?? ""} rows={4} placeholder="Facts of the incident and liability" className="field md:col-span-2" />
        <textarea name="injuries" defaultValue={c.injuries ?? ""} rows={3} placeholder="Injuries and diagnoses" className="field md:col-span-2" />
        <input name="insurer" defaultValue={c.insurer ?? ""} placeholder="Insurer" className="field" /><input name="policy_limit" type="number" step="0.01" defaultValue={c.policy_limit ?? ""} placeholder="Policy limit" className="field" />
        <button className="btn-blue md:w-40" disabled={busy === "details"}>Save details</button></form></section>
    <section className="rounded-2xl bg-white p-6 shadow-sm"><div className="mb-4 flex items-end justify-between"><h2 className="text-xl font-semibold">Care timeline</h2><div className="text-right"><div className="text-xs text-neutral-500">Medical specials (calculated)</div><div className="text-2xl font-semibold" data-testid="specials">{money(specials)}</div></div></div>
      <form onSubmit={addEvent} className="grid gap-3 md:grid-cols-6">
        <input name="provider" required placeholder="Provider" className="field md:col-span-2" />
        <select name="category" className="field">{["Physical Therapy", "Imaging", "Orthopedic Surgeon", "Emergency", "Primary Care", "Other"].map((x) => <option key={x}>{x}</option>)}</select>
        <input name="event_date" type="date" required className="field" /><input name="billed_amount" type="number" step="0.01" min="0" placeholder="Billed $" className="field" /><button className="btn-blue" disabled={busy === "event"}>Add</button>
        <input name="description" placeholder="Notes (optional)" className="field md:col-span-6" /></form>
      <ul className="mt-5 divide-y">{evs.map((e) => <li key={e.id} className="flex justify-between py-3 text-sm"><span><b>{e.provider}</b> · {e.category} · {e.event_date}{e.description ? ` — ${e.description}` : ""}</span><span>{money(Number(e.billed_amount))}</span></li>)}{!evs.length && <li className="py-3 text-sm text-neutral-500">No treatment recorded yet.</li>}</ul></section>
    <section className="rounded-2xl bg-white p-6 shadow-sm"><h2 className="mb-4 text-xl font-semibold">Documents</h2>
      <input type="file" onChange={upload} disabled={busy === "upload"} className="text-sm" />
      <ul className="mt-4 divide-y">{docs.map((d) => <li key={d.id} className="py-2 text-sm"><button className="text-brand hover:underline" onClick={() => openDoc(d)}>{d.file_name}</button></li>)}{!docs.length && <li className="py-2 text-sm text-neutral-500">No files uploaded.</li>}</ul></section>
    <section className="rounded-2xl bg-white p-6 shadow-sm"><div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">Demand letters</h2><button onClick={generate} disabled={busy === "ai"} className="btn-blue">{busy === "ai" ? "Generating…" : "Generate demand letter"}</button></div>
      {letters.map((l) => <article key={l.id} className="mb-4 rounded-xl border p-5"><div className="mb-2 text-xs text-neutral-500">{new Date(l.created_at).toLocaleString()} · specials {money(Number(l.medical_specials ?? 0))} · AI draft — attorney review required</div><pre className="whitespace-pre-wrap font-serif text-[15px] leading-relaxed">{l.content}</pre></article>)}
      {!letters.length && <p className="text-sm text-neutral-500">No letters yet.</p>}</section>
  </div>);
}
