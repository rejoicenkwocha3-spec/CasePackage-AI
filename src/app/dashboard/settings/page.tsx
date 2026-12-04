import { createClient } from "@/lib/supabase/server";
import { SettingsForm } from "@/components/SettingsForm";
export default async function Settings() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: p } = await supabase.from("profiles").select("full_name,firm_name").eq("id", user!.id).maybeSingle();
  return (<div className="mx-auto max-w-2xl space-y-6"><h1 className="h-serif text-4xl">Settings</h1><div className="rounded-2xl bg-white p-6 shadow-sm"><div className="text-sm text-neutral-500">Email</div><div>{user!.email}</div></div>
    <SettingsForm fullName={p?.full_name ?? user!.user_metadata?.full_name ?? ""} firmName={p?.firm_name ?? user!.user_metadata?.firm_name ?? ""} /></div>);
}
