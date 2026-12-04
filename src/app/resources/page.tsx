import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Resources — CasePackage AI" };
export default function Resources() {
  return (<SiteShell><PageHero eyebrow="Resources" title="Playbooks for modern injury practice">Practical guides on organising treatment records, building demand packages and negotiating with context.</PageHero>
    <section className="container-x grid gap-5 pb-24 md:grid-cols-3">{["Building a care timeline that carriers can't dispute", "What belongs in a send-ready demand package", "Preparing for policy-limit negotiations", "Intake checklists that prevent missed deadlines", "Using AI drafts responsibly in a law firm", "Tracking medical specials without spreadsheets"].map((t) => <article key={t} className="rounded-2xl border border-white/15 p-7"><div className="text-xs uppercase tracking-widest text-white/40">Guide · Coming soon</div><h3 className="h-serif mt-3 text-2xl">{t}</h3></article>)}</section></SiteShell>);
}
