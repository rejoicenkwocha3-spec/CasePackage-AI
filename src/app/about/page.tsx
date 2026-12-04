import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "About — CasePackage AI" };
export default function About() {
  return (<SiteShell><PageHero eyebrow="About" title="Giving injury lawyers their time back">We build software that handles the first draft so attorneys and case managers can focus on clients and strategy.</PageHero>
    <section className="container-x grid gap-5 pb-20 md:grid-cols-3">{[["Attorney in the loop", "Every AI output is a draft for professional review."], ["Numbers you can trust", "Dollar figures come from deterministic calculation, never from a language model."], ["Client confidentiality", "Data is isolated per account and stored privately."]].map(([a, b]) => <div key={a} className="rounded-2xl border border-white/15 p-8"><div className="h-serif text-2xl">{a}</div><p className="mt-3 text-white/65">{b}</p></div>)}</section>
    <section id="security" className="container-x pb-24"><h2 className="h-serif text-4xl">Security</h2><p className="mt-4 max-w-2xl text-lg text-white/65">Authentication and storage run on Supabase with row-level security. Connections are encrypted in transit, and each user can only read their own matters and files.</p></section></SiteShell>);
}
