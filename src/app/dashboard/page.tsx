import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { NewCaseForm } from "@/components/NewCaseForm";
import { SetupNotice } from "@/components/SetupNotice";
export default async function Dashboard() {
  const supabase = await createClient();
  const { data: cases, error } = await supabase.from("cases").select("id,client_name,incident_type,status,created_at,policy_limit").order("created_at", { ascending: false });
  const { count: letters } = await supabase.from("demand_letters").select("id", { count: "exact", head: true });
  return (<div className="mx-auto max-w-5xl space-y-8">
    <h1 className="h-serif text-4xl">Cases</h1>
    {error && <SetupNotice message={error.message} />}
    <div className="grid gap-4 sm:grid-cols-3">{[["Active cases", cases?.length ?? 0], ["Demand letters", letters ?? 0], ["Stage", "Pre-litigation"]].map(([a, b]) => <div key={a as string} className="rounded-2xl bg-white p-5 shadow-sm"><div className="text-sm text-neutral-500">{a}</div><div className="mt-1 text-3xl font-semibold">{b}</div></div>)}</div>
    <NewCaseForm />
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      {cases?.length ? cases.map((c) => (<Link key={c.id} href={`/dashboard/cases/${c.id}`} className="flex items-center justify-between border-b px-6 py-4 last:border-0 hover:bg-neutral-50"><div><div className="font-medium">{c.client_name}</div><div className="text-sm text-neutral-500">{c.incident_type || "Incident type not set"}</div></div><span className="rounded-full bg-neutral-100 px-3 py-1 text-xs capitalize">{c.status}</span></Link>)) : <p className="p-8 text-center text-neutral-500">No cases yet. Create your first case above.</p>}
    </div></div>);
}
