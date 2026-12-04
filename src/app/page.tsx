import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Hero, Lifecycle } from "@/components/HomeClient";
import { products, plans } from "@/lib/content";

const features = [
  ["#1", "Proactive AI built for personal injury"], ["Data", "Structured from your own case documents"],
  ["Team", "White-glove onboarding for every firm"], ["Support", "Responsive help when a deadline is near"],
  ["Secure", "Row-level isolation of every firm's data"], ["Quality", "Attorney review built into every output"],
];
export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <section className="border-t border-white/10 py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative flex min-h-[420px] items-end overflow-hidden rounded-2xl bg-gradient-to-br from-[#2d2a4a] to-[#14233b] p-8">
            <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_70%_30%,#5B3DF5,transparent_55%)]" />
            <div className="relative"><div className="mb-2 text-sm text-white/60">Product tour</div><div className="h-serif text-3xl">See a case move from intake to demand</div>
              <Link href="/signup" className="mt-6 inline-flex rounded-full border border-white px-6 py-3">Try it free →</Link></div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10">
            {features.map(([a, b]) => (<div key={a} className="border-b border-white/30 pb-8"><div className="mb-6 text-xl text-white/80">{a}</div><div className="text-xl leading-snug">{b}</div></div>))}
          </div>
        </div>
      </section>
      <section className="py-24 text-center">
        <div className="container-x grid gap-12 md:grid-cols-3">
          {[["6", "Case stages covered"], ["100%", "Specials traced to a source"], ["<5 min", "From upload to case file"]].map(([v, l]) => (
            <div key={l}><div className="h-serif text-7xl md:text-8xl">{v}</div><div className="mt-5 text-xl text-white/65">{l}</div></div>
          ))}
        </div>
      </section>
      <section className="pb-24">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            {[["Faster cycles", "Shorter time from intake to a send-ready demand", "from-[#3b3550]"], ["Stronger demands", "Every claim linked to evidence in the file", "from-[#1d3552]"], ["Less busywork", "Staff focus on clients while AI handles the first draft", "from-[#4a2f2f]"]].map(([a, b, c]) => (
              <div key={a} className={`flex aspect-[4/5] flex-col justify-end rounded-2xl bg-gradient-to-b ${c} to-black p-8`}>
                <div className="mb-3 text-sm text-white/70">Outcome</div><div className="h-serif text-4xl leading-tight">{a}</div><p className="mt-3 text-white/70">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Lifecycle />
      <section className="border-t border-white/10 py-24">
        <div className="container-x">
          <h2 className="h-serif max-w-xl text-4xl md:text-5xl">Every stage of the case, covered</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
            {products.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="group bg-black p-8 transition hover:bg-[#0e0e14]">
                <div className="text-xs uppercase tracking-widest text-white/40">{p.stage}</div>
                <div className="h-serif mt-3 text-3xl">{p.name}</div><p className="mt-3 text-white/65">{p.tagline}</p>
                <div className="mt-6 text-brand group-hover:underline">Learn more →</div>
              </Link>))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 py-24" id="security">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div><h2 className="h-serif text-4xl md:text-5xl">Built to protect client confidences</h2><p className="mt-5 max-w-lg text-lg text-white/65">Every firm's matters are isolated with row-level security. Files live in private storage, and AI drafts always stay in attorney review.</p></div>
          <ul className="space-y-5 text-lg">{["Row-level security on every table", "Private document storage per user", "Encrypted connections everywhere", "Attorney-in-the-loop drafting"].map((x) => <li key={x} className="flex gap-3 border-b border-white/15 pb-5"><span className="text-brand">✓</span>{x}</li>)}</ul>
        </div>
      </section>
      <section className="border-t border-white/10 py-24">
        <div className="container-x">
          <h2 className="h-serif text-center text-4xl md:text-5xl">Simple pricing</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {plans.map((p) => (<div key={p.id} className="rounded-2xl border border-white/15 p-8"><div className="text-lg text-white/70">{p.name}</div><div className="h-serif mt-2 text-6xl">${p.price}<span className="text-xl text-white/50">/mo</span></div><p className="mt-4 text-white/60">{p.blurb}</p></div>))}
          </div>
          <div className="mt-10 text-center"><Link href="/pricing" className="btn-ghost">Compare plans</Link></div>
        </div>
      </section>
      <section className="py-28 text-center"><div className="container-x"><h2 className="h-serif text-5xl md:text-7xl">Ready to try it on a real case?</h2><Link href="/signup" className="btn-blue mt-10 !px-10 !py-4 text-lg">Get Started</Link></div></section>
    </SiteShell>
  );
}
