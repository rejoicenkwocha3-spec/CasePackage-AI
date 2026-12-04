"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function NewCaseForm() {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget);
    const { data, error } = await createClient().from("cases").insert({ client_name: f.get("client_name"), incident_date: f.get("incident_date") || null, incident_type: f.get("incident_type") || null, insurer: f.get("insurer") || null, policy_limit: f.get("policy_limit") || null }).select("id").single();
    setBusy(false);
    if (error) return setErr(error.message);
    router.push(`/dashboard/cases/${data.id}`);
  }
  return (<form onSubmit={submit} className="grid gap-3 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-5">
    <input name="client_name" required placeholder="Client name" className="field md:col-span-2" /><input name="incident_date" type="date" className="field" />
    <input name="incident_type" placeholder="Incident type" className="field" /><input name="insurer" placeholder="Insurer" className="field" />
    <input name="policy_limit" type="number" step="0.01" min="0" placeholder="Policy limit ($)" className="field" />
    <div className="md:col-span-5 flex items-center gap-4"><button className="btn-blue" disabled={busy}>{busy ? "Creating…" : "Create case"}</button>{err && <span role="alert" className="text-sm text-red-700">{err}</span>}</div></form>);
}
