import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Customers — CasePackage AI" };
export default function Customers() {
  return (<SiteShell><PageHero eyebrow="Customers" title="Built with injury firms, for injury firms">CasePackage AI is new. We are onboarding our first firms and will publish verified results and case studies here as they are approved.</PageHero>
    <section id="results" className="container-x grid gap-5 pb-24 md:grid-cols-3">{[["Solo practices", "Run a larger caseload without adding headcount."], ["Mid-size firms", "Standardise demand quality across attorneys."], ["High-volume teams", "Move staff from drafting to client care."]].map(([a, b]) => <div key={a} className="rounded-2xl border border-white/15 p-8"><div className="h-serif text-3xl">{a}</div><p className="mt-3 text-white/65">{b}</p></div>)}</section></SiteShell>);
}
