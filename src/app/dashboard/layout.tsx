import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/Logo";
export const dynamic = "force-dynamic";
export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const links = [["/dashboard", "Cases"], ["/dashboard/billing", "Billing"], ["/dashboard/settings", "Settings"]];
  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 md:flex">
      <aside className="bg-black p-5 text-white md:min-h-screen md:w-64">
        <Link href="/"><Logo /></Link>
        <nav className="mt-8 flex gap-2 overflow-x-auto md:flex-col">{links.map(([h, l]) => <Link key={h} href={h} className="rounded-lg px-3 py-2 text-[15px] text-white/80 hover:bg-white/10 hover:text-white">{l}</Link>)}</nav>
        <div className="mt-8 hidden border-t border-white/10 pt-5 text-sm text-white/50 md:block"><div className="truncate" data-testid="user-email">{user.email}</div>
          <form action="/auth/signout" method="post"><button className="mt-3 text-white/80 hover:text-white">Sign out</button></form></div>
        <form action="/auth/signout" method="post" className="mt-4 md:hidden"><button className="text-sm text-white/80">Sign out ({user.email})</button></form>
      </aside>
      <main className="flex-1 p-5 md:p-10">{children}</main>
    </div>
  );
}
