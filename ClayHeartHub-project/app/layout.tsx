import type { Metadata, Viewport } from "next";
import { archivo, dmSans, fraunces } from "./fonts";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { IntroSplash, INTRO_BOOT } from "@/components/site/intro-splash";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { COMPANY } from "@/lib/company";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  alternates: { canonical: "/" },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { type: "website", siteName: SITE.name, title: SITE.name, description: SITE.description, images: [{ url: "/images/performing-arts-contemporary-dance-hero.jpg", width: 1672, height: 941, alt: "Contemporary dancers on a red stage" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#191B1B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${dmSans.variable} ${fraunces.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: INTRO_BOOT }} /><link rel="preload" as="image" href="/brand/intro.webp" type="image/webp" fetchPriority="high" /></head>
      <body>
        <IntroSplash />
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}img[data-nimg="fill"]{opacity:1!important;transform:none!important}`}</style></noscript>
        <a href="#main" className="sr-only z-[60] rounded-full bg-clay px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Header /><main id="main">{children}</main><Footer /><WhatsAppButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: SITE.name, legalName: COMPANY.legalName, url: SITE.url, logo: `${SITE.url}/brand/clayheart-crest-white.png`, email: COMPANY.emails.general, areaServed: [...COMPANY.serviceArea] }) }} />
      </body>
    </html>);
}
