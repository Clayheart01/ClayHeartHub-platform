"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PARTNER_CATEGORIES, type Partner } from "@/lib/partners";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DirectoryBrowser({ partners: PARTNERS }: { partners: Partner[] }) {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All"); const [loc, setLoc] = useState("All"); const [type, setType] = useState("All");
  const locations = useMemo(() => ["All", ...Array.from(new Set(PARTNERS.map((p) => p.location)))], []);
  const types = useMemo(() => ["All", ...Array.from(new Set(PARTNERS.map((p) => p.facilityType)))], []);
  const results = PARTNERS.filter((p) => (cat === "All" || p.category === cat) && (loc === "All" || p.location === loc) && (type === "All" || p.facilityType === type) && (!q || `${p.name} ${p.summary} ${p.facilities.join(" ")}`.toLowerCase().includes(q.toLowerCase())));
  const sel = "h-11 rounded-full border border-ink/20 bg-white px-4 text-sm font-medium focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/30";
  return (
    <div>
      {PARTNERS.length > 0 && (<>
      <div role="search" className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
        <label className="relative block"><span className="sr-only">Search partners</span><Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search facilities or services" className={cn(sel, "w-full pl-11")} /></label>
        <label><span className="sr-only">Location</span><select value={loc} onChange={(e) => setLoc(e.target.value)} className={cn(sel, "w-full")}>{locations.map((l) => <option key={l} value={l}>{l === "All" ? "All locations" : l}</option>)}</select></label>
        <label><span className="sr-only">Facility type</span><select value={type} onChange={(e) => setType(e.target.value)} className={cn(sel, "w-full")}>{types.map((t) => <option key={t} value={t}>{t === "All" ? "All facility types" : t}</option>)}</select></label>
      </div>
      <div className="-mx-[var(--page-pad)] mt-4 flex gap-2 overflow-x-auto px-[var(--page-pad)] pb-2 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Category">
        {["All", ...PARTNER_CATEGORIES].map((c) => (<button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={cn("h-10 shrink-0 rounded-full border px-5 text-sm font-semibold transition-colors", cat === c ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink")}>{c}</button>))}
      </div>
      <p className="mt-8 text-sm text-ink-500" role="status" aria-live="polite">{PARTNERS.length ? `${results.length} partner${results.length === 1 ? "" : "s"}` : ""}</p>
      </>)}
      {PARTNERS.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-ink/25 bg-white/50 p-8 md:p-12">
          <h3 className="t-card">Partner directory &amp; member discounts — coming soon</h3>
          <p className="mt-3 max-w-prose text-ink-500">The ClayHeartHub team is building the partner directory. Each partner will be listed here once confirmed, together with any member discount it has agreed. Nothing is listed until it has been approved.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Button asChild><Link href="/partner#facilities">Partnership enquiry</Link></Button><Button asChild variant="outlineDark"><Link href="/membership#apply">Become a member</Link></Button></div>
        </div>
      ) : results.length === 0 ? (<p className="mt-4 rounded-2xl bg-white/60 p-8 text-ink-500">No partners match those filters. Try clearing one.</p>) : (
        <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.slug} className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
              {p.cover && <div className="relative aspect-[4/3]"><Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" /></div>}
              <div className="p-6"><p className="eyebrow text-clay-deep">{p.category} · {p.location}</p><h3 className="t-card mt-2">{p.name}</h3><p className="mt-2 text-ink-500">{p.summary}</p>
                {p.memberBenefits.length > 0 && <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">{p.memberBenefits.map((b) => <li key={b}>{b}</li>)}</ul>}
                <Button asChild size="sm" variant="outlineDark" className="mt-5"><Link href={p.enquiryHref ?? "/contact"}>Enquire</Link></Button></div>
            </li>))}
        </ul>)}
    </div>);
}
