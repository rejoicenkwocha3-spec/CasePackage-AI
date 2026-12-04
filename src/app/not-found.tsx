import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
export default function NotFound() { return (<SiteShell><section className="container-x py-40 text-center"><h1 className="h-serif text-7xl">Page not found</h1><p className="mt-4 text-xl text-white/60">That page doesn't exist.</p><Link href="/" className="btn-blue mt-8">Back home</Link></section></SiteShell>); }
