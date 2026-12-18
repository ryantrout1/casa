import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "fs";
import { join } from "path";
import { FAQS, HAPPY_HOUR, OPENING, SITE, restaurantJsonLd } from "./business";

const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

describe("the restaurant record", () => {
  it("lists the closed days still ahead and drops past ones", () => {
    const dates = (d: string) => (restaurantJsonLd(d).specialOpeningHoursSpecification ?? []).map((s) => s.validFrom);
    expect(dates("2026-12-18")).toEqual(["2026-12-24", "2026-12-25", "2026-12-31", "2027-01-01"]);
    expect(dates("2026-12-26")).toEqual(["2026-12-31", "2027-01-01"]);
    expect(restaurantJsonLd("2027-01-02")).not.toHaveProperty("specialOpeningHoursSpecification");
  });

  it("never opens on Monday and names pictures that exist", () => {
    expect(OPENING.flatMap((o) => o.days)).not.toContain("Monday");
    for (const src of restaurantJsonLd("2026-12-18").image) {
      expect(existsSync(join(process.cwd(), "public", src.replace(SITE, ""))), src).toBe(true);
    }
  });

  it("starts happy hour no earlier than the doors open", () => {
    for (const day of ["Tuesday", "Wednesday", "Thursday"]) {
      const o = OPENING.find((x) => x.days.includes(day))!;
      expect(mins(o.opens), day).toBeLessThanOrEqual(16 * 60);
    }
    expect(HAPPY_HOUR.time).toBe("4 to 5 PM");
  });

  it("matches the hours shown in Find Us", () => {
    const src = readFileSync(join(process.cwd(), "src/components/FindUs.tsx"), "utf8");
    for (const t of ["4:00 &ndash; 8:30 PM", "11:00 AM &ndash; 8:30 PM", "10:00 AM &ndash; 8:30 PM", "10:00 AM &ndash; 3:00 PM"]) expect(src).toContain(t);
  });
});

describe("common questions", () => {
  it("makes no parking or reservation claim until the owners answer", () => {
    expect(JSON.stringify(FAQS)).not.toMatch(/parking|reservation/i);
  });
});
