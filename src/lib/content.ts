export type Product = { slug: string; name: string; stage: string; tagline: string; blurb: string; bullets: string[]; stat: { value: string; label: string } };

export const products: Product[] = [
  { slug: "intake", name: "Intake", stage: "Pre-litigation", tagline: "Turn every first call into a structured case file.", blurb: "CasePackage AI reads intake forms, call notes and police reports, then builds a clean case profile with the facts, parties, injuries and coverage you need to decide fast.", bullets: ["Extracts parties, dates, injuries and insurers from uploaded documents", "Flags statute-of-limitations and missing-coverage risks on day one", "Scores case viability so the right matters get attorney time first", "Creates the matter, checklist and client record in one step"], stat: { value: "4 min", label: "from upload to structured case file" } },
  { slug: "treatment", name: "Treatment", stage: "Pre-litigation", tagline: "Keep a live view of care while the client is still treating.", blurb: "Track every provider, visit and bill on a visual care timeline. Gaps in treatment and missing records surface before the carrier finds them.", bullets: ["Care timeline across physical therapy, imaging, surgery and more", "Running medical specials calculated deterministically from billed amounts", "Gap-in-care alerts and records-request reminders", "Client check-ins that keep the file current without phone tag"], stat: { value: "100%", label: "of billed amounts traced to a source record" } },
  { slug: "demand", name: "Demand", stage: "Pre-litigation", tagline: "Generate a complete, citation-backed demand package.", blurb: "Draft a persuasive demand letter from the facts in your file. Every claim ties back to a document, and every dollar figure is computed, never guessed.", bullets: ["Liability, injury and damages sections written from your case data", "Exhibits and medical chronology assembled automatically", "Editable output you can export and send under your name", "Firm-specific tone and templates applied to every draft"], stat: { value: "-50%", label: "average time to a send-ready demand" } },
  { slug: "negotiation", name: "Negotiation", stage: "Pre-litigation", tagline: "Negotiate with context, not guesswork.", blurb: "Compare offers against your valuation, policy limits and similar outcomes. Prepare responses to adjuster arguments before the call starts.", bullets: ["Offer tracker with counter-offer history", "Policy-limit and time-limit demand awareness", "Rebuttal drafts for common carrier objections", "Settlement statement preview for client conversations"], stat: { value: "3x", label: "more insight at the negotiating table" } },
  { slug: "discovery", name: "Discovery", stage: "Litigation", tagline: "Respond faster when the case moves into litigation.", blurb: "Organise written discovery, summarise productions and keep deadlines in view so a case that files doesn't start from scratch.", bullets: ["Draft interrogatory and document-request responses", "Summarise large productions with page-level references", "Deadline tracking tied to the case calendar", "Deposition preparation outlines from the case record"], stat: { value: "10x", label: "faster first-pass document review" } },
  { slug: "trial", name: "Trial", stage: "Litigation", tagline: "Walk into the courtroom with the file already organised.", blurb: "Build exhibit lists, witness outlines and damages summaries directly from the work already done in earlier stages.", bullets: ["Exhibit and witness lists maintained as you work", "Damages summaries ready for mediation or trial", "Chronologies that stay in sync with the record", "Shared workspace for the whole trial team"], stat: { value: "1 file", label: "from intake to verdict" } },
];

export const nav = {
  Products: products.map((p) => ({ label: p.name, href: `/products/${p.slug}`, note: p.stage })),
  Customers: [
    { label: "Customer stories", href: "/customers", note: "How firms use CasePackage AI" },
    { label: "Results", href: "/customers#results", note: "Outcomes from active firms" },
  ],
  Resources: [
    { label: "Resource centre", href: "/resources", note: "Guides and playbooks" },
    { label: "Pricing", href: "/pricing", note: "Plans for every firm" },
    { label: "Contact", href: "/contact", note: "Talk with our team" },
  ],
  About: [
    { label: "Company", href: "/about", note: "Our mission" },
    { label: "Security", href: "/about#security", note: "How we protect case data" },
  ],
} as const;

export const plans = [
  { id: "starter", name: "Starter", price: 47, blurb: "For solo attorneys getting started with AI-assisted case preparation.", link: process.env.NEXT_PUBLIC_PAY_STARTER || "https://selar.com/47plan?currency=USD", cases: 5, letters: 10, features: ["5 active cases", "10 AI demand letters / month", "Care timeline and specials calculator", "Document storage (1 GB)", "Email support"] },
  { id: "growth", name: "Growth", price: 57, blurb: "For small firms running a steady caseload with a shared workflow.", link: process.env.NEXT_PUBLIC_PAY_GROWTH || "https://selar.com/57plan?currency=USD", cases: 25, letters: 40, features: ["25 active cases", "40 AI demand letters / month", "Everything in Starter", "Document storage (10 GB)", "Priority email support"], featured: true },
  { id: "firm", name: "Firm", price: 97, blurb: "For high-volume practices that need scale and white-glove onboarding.", link: process.env.NEXT_PUBLIC_PAY_FIRM || "https://selar.com/97plan?currency=USD", cases: 200, letters: 200, features: ["200 active cases", "200 AI demand letters / month", "Everything in Growth", "Document storage (50 GB)", "Onboarding call and named contact"] },
] as const;

export const footerCols = [
  { title: "Products", links: products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })) },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Customers", href: "/customers" }, { label: "Contact", href: "/contact" }] },
  { title: "Resources", links: [{ label: "Resource centre", href: "/resources" }, { label: "Pricing", href: "/pricing" }, { label: "Security", href: "/security" }, { label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }] },
  { title: "Get started", links: [{ label: "Sign up", href: "/signup" }, { label: "Sign in", href: "/login" }, { label: "Dashboard", href: "/dashboard" }] },
];
