"use client";
import { useState, type FormEvent } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { validate } from "@/lib/forms";

export function NewsletterForm() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; const fd = new FormData(form);
    const email = String(fd.get("email") ?? ""); const consent = fd.get("consent") === "on";
    const { errors } = validate("newsletter", { email }, consent);
    if (errors.email || errors.consent) { setState("err"); setMsg(errors.email ?? errors.consent); return; }
    setState("busy"); setMsg("");
    try {
      const res = await fetch("/api/forms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "newsletter", data: { email }, consent, website: String(fd.get("website") ?? "") }) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) { setState("ok"); setMsg("Thanks — you're subscribed."); form.reset(); } else { setState("err"); setMsg(json.error ?? "Couldn't subscribe. Please try again."); }
    } catch { setState("err"); setMsg("Network error. Please try again."); }
  }
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Newsletter signup" className="relative">
      <label htmlFor="nl-email" className="sr-only">Email address</label>
      <div className="flex items-center gap-2 rounded-full border border-white/25 p-1.5 pl-5 focus-within:border-clay-soft">
        <input id="nl-email" name="email" type="email" autoComplete="email" placeholder="Your email" className="min-w-0 flex-1 bg-transparent text-base text-ivory placeholder:text-white/50 focus:outline-none" />
        <button type="submit" disabled={state === "busy"} aria-label="Subscribe" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay text-ink transition-colors hover:bg-clay-hover disabled:opacity-60">
          {state === "busy" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ArrowRight className="h-4 w-4" aria-hidden />}
        </button>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden><input type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-white/65">
        <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 accent-clay" />
        <span>I agree to receive ClayHeartHub updates by email. <a href="/privacy" className="underline underline-offset-2">Privacy</a></span>
      </label>
      <p role="status" aria-live="polite" className={`mt-2 min-h-5 text-sm ${state === "err" ? "text-red-300" : "text-clay-soft"}`}>{msg}</p>
    </form>);
}
