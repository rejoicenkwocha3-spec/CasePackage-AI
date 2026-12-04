import type { Metadata } from "next";
import "./globals.css";
import { CookieBanner } from "@/components/CookieBanner";

export const metadata: Metadata = {
  title: "CasePackage AI — Proactive AI for Personal Injury Firms",
  description: "Generate demand letters and case documents for injury law firms with an AI workspace built for the whole case lifecycle.",
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}<CookieBanner /></body></html>);
}
