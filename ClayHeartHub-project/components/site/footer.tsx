import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { COMPANY, FORMS_LIVE, LAUNCH } from "@/lib/company";
import { NewsletterForm } from "@/components/forms/newsletter-form";

const legal = [["Privacy notice", "/privacy"]];
const cols = [
  { title: "Network", links: [["Membership", "/membership"], ["Partner directory", "/directory"], ["Services", "/services"], ["Events & workshops", "/events"]] },
  { title: "Organisation", links: [["About", "/about"], ["Partner with us", "/partner"], ["Contact & FAQ", "/contact"]] },
];
export function Footer() {
  const { email, whatsapp, socials } = SITE.contact;
  return (
    <footer className="on-ink bg-ink text-ivory">
      <div className="page-x grid gap-14 py-20 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
        <div><Image src="/brand/clayheart-crest-white.png" alt="ClayHeartHub crest" width={160} height={107} className="h-auto w-36" /><p className="mt-6 max-w-xs text-white/70">{SITE.tagline}</p></div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}><h2 className="eyebrow text-clay-soft">{c.title}</h2>
            <ul className="mt-5 space-y-3">{c.links.map(([l, h]) => <li key={h}><Link href={h} className="text-white/80 transition-colors hover:text-white">{l}</Link></li>)}</ul></nav>))}
        <div>{FORMS_LIVE ? (<><h2 className="eyebrow text-clay-soft">Stay in the loop</h2><p className="mb-5 mt-5 text-white/70">Membership news, partner announcements and events.</p><NewsletterForm /></>) : (<><h2 className="eyebrow text-clay-soft">Launching {LAUNCH.label}</h2><p className="mb-5 mt-5 text-white/70">Membership applications open at launch. Questions before then?</p><a href={`mailto:${COMPANY.emails.general}`} className="font-semibold text-ivory underline underline-offset-4 hover:text-clay-soft">{COMPANY.emails.general}</a></>)}</div>
      </div>
      <div className="border-t border-white/10"><div className="page-x flex flex-col gap-3 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {legal.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}
          {email && <li><a href={`mailto:${email}`} className="hover:text-white">{email}</a></li>}
          {whatsapp && <li><a href={whatsapp} className="hover:text-white">WhatsApp</a></li>}
          {socials.map((s) => <li key={s.href}><a href={s.href} className="hover:text-white">{s.label}</a></li>)}
        </ul></div></div>
    </footer>);
}
