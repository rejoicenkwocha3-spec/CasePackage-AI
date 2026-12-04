import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { plans } from "@/lib/content";
export const metadata = { title: "Pricing — CasePackage AI" };
export default function Pricing() {
  return (<SiteShell><PageHero eyebrow="Pricing" title="Plans that grow with your caseload">Pick the plan that matches your firm. Upgrade at any time from your billing page.</PageHero>
    <section className="container-x grid gap-5 pb-24 md:grid-cols-3">
      {plans.map((p) => (<div key={p.id} className={`flex flex-col rounded-2xl border p-8 ${"featured" in p && p.featured ? "border-brand bg-[#0b1220]" : "border-white/15"}`}>
        <div className="flex items-center justify-between text-lg text-white/80">{p.name}{"featured" in p && p.featured && <span className="rounded-full bg-brand px-3 py-1 text-xs">Most popular</span>}</div>
        <div className="h-serif mt-3 text-6xl">${p.price}<span className="text-xl text-white/50"> / month</span></div>
        <p className="mt-4 text-white/65">{p.blurb}</p>
        <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">{p.features.map((f) => <li key={f} className="flex gap-3 text-[15px]"><span className="text-brand">✓</span>{f}</li>)}</ul>
        <Link href={`/signup?plan=${p.id}`} className="btn-blue mt-8">Get Started</Link>
      </div>))}
    </section>
    <section className="container-x pb-24"><h2 className="h-serif text-4xl">Frequently asked</h2>
      <div className="mt-8 divide-y divide-white/10 border-y border-white/10">{[["How does payment work?", "Checkout runs on Selar. After you pay, your plan is activated on your account by our team once the payment is verified."], ["Can I change plans?", "Yes. Choose a different plan on the billing page at any time."], ["Do I need a card to sign up?", "No. Creating an account is free; you only pay when you choose a plan."]].map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer text-lg">{q}</summary><p className="mt-3 max-w-2xl text-white/65">{a}</p></details>)}</div></section>
  </SiteShell>);
}
