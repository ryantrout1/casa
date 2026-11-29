/**
 * Tells the Miloe engine about each new check-in, so the member gets one review request after their visit
 * (Miloe plan: Reviews and proof engine, Phases 3 to 9, Phase 4). Sends the member's first name, email and phone and
 * what they agreed to (email list, texts). Never blocks or breaks a check-in: it gives up after 2.5 seconds, and does
 * nothing until MILOE_VISIT_SECRET is set in Vercel.
 */

const DEFAULT_URL = "https://engine.miloe.ai/api/visits";

export type MiloeVisit = {
  visitId: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  emailSubscribed: boolean;
  smsConsent: boolean;
};

export function visitBody(v: MiloeVisit, now: Date = new Date()) {
  return {
    tenant: "CDL",
    source: "casa",
    ref: `casa:${v.visitId}`,
    firstName: (v.name ?? "").trim().split(/\s+/)[0] || null,
    email: v.email,
    phone: v.phone,
    emailOk: Boolean(v.email) && v.emailSubscribed,
    textOk: Boolean(v.phone) && v.smsConsent,
    visitedAt: now.toISOString(),
  };
}

export async function tellMiloe(v: MiloeVisit, fetchFn: typeof fetch = fetch): Promise<void> {
  const secret = process.env.MILOE_VISIT_SECRET?.trim();
  if (!secret) return;
  const url = process.env.MILOE_VISIT_URL?.trim() || DEFAULT_URL;
  try {
    await fetchFn(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify(visitBody(v)),
      signal: AbortSignal.timeout(2500),
    });
  } catch {
    // The check-in already worked; a missed review request is not worth failing it.
  }
}
