import { Header } from "./Header";
import { Footer } from "./Footer";
import { createClient } from "@/lib/supabase/server";
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (<><Header loggedIn={!!user} /><main>{children}</main><Footer /></>);
}
