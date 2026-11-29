import { afterEach, describe, expect, it, vi } from "vitest";
import { tellMiloe, visitBody } from "./miloe-visit";

const V = { visitId: "9f1c", name: "maria lopez", email: "m@x.com", phone: "6235550199", emailSubscribed: true, smsConsent: false };

describe("telling the Miloe engine about a check-in", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("sends the first name, contact and only what the member agreed to", () => {
    expect(visitBody(V, new Date("2026-12-01T20:00:00Z"))).toEqual({ tenant: "CDL", source: "casa", ref: "casa:9f1c", firstName: "maria", email: "m@x.com", phone: "6235550199", emailOk: true, textOk: false, visitedAt: "2026-12-01T20:00:00.000Z" });
  });

  it("does nothing until the secret is set, and never throws", async () => {
    const fetchFn = vi.fn(async () => new Response("{}"));
    await tellMiloe(V, fetchFn as unknown as typeof fetch);
    expect(fetchFn).not.toHaveBeenCalled();
    vi.stubEnv("MILOE_VISIT_SECRET", "s");
    await tellMiloe(V, (async () => Promise.reject(new Error("down"))) as unknown as typeof fetch);
    const ok = vi.fn(async () => new Response("{}"));
    await tellMiloe(V, ok as unknown as typeof fetch);
    expect(ok).toHaveBeenCalledWith("https://engine.miloe.ai/api/visits", expect.objectContaining({ method: "POST", headers: expect.objectContaining({ Authorization: "Bearer s" }) }));
  });
});
