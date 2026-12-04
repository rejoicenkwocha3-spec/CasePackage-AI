"use client";
import { useEffect, useState } from "react";
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(!localStorage.getItem("cp_cookie")); }, []);
  if (!show) return null;
  const close = () => { localStorage.setItem("cp_cookie", "1"); setShow(false); };
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] flex flex-col items-start gap-4 border-t border-neutral-300 bg-white p-5 text-neutral-700 shadow-2xl md:flex-row md:items-center md:justify-between md:px-8">
      <p className="max-w-4xl text-[15px] leading-relaxed">We use cookies and similar technologies to improve your experience, personalise content and analyse site traffic.</p>
      <div className="flex items-center gap-4">
        <button onClick={close} className="rounded border-2 border-brand px-4 py-2 text-[15px] font-bold text-brand">Manage Cookies</button>
        <button onClick={close} aria-label="Close" className="text-2xl leading-none">×</button>
      </div>
    </div>
  );
}
