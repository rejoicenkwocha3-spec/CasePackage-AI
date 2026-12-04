# CasePackage AI
Next.js 15 + Supabase + Tailwind. AI demand-letter workspace for personal injury firms.

## Setup
1. `cp .env.example .env.local` and fill in values (never commit `.env.local`).
2. Run `supabase/schema.sql` in the Supabase SQL Editor (tables, RLS, storage bucket, signup trigger).
3. Set `GEMINI_API_KEY` (server only) to enable demand-letter generation.
4. `npm install && npm run dev`. Deploy on Vercel with the same env vars.

## Known limitations
- Plan activation is manual: after verifying a Selar payment, set `subscriptions.plan`/`status='active'` for the user with the service role. A checkout redirect never upgrades a plan.
- Customer stories/testimonials are intentionally not fabricated.
