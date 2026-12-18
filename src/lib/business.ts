// What Casa de Leyva is, in plain words and in the format search engines read.
// Pure, so vitest can pin it. Only facts the site already states go here;
// parking and reservations are left out until Stephanie answers them.
import { CLOSURES, type Closure } from "./closures";

export const SITE = "https://www.casadeleyva.com";
export const HAPPY_HOUR = { days: "Tuesday to Thursday", short: "Tue–Thu 4–5 PM", time: "4 to 5 PM" };

export const OPENING: { days: string[]; opens: string; closes: string }[] = [
  { days: ["Tuesday", "Wednesday"], opens: "16:00", closes: "20:30" },
  { days: ["Thursday", "Friday"], opens: "11:00", closes: "20:30" },
  { days: ["Saturday"], opens: "10:00", closes: "20:30" },
  { days: ["Sunday"], opens: "10:00", closes: "15:00" },
];

export type Faq = { q: string; a: string; link?: { href: string; label: string } };

export const FAQS: Faq[] = [
  {
    q: "Where is the entrance?",
    a: "On E Butler Ave, between 4th and 5th Street. Look for the red-roofed building behind Chase Bank and the Elks Lodge. Our address is 424 E Monroe Ave, Buckeye, AZ 85326.",
  },
  {
    q: "When do you serve brunch?",
    a: "Saturday from 10 AM to 1 PM, and all day Sunday, 10 AM to 3 PM.",
    link: { href: "/brunch", label: "See the brunch menu" },
  },
  {
    q: "When is happy hour?",
    a: `${HAPPY_HOUR.days}, ${HAPPY_HOUR.time}.`,
  },
  {
    q: "Do you have menudo and pozole?",
    a: "Yes, Saturday and Sunday, all day. Menudo comes red or white.",
  },
  {
    q: "Can you host a group or a party?",
    a: "Yes. Our taco catering package is for 20 to 40 guests in a private area of the restaurant.",
    link: { href: "/catering", label: "See catering and parties" },
  },
  {
    q: "What days are you closed?",
    a: "We are closed on Mondays.",
  },
];

/** The schema.org Restaurant record. Closed days still ahead are included and drop off once past. */
export function restaurantJsonLd(today: string, closures: Closure[] = CLOSURES) {
  const closed = closures.flatMap((c) => c.dates).filter((d) => d >= today);
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE}/#restaurant`,
    name: "Casa de Leyva",
    description:
      "Family-run Mexican restaurant and cantina in downtown Buckeye, Arizona, serving molcajete, birria tacos, chilaquiles and weekend brunch.",
    url: `${SITE}/`,
    telephone: "+1-623-306-2386",
    image: [`${SITE}/images/BUILDING.jpg`, `${SITE}/images/FAV_MOLCAJETE.jpg`, `${SITE}/images/FAV_BIRRIA.jpg`],
    servesCuisine: "Mexican",
    hasMenu: `${SITE}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "424 E Monroe Ave",
      addressLocality: "Buckeye",
      addressRegion: "AZ",
      postalCode: "85326",
      addressCountry: "US",
    },
    geo: { "@type": "GeoCoordinates", latitude: 33.370709, longitude: -112.5854976 },
    openingHoursSpecification: OPENING.map((o) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: o.days,
      opens: o.opens,
      closes: o.closes,
    })),
    ...(closed.length
      ? {
          specialOpeningHoursSpecification: closed.map((d) => ({
            "@type": "OpeningHoursSpecification",
            validFrom: d,
            validThrough: d,
            opens: "00:00",
            closes: "00:00",
          })),
        }
      : {}),
    sameAs: ["https://www.instagram.com/casadeleyva", "https://www.facebook.com/455768217630279"],
  };
}
