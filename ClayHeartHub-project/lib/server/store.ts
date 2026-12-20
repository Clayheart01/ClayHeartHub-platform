import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
export type Submission = { kind: string; data: Record<string, string>; createdAt: string; routedTo: string };

/** Supabase REST if configured (table in docs/supabase.sql) → local JSONL in dev → otherwise throw (never fake success). */
export async function saveSubmission(s: Submission): Promise<void> {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/form_submissions`, { method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ kind: s.kind, data: s.data, routed_to: s.routedTo, created_at: s.createdAt }) });
    if (!res.ok) throw new Error(`Supabase insert failed: ${res.status}`);
    return;
  }
  if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), ".data"); await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, "submissions.jsonl"), JSON.stringify(s) + "\n"); return;
  }
  throw new Error("Form storage is not configured");
}

/** Optional email alert to the routed inbox via Resend. Needs RESEND_API_KEY + EMAIL_FROM (server-only). Returns false if not configured or it fails. */
export async function notifyTeam(s: Submission, label: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY, from = process.env.EMAIL_FROM;
  if (!key || !from) return false;
  const text = [`New ${label}`, `Received: ${s.createdAt}`, "", ...Object.entries(s.data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [s.routedTo], reply_to: s.data.email || undefined, subject: `[ClayHeartHub] New ${label}`, text }) });
    return res.ok;
  } catch { return false; }
}
