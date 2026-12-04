"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CareTimeline } from "./CareTimeline";

const slides = [
  { quote: "A complete demand package, drafted from your own case file.", who: "Demand", sub: "Every claim tied to a source document" },
  { quote: "Medical specials calculated by code, not by a language model.", who: "Treatment", sub: "Deterministic totals from billed amounts" },
  { quote: "Know where every case stands before the carrier calls.", who: "Negotiation", sub: "Offers, limits and deadlines in one view" },
  { quote: "One workspace from first call to settlement statement.", who: "Platform", sub: "Six stages, one shared case record" },
];
export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000); return () => clearInterval(t); }, []);
  const s = slides[i];
  return (
    <section className="relative overflow-hidden">
      <div className="container-x grid min-h-[640px] items-center gap-10 pb-10 pt-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="h-serif text-[40px] leading-[1.08] md:text-6xl lg:text-[68px] fade-up">Proactive AI for Personal Injury Firms</h1>
          <div key={i} className="fade-up mt-14 max-w-xl">
            <p className="h-serif text-2xl leading-snug text-white/85 md:text-[32px]">“{s.quote}”</p>
            <p className="mt-6 text-lg font-medium">{s.who}</p>
            <p className="text-white/60">{s.sub}</p>
          </div>
          <Link href="/signup" className="btn-blue mt-9 !px-8 !py-4 text-lg">Get Started</Link>
          <div className="mt-14 flex gap-3">{slides.map((_, n) => <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-2.5 w-2.5 rounded-full ${n === i ? "bg-white" : "bg-white/40"}`} />)}</div>
        </div>
        <div className="relative hidden lg:block">
          <div className="absolute inset-0 -z-0 rounded-full bg-[radial-gradient(circle,rgba(91,61,245,.35),transparent_65%)]" />
          <div className="relative mx-auto max-w-[460px] rounded-2xl border border-white/10 bg-[#0d0d12] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between"><span className="text-sm text-white/50">Demand package</span><span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">Ready for review</span></div>
            {[["Liability", "Rear-end collision, undisputed"], ["Injuries", "C5–C6 disc herniation"], ["Medical specials", "$48,210.00"], ["Policy limit", "$100,000"]].map(([a, b]) => (
              <div key={a} className="flex justify-between border-t border-white/10 py-3.5 text-[15px]"><span className="text-white/55">{a}</span><span>{b}</span></div>
            ))}
            <div className="mt-4 rounded-xl bg-white/5 p-4 text-sm leading-relaxed text-white/70">Sample data shown for illustration. The assistant drafts each section from the facts and documents in your file.</div>
          </div>
        </div>
      </div>
      <div className="container-x pb-16">
        <p className="mb-6 text-center text-sm uppercase tracking-widest text-white/40">Built for every kind of injury practice</p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 font-serif text-xl text-white/55">
          {["Motor vehicle", "Premises liability", "Medical malpractice", "Trucking", "Workplace injury", "Wrongful death"].map((x) => <span key={x}>{x}</span>)}
        </div>
      </div>
    </section>
  );
}

const tabs = ["Platform", "Intake", "Treatment", "Demand", "Negotiation", "Discovery", "Trial"];
export function Lifecycle() {
  const [t, setT] = useState("Treatment");
  const copy: Record<string, string> = {
    Platform: "One connected workspace for every stage of the case.",
    Intake: "Structured case files from the first call and first document.",
    Treatment: "A live care timeline with providers, visits and billed amounts.",
    Demand: "Citation-backed demand packages ready for attorney review.",
    Negotiation: "Offers, limits and rebuttals organised in one place.",
    Discovery: "Faster responses and document summaries for litigation.",
    Trial: "Exhibits, witnesses and damages summaries ready to go.",
  };
  return (
    <section className="py-24">
      <div className="container-x">
        <h2 className="h-serif max-w-2xl text-4xl leading-tight md:text-6xl">The First Proactive AI Platform for the Entire Case Lifecycle</h2>
        <div className="mt-14 overflow-x-auto">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr_1fr_1fr] text-xs uppercase tracking-wider text-white/50">
              <span /> <span className="col-span-4 pl-0">Pre-litigation</span><span className="col-span-2">Litigation</span>
            </div>
            <div className="mt-2 grid grid-cols-7 gap-2">
              {tabs.map((x) => (
                <button key={x} onClick={() => setT(x)} className={`border-t-2 pt-3 text-left font-serif text-xl ${x === t ? "border-white text-white" : "border-white/20 text-white/45 hover:text-white/80"}`}>{x}</button>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-8 text-lg text-white/70">{copy[t]}</p>
        <div className="mt-8"><CareTimeline /></div>
      </div>
    </section>
  );
}
