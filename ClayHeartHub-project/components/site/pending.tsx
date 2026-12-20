import { cn } from "@/lib/utils";

/** Marks content the client has not yet supplied. Hide everywhere with NEXT_PUBLIC_SHOW_PLACEHOLDERS=false. */
export function PendingNote({ what, dark, className }: { what: string; dark?: boolean; className?: string }) {
  if (process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "true") return null;
  return (
    <div role="note" className={cn("rounded-xl border border-dashed p-4 text-sm", dark ? "border-clay-soft/60 bg-white/5 text-white/80" : "border-clay-deep/50 bg-clay/10 text-ink", className)}>
      <span className="eyebrow mr-2 text-clay-deep [.on-ink_&]:text-clay-soft">Placeholder</span>{what} — pending from the client.
    </div>);
}
