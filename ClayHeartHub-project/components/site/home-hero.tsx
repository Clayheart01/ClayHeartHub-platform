"use client";
import { LAUNCH } from "@/lib/company";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MorphGallery, { type MorphItem } from "@/components/ui/morph-gallery";
import { Button } from "@/components/ui/button";
import { CinematicImage } from "@/components/ui/cinematic-image";
import { IMAGES, type ImageKey } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Home hero. Base layer: crossfading image stack (SSR, first paint, phones, WebGL fallback).
 * Desktop: the supplied MorphGallery (WebGL noise dissolve) layers on top. Rotating word follows the active photo.
 */
const SLIDES: (MorphItem & { word: string; label: string; key: ImageKey })[] = [
  { key: "danceStage", src: "/images/performing-arts-contemporary-dance-hero.jpg", alt: IMAGES.danceStage.alt, word: "Create.", label: "Performing arts" },
  { key: "makerTable", src: "/images/stem-maker-table-hero.jpg", alt: IMAGES.makerTable.alt, word: "Innovate.", label: "STEM & innovation" },
  { key: "sprinter", src: "/images/athletics-sprinter-blocks-hero.jpg", alt: IMAGES.sprinter.alt, word: "Compete.", label: "Athletics" },
];

export function HomeHero() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [small, setSmall] = useState<boolean | null>(null);
  useEffect(() => { const mq = window.matchMedia("(max-width: 767px)"); const on = () => setSmall(mq.matches); on(); mq.addEventListener("change", on); return () => mq.removeEventListener("change", on); }, []);
  const useMorph = small === false;
  useEffect(() => { if (useMorph || reduced) return; const id = window.setInterval(() => setActive((a) => (a + 1) % SLIDES.length), 6500); return () => window.clearInterval(id); }, [useMorph, reduced]);

  return (
    <section aria-label="ClayHeartHub introduction" className="on-ink relative isolate h-[100svh] min-h-[620px] max-h-[960px] w-full overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0" aria-hidden={useMorph}>
        {SLIDES.map((sl, i) => (
          <div key={sl.key} className={cn("absolute inset-0 transition-opacity duration-[1400ms] ease-in-out motion-reduce:duration-0", i === active ? "opacity-100" : "opacity-0")}>
            <CinematicImage image={IMAGES[sl.key]} priority={i === 0} hoverZoom={false} sizes="100vw" alt={i === active && !useMorph ? sl.alt : ""} />
          </div>))}
      </div>
      {useMorph && (
        <div className="absolute inset-0">
          <MorphGallery items={SLIDES} height="100%" duration={1600} autoplay={reduced ? 0 : 6500} noiseScale={3.2} edge={0.18} drift={0.5} loop arrows thumbnails={false} index={active} onIndexChange={setActive} className="!bg-transparent" />
        </div>)}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/5 md:bg-gradient-to-r md:from-ink/80 md:via-ink/30 md:to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" aria-hidden />

      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="page-x flex h-full flex-col justify-end pb-24 pt-32 md:pb-28">
          <p className="eyebrow mb-5 text-clay-soft">ClayHeartHub · Launching {LAUNCH.label}</p>
          <h1 className="t-display max-w-3xl lg:text-[4.75rem] lg:leading-[1]">Your talent deserves <span className="text-clay">a bigger network.</span></h1>
          <div className="mt-4 grid h-[1.25em] overflow-hidden text-4xl md:text-6xl" aria-live="off">
            {SLIDES.map((s, i) => (
              <motion.span key={s.word} className="accent-serif col-start-1 row-start-1 text-ivory" initial={false}
                animate={reduced ? { opacity: i === active ? 1 : 0 } : { opacity: i === active ? 1 : 0, y: i === active ? 0 : i < active ? -22 : 22, filter: i === active ? "blur(0px)" : "blur(6px)" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} aria-hidden={i !== active}>{s.word}</motion.span>))}
          </div>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/80 md:text-lg md:leading-8">Workshops, masterclasses, creative direction and community events for artists, innovators and athletes across the United States, Europe and Africa.</p>
          <div className="pointer-events-auto mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg"><Link href="/membership#apply">Become a Member <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" aria-hidden /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/directory">Explore the Network</Link></Button>
          </div>
        </div>
        <div className="pointer-events-auto absolute bottom-10 right-[var(--page-pad)] hidden items-end gap-5 md:flex">
          <p className="eyebrow text-white/80">{String(active + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")} · {SLIDES[active].label}</p>
          <div className="flex gap-2" role="group" aria-label="Choose hero image">
            {SLIDES.map((s, i) => (
              <button key={s.word} type="button" onClick={() => setActive(i)} aria-label={`Show ${s.label}`} aria-current={i === active} className="group/tick flex h-6 items-center">
                <span className={cn("block h-[3px] w-10 rounded-full transition-colors duration-500", i === active ? "bg-clay" : "bg-white/35 group-hover/tick:bg-white/60")} /></button>))}
          </div>
        </div>
      </div>
    </section>);
}
