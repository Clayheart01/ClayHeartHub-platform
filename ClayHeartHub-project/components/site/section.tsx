import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { CinematicImage } from "@/components/ui/cinematic-image";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { IMAGES, type ImageKey } from "@/lib/images";
import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, lede, dark, className }: { eyebrow?: string; title: ReactNode; lede?: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <Reveal><p className={cn("eyebrow mb-5", dark ? "text-clay-soft" : "text-clay-deep")}>{eyebrow}</p></Reveal>}
      <Reveal delay={60}><h2 className="t-section">{title}</h2></Reveal>
      {lede && <Reveal delay={120}><p className={cn("lede mt-6", dark ? "text-white/75" : "text-ink-500")}>{lede}</p></Reveal>}
    </div>);
}

export function PageHero({ eyebrow, title, lede, image, children }: { eyebrow: string; title: ReactNode; lede: string; image: ImageKey; children?: ReactNode }) {
  return (
    <section className="on-ink relative isolate overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0 -z-10">
        <CinematicImage image={IMAGES[image]} priority hoverZoom={false} sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30 md:bg-gradient-to-r md:from-ink md:via-ink/70 md:to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-transparent" />
      </div>
      <div className="page-x flex min-h-[78svh] flex-col justify-end pb-14 pt-40 md:min-h-[68svh] md:pb-20">
        <p className="eyebrow mb-5 animate-fade-up text-clay-soft">{eyebrow}</p>
        <h1 className="t-display max-w-4xl animate-fade-up [animation-delay:80ms]">{title}</h1>
        <p className="lede mt-6 animate-fade-up text-white/80 [animation-delay:160ms]">{lede}</p>
        {children && <div className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row [animation-delay:240ms]">{children}</div>}
      </div>
    </section>);
}

export function ImageCard({ image, title, blurb, href, tag, className, sizes, ratio = "aspect-[4/5]", delay = 0 }: { image: ImageKey; title: string; blurb?: string; href?: string; tag?: string; className?: string; sizes: string; ratio?: string; delay?: number }) {
  const inner = (
    <div className={cn("relative overflow-hidden rounded-2xl bg-ink-700", ratio)}>
      <CinematicImage image={IMAGES[image]} sizes={sizes} />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/50 to-ink/5" />
      {tag && <span className="eyebrow absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1.5 text-[0.65rem] text-ivory">{tag}</span>}
      {href && <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100"><ArrowUpRight className="h-4 w-4" aria-hidden /></span>}
      <div className="absolute inset-x-0 bottom-0 p-5 text-ivory md:p-6"><h3 className="t-card">{title}</h3>{blurb && <p className="mt-2 text-[0.95rem] leading-6 text-white/80">{blurb}</p>}</div>
    </div>);
  return <Reveal delay={delay} className={className}>{href ? <Link href={href} className="group block rounded-2xl">{inner}</Link> : <div className="group">{inner}</div>}</Reveal>;
}

export function CtaBand({ title, body, primary, secondary }: { title: ReactNode; body?: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <section className="on-ink relative isolate overflow-hidden bg-ink text-ivory">
      <Image src="/brand/clayheart-crest-white.png" alt="" aria-hidden width={1535} height={1024} sizes="(min-width:768px) 42vw, 85vw"
        className="pointer-events-none absolute -bottom-10 right-[-10%] -z-10 w-[85%] max-w-[900px] opacity-[0.06] md:right-[-2%] md:w-[42%]" />
      <div className="page-x section-y">
        <Reveal><h2 className="t-section max-w-3xl">{title}</h2></Reveal>
        {body && <Reveal delay={80}><p className="lede mt-6 text-white/75">{body}</p></Reveal>}
        <Reveal delay={140} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg"><Link href={primary.href}>{primary.label}</Link></Button>
          {secondary && <Button asChild size="lg" variant="outline"><Link href={secondary.href}>{secondary.label}</Link></Button>}
        </Reveal>
      </div>
    </section>);
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">{f.q}
            <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/25 text-lg transition-transform duration-300 group-open:rotate-45">+</span></summary>
          <p className="mt-3 max-w-prose pr-12 text-ink-500">{f.a}</p>
        </details>))}
    </div>);
}
