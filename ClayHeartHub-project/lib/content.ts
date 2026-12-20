/**
 * Client-supplied long-form content.
 * A value of `null` means "not yet supplied" — the site shows a clearly marked placeholder, never invented copy.
 * To publish: replace `null` with the client's exact text. No other file needs to change.
 */
export type Founder = { slug: string; name: string; role: string; initials: string; bio: string[] | null; photo?: { src: string; alt: string } };

export const FOUNDERS: Founder[] = [
  { slug: "abiola-clay", name: "Abiola Clay", role: "Co-Founder & Creative Director", initials: "AC", bio: [
    "A multidisciplinary creative with a rich background spanning performing arts, visual arts, creative writing, and artistic production, Abiola leads the artistic vision and creative direction of ClayHeartHub.",
    "Driven by a passion for bringing raw concepts to life, he weaves storytelling, visual craft, and performance into cohesive, emotionally resonant experiences. At the hub, Abiola champions creative exploration and ensures every project carries depth, originality, and soul.",
  ] },
  { slug: "omowunmi-akinnifesi", name: "Omowunmi Akinnifesi", role: "Co-Founder & Head of Branding and Marketing", initials: "OA", bio: [
    "An accomplished brand strategist, entrepreneur, and communications expert, Omowunmi leads branding, positioning, and growth at ClayHeartHub.",
    "With deep experience in shaping high-impact personal and corporate brands, she translates creative vision into clear, compelling market presence. Omowunmi oversees the hub’s brand identity, partnerships, and audience engagement, ensuring that ClayHeartHub’s message connects authentically and leaves a lasting impression.",
  ] },
];

/** Full founding story, one string per paragraph. */
export const FOUNDING_STORY: string[] | null = null;

/** Founders' Vision (replaces testimonials). Use the founders' own words only. */
export const FOUNDERS_VISION: { statement: string[]; attribution?: string } | null = null;

/** The client's partner vetting process, as ordered steps. Do not paraphrase beyond what the client confirmed. */
export const VETTING_PROCESS: { intro?: string; steps: { title: string; body?: string }[] } | null = null;

/** Longer descriptions of each launch service, keyed by service id (see lib/site.ts). */
export const SERVICE_DETAILS: Record<string, string[] | null> = { workshops: null, production: null, community: null };
