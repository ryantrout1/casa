import { describe, expect, it } from "vitest";
import { BOOKING_RECIPIENTS, bookingRecipients } from "./bookingEmail";

// Regression: the first live taco catering request (Dec 2 2026) reached only
// Ryan. Every event request must reach both Ryan and Stephanie.
describe("bookingRecipients", () => {
  it("always includes Ryan and Stephanie with no env override", () => {
    expect(bookingRecipients()).toEqual(BOOKING_RECIPIENTS);
    expect(bookingRecipients(undefined)).toContain("info@casadeleyva.net");
    expect(bookingRecipients("")).toContain("ryan@casadeleyva.com");
  });

  it("keeps both even when BOOKINGS_TO names only one person", () => {
    const to = bookingRecipients("ryan@casadeleyva.com");
    expect(to).toEqual(["ryan@casadeleyva.com", "info@casadeleyva.net"]);
  });

  it("adds extra addresses from a comma or semicolon list, de-duplicated", () => {
    const to = bookingRecipients(" roger@example.com ; RYAN@casadeleyva.com, ,events@example.com ");
    expect(to).toEqual([
      "ryan@casadeleyva.com",
      "info@casadeleyva.net",
      "roger@example.com",
      "events@example.com",
    ]);
  });

  it("ignores junk entries", () => {
    expect(bookingRecipients("not-an-email")).toEqual(BOOKING_RECIPIENTS);
  });
});
