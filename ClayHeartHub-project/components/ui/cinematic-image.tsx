"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { SiteImage } from "@/lib/images";
import { cn } from "@/lib/utils";

type Props = { image: SiteImage; sizes: string; priority?: boolean; className?: string; hoverZoom?: boolean; alt?: string };

/** next/image with fade-in + 1.06→1 settle once loaded AND in view; optional hover zoom (parent needs `group`); focal point per breakpoint. */
export function CinematicImage({ image, sizes, priority, className, hoverZoom = true, alt }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(!!priority);
  useEffect(() => {
    if (priority) return;
    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }), { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    io.observe(el); return () => io.disconnect();
  }, [priority]);
  const imgRef = useCallback((n: HTMLImageElement | null) => { if (n?.complete && n.naturalWidth > 0) setLoaded(true); }, []);
  const show = loaded && inView;
  const vars = { "--om": image.focus.mobile, "--od": image.focus.desktop } as CSSProperties;
  return (
    <div ref={wrapRef} className={cn("absolute inset-0 overflow-hidden", className)} style={vars}>
      <div className={cn("absolute inset-0", hoverZoom && "transition-transform duration-[1100ms] ease-cine group-hover:scale-[1.045] motion-reduce:group-hover:scale-100")}>
        <Image ref={imgRef} src={image.src} alt={alt ?? image.alt} fill sizes={sizes} priority={priority} quality={86} onLoad={() => setLoaded(true)}
          className={cn("object-cover [object-position:var(--om)] md:[object-position:var(--od)]", "transition-[opacity,transform] duration-[1200ms] ease-cine motion-reduce:transition-none",
            show ? "scale-100 opacity-100" : "scale-[1.06] opacity-0 motion-reduce:scale-100")} />
      </div>
    </div>
  );
}
