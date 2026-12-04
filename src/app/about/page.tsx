import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "About — CasePackage AI" };
export default function About() {
  return (<SiteShell><PageHero eyebrow="About" title="Giving injury lawyers their time back">We build software that handles the first draft so attorneys and case managers can focus on clients and strategy.</PageHero>
    <section className="container-x grid gap-5 pb-20 md:grid-cols-3">{[["Attorney in the loop", "Every AI output is a draft for professional review."], ["Numbers you can trust", "Dollar figures come from deterministic calculation, never from a language model."], ["Client confidentiality", "Data is isolated per account and stored privately."]].map(([a, b]) => <div key={a} className="rounded-2xl border border-white/15 p-8"><div className="h-serif text-2xl">{a}</div><p className="mt-3 text-white/65">{b}</p></div>)}</section>
    <section className="border-t border-white/10 py-20"><div className="container-x grid gap-10 md:grid-cols-2"><div><h2 className="h-serif text-4xl">Our approach</h2></div><div className="space-y-5 text-lg text-white/70"><p>Personal injury work is document-heavy and deadline-driven. Most of the time goes into assembling facts, not applying judgment.</p><p>We focus on the assembly: structuring intake, tracking treatment, and drafting the demand, while leaving every decision with the attorney.</p></div></div></section>
    <section id="security" className="border-t border-white/10 py-20"><div className="container-x"><h2 className="h-serif text-4xl">Security</h2><p className="mt-4 max-w-2xl text-lg text-white/65">Authentication and storage run on Supabase with row-level security. Connections are encrypted in transit, and each user can only read their own matters and files.</p><Link href="/security" className="btn-ghost mt-6">Security details</Link></div></section>
    <section className="py-24 text-center"><div className="container-x"><h2 className="h-serif text-5xl">Questions? Talk with us</h2><Link href="/contact" className="btn-blue mt-8">Contact</Link></div></section></SiteShell>);
}
