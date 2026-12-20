/** Single source of truth for every form: drives client UI, client validation and server validation. */
export type FieldType = "text" | "email" | "tel" | "select" | "textarea";
export type Field = { name: string; label: string; type: FieldType; required?: boolean; placeholder?: string; help?: string; options?: string[]; max?: number; autoComplete?: string; half?: boolean };
export type FormKind = "membership" | "contact" | "sponsor" | "facility" | "event" | "newsletter";
export type FormDef = { title: string; submit: string; fields: Field[]; successTitle: string; successBody: string; consent: string };
const CONSENT = "I agree to ClayHeartHub storing this information and contacting me about it.";

export const FORMS: Record<FormKind, FormDef> = {
  membership: { title: "Apply for membership", submit: "Submit application", consent: CONSENT, successTitle: "Application received", successBody: "Thank you. Applications are free. Our team will review yours and reply by email — if you are approved, we will send an onboarding link to pay and activate your membership.",
    fields: [
      { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
      { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
      { name: "phone", label: "WhatsApp / phone", type: "tel", autoComplete: "tel", help: "Optional", half: true },
      { name: "location", label: "City / Country", type: "text", required: true, autoComplete: "address-level2", half: true },
      { name: "discipline", label: "Your discipline", type: "select", required: true, options: ["Performing arts", "STEM & innovation", "Athletics", "Creative professional", "Other"] },
      { name: "goals", label: "What would you like from ClayHeartHub?", type: "textarea", max: 1000, help: "Optional — a few lines is plenty." } ] },
  contact: { title: "Send us a message", submit: "Send message", consent: CONSENT, successTitle: "Message sent", successBody: "Thanks for getting in touch. We will reply by email.",
    fields: [
      { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
      { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
      { name: "topic", label: "Topic", type: "select", required: true, options: ["Membership", "Workshops & masterclasses", "Artistic production & creative direction", "Community events", "Partnership", "Sponsorship", "General"] },
      { name: "message", label: "Message", type: "textarea", required: true, max: 2000 } ] },
  sponsor: { title: "Sponsorship enquiry", submit: "Send enquiry", consent: CONSENT, successTitle: "Enquiry received", successBody: "Thank you. Our team will review your enquiry and reply by email.",
    fields: [
      { name: "organisation", label: "Organisation", type: "text", required: true, autoComplete: "organization", half: true },
      { name: "fullName", label: "Contact name", type: "text", required: true, autoComplete: "name", half: true },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
      { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", help: "Optional", half: true },
      { name: "interest", label: "Area of interest", type: "select", required: true, options: ["Sponsorship", "Grants", "Equipment", "Events", "Programmes", "Not sure yet"] },
      { name: "message", label: "Tell us about your goals", type: "textarea", max: 1500 } ] },
  facility: { title: "Facility partnership enquiry", submit: "Send enquiry", consent: CONSENT, successTitle: "Enquiry received", successBody: "Thank you. Our team will review your enquiry and reply by email.",
    fields: [
      { name: "facilityName", label: "Facility / business name", type: "text", required: true, autoComplete: "organization", half: true },
      { name: "fullName", label: "Contact name", type: "text", required: true, autoComplete: "name", half: true },
      { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
      { name: "phone", label: "Phone / WhatsApp", type: "tel", autoComplete: "tel", help: "Optional", half: true },
      { name: "category", label: "Category", type: "select", required: true, options: ["Performing arts", "STEM & innovation", "Athletics & wellness", "Creative services", "Other"], half: true },
      { name: "location", label: "Location", type: "text", required: true, half: true },
      { name: "description", label: "What does your facility offer?", type: "textarea", required: true, max: 1500 } ] },
  event: { title: "Register your interest", submit: "Register interest", consent: CONSENT, successTitle: "You're on the list", successBody: "We will email you when workshops, masterclasses and community events are announced.",
    fields: [
      { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
      { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
      { name: "interest", label: "I'm interested in", type: "select", required: true, options: ["Workshops", "Masterclasses", "Community events", "Anything"] },
      { name: "eventName", label: "Specific event", type: "text", help: "Optional — leave blank for general interest." } ] },
  newsletter: { title: "Newsletter", submit: "Subscribe", consent: "I agree to receive ClayHeartHub updates by email.", successTitle: "Subscribed", successBody: "Thanks — you're on the list.",
    fields: [{ name: "email", label: "Email", type: "email", required: true, autoComplete: "email" }] },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function validate(kind: FormKind, data: Record<string, unknown>, consent: boolean) {
  const errors: Record<string, string> = {}; const clean: Record<string, string> = {};
  for (const f of FORMS[kind].fields) {
    const raw = typeof data[f.name] === "string" ? (data[f.name] as string).trim() : "";
    const max = f.max ?? 200;
    if (f.required && !raw) errors[f.name] = `${f.label} is required.`;
    else if (raw.length > max) errors[f.name] = `Please keep this under ${max} characters.`;
    else if (raw && f.type === "email" && !EMAIL_RE.test(raw)) errors[f.name] = "Enter a valid email address.";
    else if (raw && f.type === "select" && !f.options?.includes(raw)) errors[f.name] = "Choose one of the options.";
    clean[f.name] = raw;
  }
  if (!consent) errors.consent = "Please confirm to continue.";
  return { errors, clean };
}
