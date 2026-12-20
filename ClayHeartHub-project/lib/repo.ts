/**
 * Data access for CMS-managed content. Today: static, empty lists (no partners/events confirmed).
 * Next phase: swap the bodies for Supabase queries (published rows only — see docs/supabase.sql). Pages do not change.
 */
import { PARTNERS, type Partner } from "./partners";
import { EVENTS, type ClayEvent } from "./events";
export async function getPartners(): Promise<Partner[]> { return PARTNERS; }
export async function getEvents(): Promise<ClayEvent[]> { return EVENTS; }
