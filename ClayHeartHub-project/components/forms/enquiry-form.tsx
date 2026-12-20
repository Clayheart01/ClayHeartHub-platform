"use client";
import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { FORMS, validate, type Field, type FormKind } from "@/lib/forms";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { COMPANY, FORMS_LIVE, LAUNCH } from "@/lib/company";

type Status = "idle" | "submitting" | "success" | "error";
const inputBase = "w-full rounded-xl border bg-white px-4 text-base text-ink placeholder:text-ink-500/60 transition-colors focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/30";
const chevron = "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23191B1B%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10";

function FieldControl({ f, id, error }: { f: Field; id: string; error?: string }) {
  const describedBy = [error ? `${id}-err` : "", f.help ? `${id}-help` : ""].filter(Boolean).join(" ") || undefined;
  const common = { id, name: f.name, required: f.required, "aria-invalid": !!error, "aria-describedby": describedBy, className: cn(inputBase, error ? "border-red-600" : "border-ink/15") };
  if (f.type === "textarea") return <textarea {...common} rows={5} maxLength={f.max} className={cn(common.className, "min-h-32 py-3")} placeholder={f.placeholder} />;
  if (f.type === "select") return (
    <select {...common} defaultValue="" className={cn(common.className, "h-12 appearance-none", chevron)}>
      <option value="" disabled>Select…</option>{f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>);
  return <input {...common} type={f.type} maxLength={f.max ?? 200} autoComplete={f.autoComplete} inputMode={f.type === "tel" ? "tel" : undefined} placeholder={f.placeholder} className={cn(common.className, "h-12")} />;
}

export function EnquiryForm(props: { kind: FormKind; heading?: boolean; className?: string }) {
  if (!FORMS_LIVE) return (
    <div className={cn("rounded-2xl border border-ink/10 bg-white p-7 md:p-9", props.className)}>
      <p className="eyebrow text-clay-deep">Coming soon</p>
      <h3 className="t-card mt-3">Opens {LAUNCH.label}</h3>
      <p className="mt-3 max-w-prose text-ink-500">This form goes live when ClayHeartHub launches. In the meantime, you can reach us by email and we will reply.</p>
      <a href={`mailto:${COMPANY.emails.general}`} className="mt-6 inline-flex h-12 items-center rounded-full bg-clay px-7 font-semibold text-ink transition-colors hover:bg-clay-hover">Email {COMPANY.emails.general}</a>
    </div>);
  return <EnquiryFormLive {...props} />;
}

function EnquiryFormLive({ kind, heading = true, className }: { kind: FormKind; heading?: boolean; className?: string }) {
  const def = FORMS[kind]; const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; const fd = new FormData(form);
    const data = Object.fromEntries(def.fields.map((f) => [f.name, String(fd.get(f.name) ?? "")]));
    const consent = fd.get("consent") === "on";
    const { errors: errs } = validate(kind, data, consent); setErrors(errs);
    if (Object.keys(errs).length) { form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus(); return; }
    setStatus("submitting"); setServerError("");
    try {
      const res = await fetch("/api/forms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, data, consent, website: String(fd.get("website") ?? "") }) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) { setStatus("success"); form.reset(); return; }
      if (json.errors) { setErrors(json.errors); setStatus("idle"); return; }
      setServerError(json.error ?? "Something went wrong. Please try again."); setStatus("error");
    } catch { setServerError("Network error. Check your connection and try again."); setStatus("error"); }
  }

  if (status === "success") return (
    <div role="status" className={cn("rounded-2xl border border-ink/10 bg-white p-8", className)}>
      <CheckCircle2 className="h-9 w-9 text-clay-deep" aria-hidden /><h3 className="mt-4 text-2xl">{def.successTitle}</h3><p className="mt-2 text-ink-500">{def.successBody}</p>
    </div>);

  return (
    <form onSubmit={onSubmit} noValidate className={cn("relative rounded-2xl border border-ink/10 bg-white/60 p-6 md:p-8", className)}>
      {heading && <h3 className="mb-1 text-2xl">{def.title}</h3>}
      <p className="mb-6 text-sm text-ink-500"><span aria-hidden className="text-clay-deep">*</span> Required fields</p>
      <div className="grid gap-5 sm:grid-cols-2">
        {def.fields.map((f) => { const id = `${uid}-${f.name}`; return (
          <div key={f.name} className={cn(!f.half && "sm:col-span-2")}>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{f.label}{f.required && <span aria-hidden className="ml-0.5 text-clay-deep">*</span>}</label>
            <FieldControl f={f} id={id} error={errors[f.name]} />
            {f.help && !errors[f.name] && <p id={`${id}-help`} className="mt-1.5 text-sm text-ink-500">{f.help}</p>}
            {errors[f.name] && <p id={`${id}-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">{errors[f.name]}</p>}
          </div>); })}
        <div className="absolute -left-[9999px]" aria-hidden><label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-6">
            <input type="checkbox" name="consent" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${uid}-consent-err` : undefined} className="mt-1 h-5 w-5 shrink-0 rounded border-ink/30 accent-clay" />
            <span>{def.consent} <a href="/privacy" className="font-semibold text-clay-deep underline underline-offset-2">Privacy notice</a></span>
          </label>
          {errors.consent && <p id={`${uid}-consent-err`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">{errors.consent}</p>}
        </div>
      </div>
      {serverError && <p role="alert" className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{serverError}</p>}
      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" disabled={status === "submitting"}>
        {status === "submitting" ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</>) : def.submit}
      </Button>
    </form>);
}
