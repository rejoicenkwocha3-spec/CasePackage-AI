import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Privacy Policy — CasePackage AI" };
export default function Page() {
  const s: [string, string][] = [["What we collect","Account details (email, name, firm), the case information and files you add, and basic usage data."],["How we use it","To run the service, generate the drafts you request, and keep your account secure."],["Sharing","We use infrastructure and AI providers to deliver the service. We do not sell personal data."],["Your choices","You can edit your profile in Settings. Contact us to request deletion of your account and data."]];
  return (<SiteShell><PageHero eyebrow="Legal" title="Privacy Policy" /><section className="container-x max-w-3xl space-y-8 pb-24">{s.map(([h, b]) => <div key={h}><h2 className="text-2xl">{h}</h2><p className="mt-2 text-lg leading-relaxed text-white/70">{b}</p></div>)}<p className="border-t border-white/10 pt-6 text-sm text-white/45">Draft policy text provided for launch. Have qualified counsel review before relying on it.</p></section></SiteShell>);
}
