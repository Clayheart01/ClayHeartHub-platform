/** Client-confirmed business facts (questionnaire, Dec 2026). Change here, not in page files. */
export const COMPANY = {
  legalName: "Clayheart LLC",
  brand: "ClayHeartHub",
  serviceArea: ["United States", "Europe", "Africa"] as const,
  emails: { membership: "membership@clayhearthub.com", general: "hello@clayhearthub.com" },
} as const;
export const LAUNCH = { iso: "2027-01-21", label: "January 21, 2027" } as const;
/** Forms accept submissions only once storage is configured. Set NEXT_PUBLIC_FORMS_LIVE=true (with Supabase env vars) to switch them on. */
export const FORMS_LIVE = process.env.NEXT_PUBLIC_FORMS_LIVE === "true";
export const SERVICE_AREA_TEXT = "the United States, Europe and Africa";

/** Where each form's submissions are routed. Applications go to membership@; everything else to hello@. */
export const FORM_ROUTES = {
  membership: COMPANY.emails.membership,
  contact: COMPANY.emails.general,
  sponsor: COMPANY.emails.general,
  facility: COMPANY.emails.general,
  event: COMPANY.emails.general,
  newsletter: COMPANY.emails.general,
} as const;
