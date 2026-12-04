import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { CareTimeline } from "@/components/CareTimeline";
import { products } from "@/lib/content";
import { detail } from "@/lib/detail";
export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }
export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug); if (!p) notFound();
  const d = detail[p.slug];
  return (<SiteShell>
    <PageHero eyebrow={`${p.stage} · ${p.name}`} title={p.tagline}>{p.blurb}</PageHero>
    <div className="container-x flex gap-4 pb-6"><Link href="/signup" className="btn-blue">Get Started</Link><Link href="/pricing" className="btn-ghost">See pricing</Link></div>
    <section className="container-x grid gap-10 py-20 md:grid-cols-2">
      <div className="h-serif text-8xl">{p.stat.value}<div className="mt-3 font-sans text-xl text-white/60">{p.stat.label}</div></div>
      <ul className="space-y-5">{p.bullets.map((b) => <li key={b} className="border-b border-white/15 pb-5 text-xl">{b}</li>)}</ul>
    </section>
    <section className="border-t border-white/10 py-20"><div className="container-x grid items-center gap-12 lg:grid-cols-2">
      <div><h2 className="h-serif text-4xl md:text-5xl">How {p.name.toLowerCase()} works</h2><ol className="mt-8 space-y-6">{d.steps.map(([t, s], i) => <li key={t} className="flex gap-5"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 text-sm">{i + 1}</span><div><div className="text-xl">{t}</div><p className="text-white/60">{s}</p></div></li>)}</ol></div>
      <div className="rounded-2xl border border-white/10 bg-[#0d0d12] p-7 shadow-2xl"><div className="mb-3 text-sm text-white/50">{d.mock.title} · sample data</div>{d.mock.rows.map(([a, b]) => <div key={a} className="flex justify-between gap-4 border-t border-white/10 py-4 text-[15px]"><span className="text-white/55">{a}</span><span className="text-right">{b}</span></div>)}</div>
    </div></section>
    {p.slug === "treatment" && <section className="container-x pb-20"><CareTimeline /></section>}
    <section className="border-t border-white/10 py-20"><div className="container-x"><h2 className="h-serif text-4xl">Questions</h2><div className="mt-8 divide-y divide-white/10 border-y border-white/10">{d.faqs.map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer text-lg">{q}</summary><p className="mt-3 max-w-2xl text-white/65">{a}</p></details>)}</div></div></section>
    <section className="border-t border-white/10 py-20"><div className="container-x"><h2 className="h-serif text-3xl">Explore other stages</h2><div className="mt-6 flex flex-wrap gap-3">{products.filter((x) => x.slug !== p.slug).map((x) => <Link key={x.slug} href={`/products/${x.slug}`} className="btn-ghost">{x.name}</Link>)}</div></div></section>
    <section className="py-24 text-center"><div className="container-x"><h2 className="h-serif text-5xl">Try {p.name.toLowerCase()} on a real case</h2><Link href="/signup" className="btn-blue mt-8 !px-10 !py-4 text-lg">Get Started</Link></div></section>
  </SiteShell>);
}
