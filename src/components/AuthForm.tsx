"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "./Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const titles: Record<Mode, string> = { login: "Sign in to CasePackage AI", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" };

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [firm, setFirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setInfo(null); setBusy(true);
    const supabase = createClient();
    const origin = window.location.origin;
    try {
      if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name, firm_name: firm }, emailRedirectTo: `${origin}/auth/callback` } });
        if (error) throw error;
        if (data.session) { router.push("/dashboard"); router.refresh(); return; }
        setInfo("Account created. Check your email to confirm your address, then sign in.");
      } else if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(params.get("next")?.startsWith("/") ? params.get("next")! : "/dashboard"); router.refresh();
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setInfo("If an account exists for that email, a reset link is on its way.");
      } else {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        router.push("/dashboard"); router.refresh();
      }
    } catch (err: any) {
      setError(err?.message ?? "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-5 py-12">
      <Link href="/" className="mb-10"><Logo /></Link>
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-neutral-900 shadow-2xl">
        <h1 className="h-serif text-3xl">{titles[mode]}</h1>
        <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate={false}>
          {mode === "signup" && (<>
            <label className="block text-sm font-medium">Full name<input className="field mt-1" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" /></label>
            <label className="block text-sm font-medium">Firm name<input className="field mt-1" value={firm} onChange={(e) => setFirm(e.target.value)} autoComplete="organization" /></label>
          </>)}
          {mode !== "reset" && <label className="block text-sm font-medium">Work email<input type="email" className="field mt-1" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>}
          {mode !== "forgot" && <label className="block text-sm font-medium">{mode === "reset" ? "New password" : "Password"}<input type="password" className="field mt-1" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={mode === "login" ? undefined : 8} autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>}
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          {info && <p role="status" className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{info}</p>}
          <button className="btn-blue w-full" disabled={busy}>{busy ? "Please wait…" : { login: "Sign In", signup: "Get Started", forgot: "Send reset link", reset: "Update password" }[mode]}</button>
        </form>
        <div className="mt-6 space-y-2 text-center text-sm text-neutral-600">
          {mode === "login" && (<><p><Link className="text-brand" href="/forgot-password">Forgot your password?</Link></p><p>New here? <Link className="text-brand" href="/signup">Create an account</Link></p></>)}
          {mode === "signup" && <p>Already have an account? <Link className="text-brand" href="/login">Sign in</Link></p>}
          {mode === "forgot" && <p><Link className="text-brand" href="/login">Back to sign in</Link></p>}
        </div>
      </div>
    </div>
  );
}
