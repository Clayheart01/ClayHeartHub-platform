"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";
import { Reveal } from "@/components/ui/reveal";

/** Real photography only. Titles and captions restate what the site already says about each area; no projects or partners are implied. */
const ITEMS: ArcItem[] = [
  { image: "/images/arc/performing-arts-dance-battle.jpg", title: "Performing arts", caption: "Workshops and community for dancers, musicians and actors.", href: "/membership#who" },
  { image: "/images/arc/community-social-dance.jpg", title: "Community", caption: "People who make, move and build together.", href: "/about" },
  { image: "/images/arc/creative-art-studio.jpg", title: "Creative arts", caption: "Workshops and masterclasses for painters, illustrators and designers.", href: "/membership#who" },
  { image: "/images/arc/athletics-jump-rope.jpg", title: "Athletics", caption: "A community for athletes who want to grow beyond their sport.", href: "/membership#who" },
  { image: "/images/arc/creative-design-team.jpg", title: "Creative collaboration", caption: "Creators and designers building their craft and their brand.", href: "/membership#who" },
  { image: "/images/arc/events-conference-hall.jpg", title: "Community events", caption: "Community events that bring people together.", href: "/events" },
  { image: "/images/arc/creative-easel-tablet.jpg", title: "Digital creators", caption: "Artists working across media and platforms.", href: "/services#production" },
];

function webgl2() { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } }

export function NetworkShowcase() {
  const [mode, setMode] = useState<"ssr" | "gl" | "grid">("ssr");
  useEffect(() => { setMode(webgl2() ? "gl" : "grid"); }, []);
  return (
    <section aria-labelledby="showcase-h" className="on-ink bg-ink text-ivory">
      <div className="page-x pt-20 md:pt-28">
        <Reveal><p className="eyebrow text-clay-soft">Across the network</p>
          <h2 id="showcase-h" className="t-section mt-4 max-w-2xl">Every discipline, <span className="accent-serif text-clay">one network.</span></h2>
          <p className="mt-4 text-white/60 pointer-coarse:hidden">Drag or scroll sideways to browse.</p>
          <p className="mt-4 hidden text-white/60 pointer-coarse:block">Swipe to browse.</p></Reveal>
      </div>
      {mode === "gl" ? (
        <ArcGallery items={ITEMS} curve={1} split={1.4} parallax={1} ratio={1.48} accent="#F5F2EC" ink="rgba(245,242,236,0.68)" titleWeight={600} captionWeight={400}
          cursor={<span className="flex h-16 w-16 items-center justify-center rounded-full bg-clay text-xs font-semibold text-ink shadow-xl">View</span>} />
      ) : (
        <div className="page-x grid gap-5 pb-20 pt-10 sm:grid-cols-2 lg:grid-cols-4 md:pb-28">
          {mode === "grid" && ITEMS.map((it) => (
            <Link key={it.title} href={it.href!} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink-700"><Image src={it.image} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <h3 className="t-card mt-4">{it.title}</h3><p className="mt-1 text-sm text-white/65">{it.caption}</p>
            </Link>))}
          {mode === "ssr" && <div className="h-[24rem] sm:col-span-2 lg:col-span-4" aria-hidden />}
        </div>)}
    </section>);
}
