import { createClient } from "@/lib/supabase/server";
import { SettingsForm } from "@/components/SettingsForm";
export default async function Settings() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (<div className="mx-auto max-w-2xl space-y-6"><h1 className="h-serif text-4xl">Settings</h1><div className="rounded-2xl bg-white p-6 shadow-sm"><div className="text-sm text-neutral-500">Email</div><div>{user!.email}</div></div>
    <SettingsForm fullName={user!.user_metadata?.full_name ?? ""} firmName={user!.user_metadata?.firm_name ?? ""} /></div>);
}
