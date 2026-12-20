# Deploy to Vercel via GitHub
1. Create an empty GitHub repo; `git remote add origin <url> && git push -u origin main`.
2. Vercel → Add New → Project → import the repo (Next.js auto-detected, no build settings to change).
3. Environment variables: `NEXT_PUBLIC_SITE_URL` (the Vercel URL or final domain). Optional: `NEXT_PUBLIC_WHATSAPP_URL` (shows the floating button), `NEXT_PUBLIC_SHOW_PLACEHOLDERS=false` at launch. For form storage: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (run `docs/supabase.sql` first). For email alerts to membership@ / hello@: `RESEND_API_KEY` and `EMAIL_FROM` (server-only).
4. Deploy, then share the `*.vercel.app` URL.
5. Later: Project → Domains → add the domain and set the DNS records Vercel shows in Squarespace DNS.
Note: without Supabase variables, form submissions in production return an honest error (HTTP 503), never a fake success. Static export is not supported because `/api/forms` is a server route.

## Launch-showcase mode (current default)
Public launch date shown: January 21, 2027 (`LAUNCH` in `lib/company.ts`). Forms show "Coming soon" + email until `NEXT_PUBLIC_FORMS_LIVE=true` and Supabase env vars are set. Connect the domain in Vercel → Project → Domains.
