"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function ContactForm() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle"); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("busy");
    const f = new FormData(e.currentTarget);
    const { error } = await createClient().from("contact_messages").insert({ name: f.get("name"), email: f.get("email"), message: f.get("message") });
    if (error) { setState("err"); setMsg("We couldn't save your message right now. Please try again later."); } else setState("ok");
  }
  if (state === "ok") return <p className="rounded-xl bg-emerald-50 p-5 text-emerald-800">Thanks — we'll be in touch shortly.</p>;
  return (<form onSubmit={submit} className="space-y-4 rounded-2xl bg-white p-8 text-neutral-900">
    <input name="name" required placeholder="Your name" className="field" /><input name="email" type="email" required placeholder="Work email" className="field" />
    <textarea name="message" required rows={5} placeholder="How can we help?" className="field" />
    {state === "err" && <p className="text-sm text-red-700">{msg}</p>}<button className="btn-blue" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send message"}</button></form>);
}
