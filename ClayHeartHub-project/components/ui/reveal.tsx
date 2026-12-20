"use client";
import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Scroll reveal: opacity + 14px rise, once. Reduced motion → simply visible. */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string; delay?: number; as?: ElementType }) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} data-reveal data-in={shown} style={{ transitionDelay: shown ? `${delay}ms` : undefined }}
      className={cn("translate-y-3.5 opacity-0 transition-[opacity,transform] duration-[900ms] ease-cine data-[in=true]:translate-y-0 data-[in=true]:opacity-100 motion-reduce:translate-y-0", className)}>
      {children}
    </Tag>
  );
}
