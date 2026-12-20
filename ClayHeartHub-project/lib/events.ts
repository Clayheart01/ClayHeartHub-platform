/** Reusable event model. EMPTY until the client supplies real events. */
export type ClayEvent = { slug: string; title: string; category: "Workshop" | "Masterclass" | "Community event" | "Showcase"; startsAt: string; location: string; summary: string; status: "Upcoming" | "Open for registration" | "Sold out" | "Past"; registrationHref?: string };
export const EVENTS: ClayEvent[] = [];
