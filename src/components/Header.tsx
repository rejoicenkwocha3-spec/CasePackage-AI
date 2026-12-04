"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { nav } from "@/lib/content";

export function Header({ loggedIn = false }: { loggedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-black/95 backdrop-blur">
      <div className="mx-auto flex h-[84px] max-w-[1400px] items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="CasePackage AI home"><Logo /></Link>
        <nav className="hidden items-center gap-9 lg:flex" onMouseLeave={() => setOpen(false)}>
          {Object.entries(nav).map(([group, items]) => (
            <div key={group} className="relative" onMouseEnter={() => setOpen(true)}>
              <GroupButton group={group} items={items as any} />
            </div>
          ))}
        </nav>
        <div className="hidden items-center gap-6 lg:flex">
          <Link href={loggedIn ? "/dashboard" : "/login"} className="text-[15px] text-white/90 hover:text-white">{loggedIn ? "Dashboard" : "Sign In"}</Link>
          <Link href={loggedIn ? "/dashboard" : "/signup"} className="btn-blue">{loggedIn ? "Open app" : "Get Started"}</Link>
        </div>
        <button className="lg:hidden" aria-label="Menu" onClick={() => setMobileOpen(!mobileOpen)}>
          <svg width="28" height="28" fill="none" stroke="#fff" strokeWidth="2"><path d={mobileOpen ? "M6 6l16 16M22 6L6 22" : "M4 8h20M4 14h20M4 20h20"} /></svg>
        </button>
      </div>
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-white/10 bg-black px-5 pb-6 lg:hidden">
          {Object.entries(nav).map(([group, items]) => (
            <div key={group} className="py-3">
              <div className="mb-1 text-xs uppercase tracking-widest text-white/50">{group}</div>
              {(items as any).map((i: any) => <Link key={i.href} href={i.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-lg">{i.label}</Link>)}
            </div>
          ))}
          <div className="mt-3 flex gap-3">
            <Link href="/login" className="btn-ghost flex-1">Sign In</Link>
            <Link href="/signup" className="btn-blue flex-1">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
}

function GroupButton({ group, items }: { group: string; items: { label: string; href: string; note: string }[] }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1.5 py-8 text-[17px] text-white/95 hover:text-white">
        {group}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 4l4 4 4-4" /></svg>
      </button>
      <div className="invisible absolute left-1/2 top-[76px] w-72 -translate-x-1/2 rounded-2xl border border-white/10 bg-[#0c0c0c] p-2 opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className="block rounded-xl px-4 py-3 hover:bg-white/5">
            <div className="text-[15px] text-white">{i.label}</div>
            <div className="text-[13px] text-white/50">{i.note}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
