import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { articles } from "@/lib/detail";
export function generateStaticParams() { return articles.map((a) => ({ slug: a.slug })); }
export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = articles.find((x) => x.slug === slug); if (!a) notFound();
  return (<SiteShell><article className="container-x max-w-3xl py-20"><Link href="/resources" className="text-white/60 hover:text-white">← Resources</Link>
    <div className="mt-8 text-sm uppercase tracking-widest text-white/40">Guide · {a.read} read</div><h1 className="h-serif mt-3 text-5xl leading-tight">{a.title}</h1>
    <div className="mt-10 space-y-6 text-xl leading-relaxed text-white/80">{a.body.map((t) => <p key={t}>{t}</p>)}</div>
    <p className="mt-12 border-t border-white/10 pt-6 text-sm text-white/50">General information for legal professionals, not legal advice.</p>
    <Link href="/signup" className="btn-blue mt-8">Get Started</Link></article></SiteShell>);
}
