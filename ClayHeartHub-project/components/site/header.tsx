"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const on = () => setScrolled(window.scrollY > 24); on(); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className="on-ink fixed inset-x-0 top-0 z-50 text-ivory">
      {/* Background lives on its own layer: a blur on the <header> itself would trap the fixed mobile menu inside the header's box. */}
      <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 -z-10 h-[var(--header-h)] transition-[background-color,box-shadow] duration-500 ease-cine",
        scrolled || open ? "bg-ink/95 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm" : "bg-gradient-to-b from-ink/70 to-transparent")} />
      <div className="page-x flex h-[var(--header-h)] items-center justify-between">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}
              className={cn("rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10", pathname === n.href && "text-clay-soft")}>{n.label}</Link>))}
          <Button asChild size="sm" className="ml-3"><Link href="/membership#apply">Become a Member</Link></Button>
        </nav>
        <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>
      <div id="mobile-menu" hidden={!open} className="on-ink fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-ink px-[var(--page-pad)] pb-10 pt-6 lg:hidden">
        <nav aria-label="Mobile"><ul className="divide-y divide-white/10">
          {NAV.map((n) => (<li key={n.href}><Link href={n.href} className="flex items-center justify-between py-4 font-display text-3xl font-semibold tracking-tight">{n.label}<span aria-hidden className="text-clay">→</span></Link></li>))}
          <li><Link href="/contact" className="block py-4 font-display text-3xl font-semibold tracking-tight">Contact</Link></li>
        </ul></nav>
        <Button asChild size="lg" className="mt-8 w-full"><Link href="/membership#apply">Become a Member</Link></Button>
      </div>
    </header>);
}
