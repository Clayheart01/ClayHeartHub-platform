import Link from "next/link";
import { PageHero, SectionHeading, CtaBand } from "@/components/site/section";
import { CinematicImage } from "@/components/ui/cinematic-image";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/lib/images";
import { COMPANY, SERVICE_AREA_TEXT } from "@/lib/company";
import { FOUNDERS, FOUNDING_STORY, FOUNDERS_VISION } from "@/lib/content";

export const metadata = { title: "About", description: `ClayHeartHub is a membership community for artists, innovators and athletes across ${SERVICE_AREA_TEXT}, founded by Abiola Clay and Omowunmi Akinnifesi and operated by ${COMPANY.legalName}.` };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About ClayHeartHub" title={<>A community built around <span className="text-clay">talent.</span></>} lede={`ClayHeartHub brings performing artists, STEM innovators, athletes and creative professionals together across ${SERVICE_AREA_TEXT}.`} image="socialDance" />

      <section className="section-y">
        <div className="page-x grid gap-14 lg:grid-cols-2 lg:gap-24">
          <SectionHeading eyebrow="Who we are" title="A membership community, not a single venue." />
          <Reveal className="space-y-5 text-lg leading-8 text-ink-500">
            <p>ClayHeartHub is a membership community for performing artists, STEM innovators, athletes and creative professionals. At launch it offers workshops and masterclasses, artistic production and creative direction, and community events.</p>
            <p>We serve members in {SERVICE_AREA_TEXT}. ClayHeartHub is operated by {COMPANY.legalName}.</p>
          </Reveal>
        </div>
      </section>

      {FOUNDING_STORY && (
      <section id="story" className="scroll-mt-24 bg-ivory-200">
        <div className="page-x section-y grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal><div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-700"><CinematicImage image={IMAGES.designTeam} sizes="(min-width:1024px) 50vw, 100vw" /></div></Reveal>
          <div>
            <SectionHeading eyebrow="Our story" title="How ClayHeartHub began." />
            <Reveal delay={120} className="mt-8 space-y-5 text-lg leading-8 text-ink-500">
              {FOUNDING_STORY?.map((para, i) => <p key={i}>{para}</p>)}
            </Reveal>
          </div>
        </div>
      </section>
      )}

      <section id="founders" className="scroll-mt-24 section-y">
        <div className="page-x">
          <SectionHeading eyebrow="The founders" title="Meet the people behind ClayHeartHub." />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {FOUNDERS.map((f, i) => (
              <Reveal key={f.slug} delay={i * 100} className="rounded-2xl border border-ink/10 bg-white/60 p-7 md:p-9">
                <div className="flex items-center gap-5">
                  <span aria-hidden className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink font-display text-xl font-bold text-clay">{f.initials}</span>
                  <div><h3 className="t-card">{f.name}</h3><p className="mt-1 text-sm font-semibold text-clay-deep">{f.role}</p></div>
                </div>
                <div className="mt-6 space-y-4 text-ink-500">
                  {f.bio?.map((para, k) => <p key={k}>{para}</p>)}
                </div>
              </Reveal>))}
          </div>
        </div>
      </section>

      {FOUNDERS_VISION && (
      <section id="vision" className="on-ink scroll-mt-24 bg-ink text-ivory">
        <div className="page-x section-y grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading dark eyebrow="Founders’ Vision" title="Where we are going." />
          <Reveal className="space-y-5 text-lg leading-8 text-white/80">
            (<>{FOUNDERS_VISION.statement.map((para, i) => <p key={i}>{para}</p>)}{FOUNDERS_VISION.attribution && <p className="text-base font-semibold text-clay-soft">— {FOUNDERS_VISION.attribution}</p>}</>)
          </Reveal>
        </div>
      </section>
      )}

      <section className="section-y">
        <div className="page-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <SectionHeading eyebrow="Where we work" title={`Across ${SERVICE_AREA_TEXT}.`} />
          <Reveal className="space-y-6 text-ink-500">
            <p className="text-lg leading-8">Members and partners across the United States, Europe and Africa are welcome to apply.</p>
            <div className="flex flex-col gap-3 sm:flex-row"><Button asChild><Link href="/membership">Explore membership</Link></Button><Button asChild variant="outlineDark"><Link href="/partner">Partner with us</Link></Button></div>
          </Reveal>
        </div>
      </section>
      <CtaBand title={<>Be part of what we are <span className="accent-serif text-clay">building.</span></>} body="Applications are free to submit." primary={{ label: "Become a Member", href: "/membership#apply" }} secondary={{ label: "Contact us", href: "/contact" }} />
    </>);
}
