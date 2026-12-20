"use client";
import { useEffect, useRef } from "react";

/** Inline, runs before first paint: skip the intro on repeat visits in the same session. */
export const INTRO_BOOT = `try{var d=document.documentElement;if(sessionStorage.getItem("chh-intro")){d.classList.add("intro-seen")}else{d.classList.add("intro-active")}}catch(e){document.documentElement.classList.add("intro-active")}`;

const MIN_MS = 3400;   // minimum time the intro is on screen (fade-in + hold)
const MAX_MS = 8000;   // never keep visitors waiting longer than this
const FADE_OUT_MS = 1100;

/**
 * Full-screen branded intro. It is part of the server HTML, so it covers the page from the very first paint
 * while fonts, images and scripts load behind it. It fades out only once the page has really finished
 * loading (and the minimum time has passed), then removes itself.
 */
export function IntroSplash() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement; const el = ref.current;
    if (!el || root.classList.contains("intro-seen")) { root.classList.remove("intro-active"); return; }
    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      el.dataset.state = "out";
      window.setTimeout(() => { root.classList.remove("intro-active"); root.classList.add("intro-seen"); el.remove(); }, FADE_OUT_MS);
      try { sessionStorage.setItem("chh-intro", "1"); } catch {}
    };
    const loaded = new Promise<void>((res) => { if (document.readyState === "complete") res(); else window.addEventListener("load", () => res(), { once: true }); });
    const fonts = (document.fonts?.ready ?? Promise.resolve()).then(() => undefined);
    const ready = Promise.all([loaded, fonts]);
    const minWait = new Promise<void>((res) => window.setTimeout(res, Math.max(0, MIN_MS - (performance.now() - start))));
    const cap = window.setTimeout(finish, MAX_MS);
    Promise.all([ready, minWait]).then(() => { window.clearTimeout(cap); finish(); });
    const skip = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, []);

  return (
    <div id="intro" ref={ref} data-state="in" role="presentation" aria-hidden="true">
      <picture>
        <source srcSet="/brand/intro.webp" type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/intro.jpg" alt="" width={1672} height={941} decoding="async" fetchPriority="high" className="intro-img" />
      </picture>
    </div>);
}
