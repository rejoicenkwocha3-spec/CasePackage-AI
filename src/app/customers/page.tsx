import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Customers — CasePackage AI" };
const personas = [["Solo practitioners", "Run a larger caseload without adding headcount.", ["One workspace instead of folders and spreadsheets", "First drafts in minutes", "Plans from $47/month"]], ["Mid-size firms", "Standardise demand quality across attorneys.", ["Consistent case structure", "Shared treatment records", "Per-user data isolation"]], ["High-volume teams", "Move staff from drafting to client care.", ["Higher monthly letter limits", "Onboarding call and named contact", "Built for repeatable workflows"]]] as const;
export default function Customers() {
  return (<SiteShell><PageHero eyebrow="Customers" title="Built with injury firms, for injury firms">CasePackage AI is new. We are onboarding our first firms and will publish verified results and case studies here once firms approve them.</PageHero>
    <section className="container-x grid gap-5 pb-20 md:grid-cols-3">{personas.map(([a, b, l]) => <div key={a} className="rounded-2xl border border-white/15 p-8"><div className="h-serif text-3xl">{a}</div><p className="mt-3 text-white/65">{b}</p><ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[15px]">{l.map((x) => <li key={x} className="flex gap-2"><span className="text-brand">✓</span>{x}</li>)}</ul></div>)}</section>
    <section id="results" className="border-t border-white/10 py-20"><div className="container-x"><h2 className="h-serif text-4xl">Results</h2><p className="mt-4 max-w-2xl text-lg text-white/65">We won't publish numbers we can't verify. Early-access firms will appear here with their approved outcomes.</p><Link href="/contact" className="btn-ghost mt-8">Become an early-access firm</Link></div></section></SiteShell>);
}
