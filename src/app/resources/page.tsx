import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { articles } from "@/lib/detail";
export const metadata = { title: "Resources — CasePackage AI" };
export default function Resources() {
  return (<SiteShell><PageHero eyebrow="Resources" title="Playbooks for modern injury practice">Practical guides on organising treatment records, building demand packages and negotiating with context.</PageHero>
    <section className="container-x grid gap-5 pb-24 md:grid-cols-3">{articles.map((a) => <Link key={a.slug} href={`/resources/${a.slug}`} className="group rounded-2xl border border-white/15 p-7 transition hover:border-white/40"><div className="text-xs uppercase tracking-widest text-white/40">Guide · {a.read}</div><h3 className="h-serif mt-3 text-2xl">{a.title}</h3><div className="mt-6 text-brand group-hover:underline">Read guide →</div></Link>)}</section></SiteShell>);
}
