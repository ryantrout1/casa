import { describe, expect, it } from "vitest";
import { NAV, currentLabel, drawerOpen, isActive, keepOpenedAt } from "./adminNav";

// /plan "Mobile-friendly /cocina admin", Phase 1. The admin nav's decisions
// live here so they can be tested; AdminShell only renders what these return.

describe("isActive", () => {
  it("matches the dashboard only on /cocina itself", () => {
    expect(isActive("/cocina", "/cocina")).toBe(true);
    expect(isActive("/cocina", "/cocina/bookings")).toBe(false);
  });

  it("matches a section and every page under it", () => {
    expect(isActive("/cocina/bookings", "/cocina/bookings")).toBe(true);
    expect(isActive("/cocina/bookings", "/cocina/bookings/abc-123")).toBe(true);
    expect(isActive("/cocina/campaigns", "/cocina/campaigns/new")).toBe(true);
  });

  it("does not match a sibling that only shares a prefix", () => {
    expect(isActive("/cocina/bookings", "/cocina/bookingsx")).toBe(false);
    expect(isActive("/cocina/members", "/cocina/membership")).toBe(false);
  });
});

describe("currentLabel", () => {
  it("names the section for the page being viewed", () => {
    expect(currentLabel("/cocina")).toBe("Dashboard");
    expect(currentLabel("/cocina/bookings")).toBe("Bookings");
    expect(currentLabel("/cocina/bookings/abc-123")).toBe("Bookings");
    expect(currentLabel("/cocina/members/xyz")).toBe("All Members");
    expect(currentLabel("/cocina/rewards")).toBe("Rewards");
    expect(currentLabel("/cocina/campaigns/new")).toBe("Campaigns");
    expect(currentLabel("/cocina/website")).toBe("Website");
    expect(currentLabel("/cocina/channels")).toBe("Channels");
  });

  it("falls back to Admin for a page with no nav entry", () => {
    expect(currentLabel("/cocina/fiestas")).toBe("Admin");
    expect(currentLabel("/somewhere-else")).toBe("Admin");
  });
});

describe("drawerOpen", () => {
  it("is closed until it is opened", () => {
    expect(drawerOpen(null, "/cocina")).toBe(false);
  });

  it("is open on the page it was opened on", () => {
    expect(drawerOpen("/cocina/bookings", "/cocina/bookings")).toBe(true);
  });

  it("closes itself on any navigation, including the back button", () => {
    expect(drawerOpen("/cocina", "/cocina/bookings")).toBe(false);
    expect(drawerOpen("/cocina/bookings/abc", "/cocina/bookings")).toBe(false);
  });
});

describe("keepOpenedAt", () => {
  it("keeps the page while the drawer is still open on it", () => {
    expect(keepOpenedAt("/cocina/bookings", "/cocina/bookings")).toBe("/cocina/bookings");
  });

  it("forgets the page once you leave it, so coming back does not reopen the drawer", () => {
    const afterLeaving = keepOpenedAt("/cocina/bookings/abc", "/cocina/bookings");
    expect(afterLeaving).toBeNull();
    expect(drawerOpen(afterLeaving, "/cocina/bookings/abc")).toBe(false);
  });

  it("stays closed when nothing was opened", () => {
    expect(keepOpenedAt(null, "/cocina")).toBeNull();
  });
});

describe("NAV", () => {
  const items = NAV.flatMap((g) => g.items);
  const links = items.filter((i) => i.href);

  it("keeps every destination the sidebar has today, in order", () => {
    expect(links.map((i) => i.label)).toEqual([
      "Dashboard",
      "Bookings",
      "All Members",
      "Rewards",
      "Campaigns",
      "Website",
      "Channels",
    ]);
  });

  it("only links inside /cocina, with no duplicates", () => {
    const hrefs = links.map((i) => i.href as string);
    expect(hrefs.every((h) => h === "/cocina" || h.startsWith("/cocina/"))).toBe(true);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("keeps Settings as a not-yet item with no link", () => {
    const settings = items.find((i) => i.label === "Settings");
    expect(settings?.soon).toBe(true);
    expect(settings?.href).toBeUndefined();
  });
});
