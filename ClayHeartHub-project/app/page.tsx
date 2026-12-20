import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HomeHero } from "@/components/site/home-hero";
import { NetworkShowcase } from "@/components/site/network-showcase";
import { CtaBand, ImageCard, SectionHeading } from "@/components/site/section";
import { CinematicImage } from "@/components/ui/cinematic-image";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { AUDIENCES, BENEFITS, CATEGORIES, STEPS } from "@/lib/site";
import { IMAGES } from "@/lib/images";

export const metadata = { title: "Your talent deserves a bigger network" };

export default function Home() {
  return (
    <>
      <HomeHero />
      <section className="section-y">
        <div className="page-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="The network" title="One membership. Many doors." lede="ClayHeartHub is a membership community for artists, innovators and athletes across the United States, Europe and Africa. Our partner directory and member discounts are coming soon." />
            <Reveal delay={180}><Button asChild variant="outlineDark" className="mt-10"><Link href="/directory">Partner directory — coming soon</Link></Button></Reveal>
          </div>
          <Reveal className="relative">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-700 md:aspect-[5/4] lg:aspect-[4/5]"><CinematicImage image={IMAGES.warehouseSet} sizes="(min-width:1024px) 45vw, 100vw" /></div>
            <div className="group absolute -bottom-8 -left-4 hidden aspect-[4/3] w-[46%] overflow-hidden rounded-xl border-[6px] border-ivory bg-ink-700 shadow-2xl md:block lg:-left-12"><CinematicImage image={IMAGES.filmStudio} sizes="25vw" /></div>
          </Reveal>
        </div>
      </section>

      <NetworkShowcase />

      <section className="section-y">
        <div className="page-x">
          <SectionHeading eyebrow="Who we serve" title="Built for people who make, move and build." lede="Four communities, one network — each with workshops, masterclasses and events that fit how they work." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((a, i) => <ImageCard key={a.key} image={a.image} title={a.title} blurb={a.blurb} href={a.href} delay={i * 90} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" ratio="aspect-[4/3] sm:aspect-[4/5] lg:aspect-[3/4]" />)}
          </div>
        </div>
      </section>

      <section className="on-ink bg-ink text-ivory">
        <div className="page-x section-y">
          <SectionHeading dark eyebrow="How it works" title="From joining to growing, in three steps." />
          <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
            {STEPS.map((s, i) => (<Reveal as="li" key={s.n} delay={i * 100} className="bg-ink p-8 md:p-10"><span className="font-display text-6xl font-bold tracking-tighter text-clay md:text-7xl">{s.n}</span><h3 className="t-card mt-8">{s.title}</h3><p className="mt-3 text-white/70">{s.body}</p></Reveal>))}
          </ol>
        </div>
      </section>

      <section className="bg-ivory-200">
        <div className="page-x section-y grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal className="lg:sticky lg:top-28 lg:self-start"><div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-700 lg:aspect-[4/5]"><CinematicImage image={IMAGES.recordingStudio} sizes="(min-width:1024px) 40vw, 100vw" /></div></Reveal>
          <div>
            <SectionHeading eyebrow="Member benefits" title="Everything a serious creator or athlete needs next." lede="Membership plans and prices are coming soon. Applications are free." />
            <ul className="mt-12 divide-y divide-ink/15 border-y border-ink/15">
              {BENEFITS.map((b, i) => (<Reveal as="li" key={b.title} delay={i * 70} className="grid grid-cols-[3rem_1fr] gap-4 py-7"><span className="font-display text-sm font-bold text-clay-deep">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-card">{b.title}{b.soon && <span className="eyebrow ml-3 rounded-full bg-clay/15 px-2.5 py-1 align-middle text-[0.62rem] text-clay-deep">Coming soon</span>}</h3><p className="mt-2 text-ink-500">{b.body}</p></div></Reveal>))}
            </ul>
            <Button asChild className="mt-10"><Link href="/membership">See membership &amp; perks <ArrowRight className="h-4 w-4" aria-hidden /></Link></Button>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="page-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Partner network — coming soon" title="Four kinds of partner, one community." lede="These are the categories our partner directory is being built around. Partners and member discounts are listed only once confirmed." />
            <Reveal><Button asChild variant="outlineDark"><Link href="/directory">See the directory</Link></Button></Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => <ImageCard key={c.key} image={c.image} title={c.title} blurb={c.blurb} href="/directory" tag="Coming soon" delay={i * 90} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" ratio="aspect-[4/3] lg:aspect-[3/4]" />)}
          </div>
        </div>
      </section>

      <section className="bg-ivory-200">
        <div className="page-x section-y grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal className="order-2 lg:order-1"><div className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink-700"><CinematicImage image={IMAGES.paintingWorkshop} sizes="(min-width:1024px) 55vw, 100vw" /></div></Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="Workshops & masterclasses" title="Learn the craft alongside people who live it." lede="Hands-on workshops and masterclasses across performing arts, STEM, athletics and creative work. Dates will be announced here." />
            <Reveal delay={160}><Button asChild variant="outlineDark" className="mt-9"><Link href="/services#workshops">Explore workshops</Link></Button></Reveal>
          </div>
        </div>
      </section>

      <section className="on-ink relative isolate overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 -z-10"><CinematicImage image={IMAGES.crowdHands} sizes="100vw" hoverZoom={false} /><div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40 md:bg-gradient-to-r md:from-ink md:via-ink/75 md:to-ink/20" /></div>
        <div className="page-x section-y min-h-[34rem] md:min-h-[40rem]">
          <SectionHeading dark eyebrow="Community events" title="Rooms, stages and moments to share." lede="Community events bring members and the wider community together. The first events will be announced here." />
          <Reveal delay={160} className="mt-10 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg"><Link href="/events">Register your interest</Link></Button></Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="page-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <Reveal><div className="group relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl bg-ink-700 lg:max-w-none"><CinematicImage image={IMAGES.studioPortrait} sizes="(min-width:1024px) 35vw, 90vw" /></div></Reveal>
          <div>
            <SectionHeading eyebrow="Artistic production & creative direction" title="Great work needs a clear vision." lede="Creative direction and artistic production, led by the ClayHeartHub team — from first idea to finished piece." />
            <Reveal delay={160} className="mt-9 flex flex-col gap-3 sm:flex-row"><Button asChild><Link href="/services#production">Our creative services</Link></Button><Button asChild variant="outlineDark"><Link href="/contact">Discuss a project</Link></Button></Reveal>
          </div>
        </div>
      </section>

      <section className="on-ink relative isolate overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 -z-10"><CinematicImage image={IMAGES.filmStudio} sizes="100vw" hoverZoom={false} /><div className="absolute inset-0 bg-ink/80" /></div>
        <div className="page-x section-y">
          <SectionHeading dark eyebrow="Partner with us" title="Open your doors. Back the next generation." />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {[{ t: "Facilities & organisations", b: "Tell us about your space or organisation and how you could work with our members.", h: "/partner#facilities", c: "Send a partnership enquiry" }, { t: "Sponsors & supporters", b: "Interested in supporting members or events? Start the conversation.", h: "/partner#sponsors", c: "Sponsorship enquiry" }].map((p, i) => (
              <Reveal key={p.t} delay={i * 100} className="rounded-2xl border border-white/15 bg-ink/60 p-8 md:p-10"><h3 className="t-card">{p.t}</h3><p className="mt-3 text-white/75">{p.b}</p><Button asChild variant="outline" className="mt-8"><Link href={p.h}>{p.c} <ArrowRight className="h-4 w-4" aria-hidden /></Link></Button></Reveal>))}
          </div>
        </div>
      </section>

      <CtaBand title={<>Your all-access pass to <span className="accent-serif text-clay">create, innovate</span> and compete.</>} body="Applications are free. Approved applicants receive an onboarding link to pay and activate their membership." primary={{ label: "Become a Member", href: "/membership#apply" }} secondary={{ label: "Contact us", href: "/contact" }} />
    </>);
}
