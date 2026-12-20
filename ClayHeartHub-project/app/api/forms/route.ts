import { NextResponse } from "next/server";
import { FORMS, validate, type FormKind } from "@/lib/forms";
import { FORM_ROUTES } from "@/lib/company";
import { notifyTeam, saveSubmission } from "@/lib/server/store";
export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: { kind?: string; data?: Record<string, unknown>; consent?: boolean; website?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  const kind = body.kind as FormKind;
  if (!kind || !(kind in FORMS)) return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });
  const { errors, clean } = validate(kind, body.data ?? {}, body.consent === true);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });
  const submission = { kind, data: clean, createdAt: new Date().toISOString(), routedTo: FORM_ROUTES[kind] };
  try {
    await saveSubmission(submission);
    // Email alert is best-effort; the saved record is the source of truth.
    const notified = await notifyTeam(submission, FORMS[kind].title.toLowerCase());
    if (!notified) console.warn(`[forms] ${kind} saved; email alert not sent (RESEND_API_KEY/EMAIL_FROM unset or failed). Route: ${submission.routedTo}`);
    return NextResponse.json({ ok: true });
  } catch (err) { console.error("[forms] save failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "We couldn't save your submission. Please try again shortly." }, { status: 503 }); }
}
