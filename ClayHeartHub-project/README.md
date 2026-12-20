# ClayHeartHub website (client preview)
Next.js 15 · TypeScript · Tailwind · Framer Motion. Operated by Clayheart LLC.
```
npm install && npm run dev   # http://localhost:3000
npm run build
```
- Confirmed business facts: `lib/company.ts`. Long-form client content (story, founders, vision, vetting): `lib/content.ts`. Pending items: `docs/CLIENT-PENDING.md`.
- Forms post to `/api/forms` → validated server-side → stored (Supabase / dev file) → routed to membership@ or hello@. See `docs/ARCHITECTURE.md`.
- Deploy: `docs/DEPLOY.md`. Schema: `docs/supabase.sql`. Brand: `docs/brand-guidelines.md`.
Implemented: 8 pages, 3 legal placeholders, forms. Planned: Supabase, admin/CMS, payments.
