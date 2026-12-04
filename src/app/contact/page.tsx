import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
export const metadata = { title: "Contact — CasePackage AI" };
export default function Contact() { return (<SiteShell><PageHero eyebrow="Contact" title="Talk with our team">Questions about plans, onboarding or security? Send us a note.</PageHero><section className="container-x max-w-2xl pb-24"><ContactForm /></section></SiteShell>); }
