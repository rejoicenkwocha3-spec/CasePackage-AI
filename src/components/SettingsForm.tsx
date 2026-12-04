"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function SettingsForm({ fullName, firmName }: { fullName: string; firmName: string }) {
  const [msg, setMsg] = useState(""); const [pw, setPw] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget); const s = createClient();
    const { data: { user } } = await s.auth.getUser();
    const { error } = await s.from("profiles").upsert({ id: user!.id, full_name: f.get("full_name"), firm_name: f.get("firm_name") });
    setMsg(error ? error.message : "Profile saved.");
  }
  async function changePw(e: React.FormEvent) { e.preventDefault(); const { error } = await createClient().auth.updateUser({ password: pw }); setMsg(error ? error.message : "Password updated."); setPw(""); }
  return (<>{msg && <p role="status" className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-900">{msg}</p>}
    <form onSubmit={save} className="space-y-3 rounded-2xl bg-white p-6 shadow-sm"><input name="full_name" defaultValue={fullName} placeholder="Full name" className="field" /><input name="firm_name" defaultValue={firmName} placeholder="Firm name" className="field" /><button className="btn-blue">Save profile</button></form>
    <form onSubmit={changePw} className="space-y-3 rounded-2xl bg-white p-6 shadow-sm"><input type="password" minLength={8} required value={pw} onChange={(e) => setPw(e.target.value)} placeholder="New password" className="field" /><button className="btn-blue">Change password</button></form></>);
}
