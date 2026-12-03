// The /cocina admin nav: what it links to and which entry is current. Kept
// out of AdminShell so it can be tested (the repo has no jsdom); the shell
// only renders what these return.

export type NavItem = { label: string; href?: string; icon: string; soon?: boolean };
export type NavGroup = { group: string; items: NavItem[] };

export const NAV: NavGroup[] = [
  {
    group: "Overview",
    items: [
      { label: "Dashboard", href: "/cocina", icon: "dashboard" },
      { label: "Bookings", href: "/cocina/bookings", icon: "calendar" },
    ],
  },
  {
    group: "Members",
    items: [
      { label: "All Members", href: "/cocina/members", icon: "members" },
      { label: "Rewards", href: "/cocina/rewards", icon: "gift" },
    ],
  },
  {
    group: "Marketing",
    items: [
      { label: "Campaigns", href: "/cocina/campaigns", icon: "mail" },
      { label: "Website", href: "/cocina/website", icon: "flyer" },
      { label: "Channels", href: "/cocina/channels", icon: "plug" },
    ],
  },
  { group: "Settings", items: [{ label: "Settings", icon: "gear", soon: true }] },
];

// The dashboard is active only on /cocina itself; every other entry is active
// on its own page and anything under it.
export function isActive(href: string, pathname: string): boolean {
  if (href === "/cocina") return pathname === "/cocina";
  return pathname === href || pathname.startsWith(href + "/");
}

// The page name shown in the top bar.
export function currentLabel(pathname: string): string {
  return (
    NAV.flatMap((g) => g.items).find((i) => i.href && isActive(i.href, pathname))?.label ??
    "Admin"
  );
}

// The mobile drawer remembers the page it was opened on, and counts as open
// only while that page is still showing. Any navigation (a nav tap, a link in
// the page, the back button) therefore closes it without an effect.
export function drawerOpen(openedAt: string | null, pathname: string): boolean {
  return openedAt !== null && openedAt === pathname;
}

// What to remember on the next render. Once the page has changed, the page
// the drawer was opened on is forgotten, so coming back to it later (the back
// button, a link in the page) does not reopen the drawer.
export function keepOpenedAt(openedAt: string | null, pathname: string): string | null {
  return drawerOpen(openedAt, pathname) ? openedAt : null;
}
