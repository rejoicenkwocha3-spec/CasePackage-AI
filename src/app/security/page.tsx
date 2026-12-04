import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Security — CasePackage AI" };
export default function Page() {
  const s: [string, string][] = [["Account isolation","Every table uses row-level security so a signed-in user can only read and write their own records."],["File storage","Uploaded files sit in a private bucket. Access uses short-lived signed links."],["Encryption","All traffic uses HTTPS. Data at rest is encrypted by our database and storage provider."],["AI processing","When you generate a draft, the relevant case data is sent to the AI provider for that request only. Dollar totals are calculated in code."],["Reporting an issue","Send security reports through the contact page."]];
  return (<SiteShell><PageHero eyebrow="Legal" title="Security" /><section className="container-x max-w-3xl space-y-8 pb-24">{s.map(([h, b]) => <div key={h}><h2 className="text-2xl">{h}</h2><p className="mt-2 text-lg leading-relaxed text-white/70">{b}</p></div>)}<p className="border-t border-white/10 pt-6 text-sm text-white/45">Draft policy text provided for launch. Have qualified counsel review before relying on it.</p></section></SiteShell>);
}
