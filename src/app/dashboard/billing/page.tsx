import { createClient } from "@/lib/supabase/server";
import { plans } from "@/lib/content";
export default async function Billing() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: sub } = await supabase.from("subscriptions").select("plan,status").eq("user_id", user!.id).maybeSingle();
  const current = sub?.status === "active" ? sub.plan : "free";
  return (<div className="mx-auto max-w-5xl space-y-8"><h1 className="h-serif text-4xl">Billing</h1>
    <div className="rounded-2xl bg-white p-6 shadow-sm">Current plan: <b className="capitalize" data-testid="plan">{current}</b>{current === "free" && <span className="text-neutral-500"> · 2 demand letters / month</span>}</div>
    <div className="grid gap-4 md:grid-cols-3">{plans.map((p) => (<div key={p.id} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm"><div className="text-lg font-semibold">{p.name}</div><div className="text-4xl font-semibold">${p.price}<span className="text-base font-normal text-neutral-500">/mo</span></div><ul className="mt-4 flex-1 space-y-1 text-sm text-neutral-600">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>{current === p.id ? <span className="mt-5 text-center text-sm text-emerald-700">Your plan</span> : <a href={p.link} target="_blank" rel="noopener" className="btn-blue mt-5">Upgrade — pay on Selar</a>}</div>))}</div>
    <p className="text-sm text-neutral-500">Payments are processed by Selar. Your plan activates after our team verifies the payment against your account email ({user!.email}); returning from checkout alone does not change your plan.</p></div>);
}
