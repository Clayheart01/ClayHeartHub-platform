import Link from "next/link";
import { PageHero, CtaBand, SectionHeading } from "@/components/site/section";
import { PendingNote } from "@/components/site/pending";
import { CinematicImage } from "@/components/ui/cinematic-image";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { COMING_SOON, SERVICES } from "@/lib/site";
import { SERVICE_DETAILS } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

export const metadata = { title: "Services", description: "Workshops and masterclasses, artistic production and creative direction, and community events from ClayHeartHub." };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title={<>Three ways we <span className="text-clay">work with you.</span></>} lede="Available at launch: workshops and masterclasses, artistic production and creative direction, and community events." image="artStudio" />
      {SERVICES.map((s, i) => {
        const detail = SERVICE_DETAILS[s.id];
        return (
        <section key={s.id} id={s.id} className={cn("scroll-mt-24", i % 2 ? "bg-ivory-200" : "")}>
          <div className="page-x section-y grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal className={cn(i % 2 && "lg:order-2")}><div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-700"><CinematicImage image={IMAGES[s.image]} sizes="(min-width:1024px) 50vw, 100vw" /></div></Reveal>
            <div>
              <Reveal><p className="eyebrow text-clay-deep">{String(i + 1).padStart(2, "0")}</p><h2 className="t-section mt-3">{s.title}</h2><p className="lede mt-5">{s.summary}</p></Reveal>
              <Reveal delay={100}>
                {detail ? <div className="mt-6 space-y-4 text-ink-500">{detail.map((d, k) => <p key={k}>{d}</p>)}</div> : <PendingNote className="mt-6" what={`A fuller description of ${s.title.toLowerCase()}`} />}
                <dl className="mt-7 space-y-4 text-ink-500"><div><dt className="font-semibold text-ink">Who it&rsquo;s for</dt><dd>{s.who}</dd></div><div><dt className="font-semibold text-ink">Why it matters</dt><dd>{s.why}</dd></div></dl><Button asChild className="mt-8"><Link href={s.cta.href}>{s.cta.label}</Link></Button></Reveal>
            </div>
          </div>
        </section>);})}
      <section className="on-ink bg-ink text-ivory"><div className="page-x section-y">
        <SectionHeading dark eyebrow="Coming soon" title="On the way." />
        <div className="mt-12 grid gap-5 md:grid-cols-2">{COMING_SOON.map((c, i) => (<Reveal key={c.title} delay={i * 90} className="rounded-2xl border border-white/15 p-8"><h3 className="t-card">{c.title}</h3><p className="mt-3 text-white/70">{c.body}</p></Reveal>))}</div>
      </div></section>
      <CtaBand title={<>Find the right <span className="accent-serif text-clay">fit.</span></>} primary={{ label: "Become a Member", href: "/membership#apply" }} secondary={{ label: "Contact us", href: "/contact" }} />
    </>);
}
