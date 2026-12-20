# Content still needed from the client (shown on the site as "Placeholder … pending from the client")
Edit `lib/content.ts` — no other file changes needed. Sections whose content is empty are hidden automatically; set `NEXT_PUBLIC_SHOW_PLACEHOLDERS=true` locally to see the pending notes. Forms stay in "Coming soon" mode until `NEXT_PUBLIC_FORMS_LIVE=true`.
- Founding story (full text) → `FOUNDING_STORY`
- Founder photos (optional); bios are published
- Founders' Vision statement, in their own words → `FOUNDERS_VISION`
- Partner vetting process → `VETTING_PROCESS`
- Fuller descriptions of the three launch services → `SERVICE_DETAILS`
- Final Privacy Policy, Terms of Service, Membership Agreement (Terms and Agreement pages were removed for launch; re-add when supplied)
- WhatsApp number/link → `NEXT_PUBLIC_WHATSAPP_URL` (floating button stays hidden until set)
- Social media links → `SITE.contact.socials` in `lib/site.ts`
- Membership plans & prices; partners & discounts; events (all "coming soon" until supplied)
