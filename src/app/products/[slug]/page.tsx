import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { CareTimeline } from "@/components/CareTimeline";
import { products } from "@/lib/content";
export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }
export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  return (<SiteShell><PageHero eyebrow={`${p.stage} · ${p.name}`} title={p.tagline}>{p.blurb}</PageHero>
    <div className="container-x pb-6"><Link href="/signup" className="btn-blue">Get Started</Link></div>
    <section className="container-x grid gap-10 py-20 md:grid-cols-[1fr_1fr]">
      <div className="h-serif text-8xl">{p.stat.value}<div className="mt-3 font-sans text-xl text-white/60">{p.stat.label}</div></div>
      <ul className="space-y-5">{p.bullets.map((b) => <li key={b} className="border-b border-white/15 pb-5 text-xl">{b}</li>)}</ul>
    </section>
    {p.slug === "treatment" && <section className="container-x pb-24"><CareTimeline /></section>}
    <section className="border-t border-white/10 py-20"><div className="container-x"><h2 className="h-serif text-3xl">Explore other stages</h2><div className="mt-6 flex flex-wrap gap-3">{products.filter((x) => x.slug !== p.slug).map((x) => <Link key={x.slug} href={`/products/${x.slug}`} className="btn-ghost">{x.name}</Link>)}</div></div></section>
  </SiteShell>);
}
