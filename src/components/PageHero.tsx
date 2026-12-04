export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (<section className="container-x pb-12 pt-20 md:pt-28">{eyebrow && <div className="mb-5 text-sm uppercase tracking-widest text-white/50">{eyebrow}</div>}<h1 className="h-serif max-w-4xl text-5xl leading-[1.05] md:text-7xl">{title}</h1>{children && <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white/70">{children}</p>}</section>);
}
