# Architecture — what exists vs. what is planned

## Implemented now
- Next.js (App Router) site, 8 pages + 3 legal placeholder pages. Static content, no database needed to browse.
- `/api/forms`: one server route for 6 forms (membership, contact, sponsor, facility, event, newsletter). Server-side validation, honeypot, never fakes success.
- Routing (`lib/company.ts → FORM_ROUTES`): membership applications → **membership@clayhearthub.com**; every other form → **hello@clayhearthub.com**. The destination is stored with each record. An email alert is sent only if `RESEND_API_KEY` and `EMAIL_FROM` are set.
- Storage: Supabase REST when `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` are set (schema in `docs/supabase.sql`); local file in development; an honest 503 in production if neither is configured.
- Content seams: `lib/content.ts` (story, founders, vision, vetting), `lib/repo.ts` (`getPartners`, `getEvents`), `lib/partners.ts`, `lib/events.ts` (empty until real data exists).
- WhatsApp floating button: appears only when `NEXT_PUBLIC_WHATSAPP_URL` is set.

## Not built yet (next phase)
1. **Supabase project**: run `docs/supabase.sql`; set env vars in Vercel. Until then, production form submissions return an error by design.
2. **Admin dashboard (`/admin`)**: Supabase Auth (email login) + `admin_users` allow-list + RLS (already in the SQL). Planned screens:
   - Applications & enquiries: list, filter by kind/status, open, mark approved / declined / in review, add notes.
   - Members: approved membership applications; **export to CSV** (server route, admin-only).
   - Partners: create / edit / publish (internal team only; no partner login).
   - Events & workshops: create / edit / publish.
3. Swap `lib/repo.ts` bodies to query `partners` / `events` where `published = true` (add ISR/revalidation on publish).
4. Approval → onboarding: when an application is approved, send the applicant the payment/onboarding link (payment provider not chosen — needs client decision).
5. Email: verified sending domain for `EMAIL_FROM`; optionally a newsletter provider if bulk sends are wanted.
6. Security: keep the service-role key server-side only; add rate limiting (e.g. Vercel/Upstash) on `/api/forms` before launch.
