/** Partner directory model. EMPTY on purpose: add only real, client-confirmed partners. */
export type PartnerCategory = "Performing Arts" | "STEM & Innovation" | "Athletics & Wellness" | "Creative Services";
export type Partner = { slug: string; name: string; category: PartnerCategory; location: string; facilityType: string; summary: string; facilities: string[]; memberBenefits: string[]; cover?: { src: string; alt: string }; enquiryHref?: string };
export const PARTNERS: Partner[] = [];
export const PARTNER_CATEGORIES: PartnerCategory[] = ["Performing Arts", "STEM & Innovation", "Athletics & Wellness", "Creative Services"];
