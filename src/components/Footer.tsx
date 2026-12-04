import Link from "next/link";
import { Logo } from "./Logo";
import { footerCols } from "@/lib/content";
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black pt-20 pb-10">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/60">Proactive AI for personal injury firms. From the first call to the final settlement statement.</p>
            <Link href="/signup" className="btn-blue mt-6">Get Started</Link>
          </div>
          {footerCols.map((c) => (
            <div key={c.title}>
              <div className="mb-4 text-sm uppercase tracking-widest text-white/40">{c.title}</div>
              <ul className="space-y-3">{c.links.map((l) => <li key={l.href}><Link href={l.href} className="text-[15px] text-white/80 hover:text-white">{l.label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/40 md:flex-row">
          <span>© {new Date().getFullYear()} CasePackage AI. All rights reserved.</span>
          <span>CasePackage AI assists legal professionals and does not provide legal advice.</span>
        </div>
      </div>
    </footer>
  );
}
