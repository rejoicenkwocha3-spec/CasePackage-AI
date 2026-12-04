import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Terms of Service — CasePackage AI" };
export default function Page() {
  const s: [string, string][] = [["Use of the service","CasePackage AI is a drafting and organisation tool for legal professionals. It does not provide legal advice."],["Professional responsibility","You are responsible for reviewing all output before relying on or sending it."],["Billing","Paid plans are billed through our payment provider. Plans activate after payment is verified."],["Availability","We work to keep the service available but do not guarantee uninterrupted access."]];
  return (<SiteShell><PageHero eyebrow="Legal" title="Terms of Service" /><section className="container-x max-w-3xl space-y-8 pb-24">{s.map(([h, b]) => <div key={h}><h2 className="text-2xl">{h}</h2><p className="mt-2 text-lg leading-relaxed text-white/70">{b}</p></div>)}<p className="border-t border-white/10 pt-6 text-sm text-white/45">Draft policy text provided for launch. Have qualified counsel review before relying on it.</p></section></SiteShell>);
}
