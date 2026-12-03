"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, currentLabel, drawerOpen, isActive, keepOpenedAt } from "@/lib/adminNav";

function Icon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    members: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 20c0-3 2.7-5 5.5-5s5.5 2 5.5 5" />
        <path d="M16 5.5a3 3 0 0 1 0 5.5" />
        <path d="M20.5 20c0-2.3-1.6-4-3.7-4.6" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </>
    ),
    gift: (
      <>
        <rect x="3" y="8" width="18" height="4" rx="1" />
        <path d="M5 12v9h14v-9" />
        <path d="M12 8v13" />
        <path d="M12 8C12 5 10.5 3.5 9 4s-1 3.5 3 4z" />
        <path d="M12 8c0-3 1.5-4.5 3-4s1 3.5-3 4z" />
      </>
    ),
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
    plug: <path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5" />,
    flyer: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9" r="1.5" />
        <path d="M21 16l-5-5-4 4-2-2-4 4" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4.5" width="18" height="16" rx="2" />
        <path d="M3 9.5h18" />
        <path d="M8 3v3M16 3v3" />
      </>
    ),
    sms: <path d="M21 11.5a7.5 7.5 0 0 1-10.8 6.7L4 20l1.8-5.2A7.5 7.5 0 1 1 21 11.5z" />,
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2M12 18.5v2M20.5 12h-2M5.5 12h-2M18 6l-1.4 1.4M7.4 16.6 6 18M18 18l-1.4-1.4M7.4 7.4 6 6" />
      </>
    ),
  };
  return (
    <svg
      className="ico"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] ?? null}
    </svg>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/cocina";
  const current = currentLabel(pathname);

  // Phone/tablet nav drawer. It remembers the page it was opened on, so any
  // navigation closes it (see drawerOpen). On desktop the menu button is
  // hidden and none of this shows.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  // Forget the page once it changes, or coming back to it would reopen the
  // drawer. Setting state during render is React's pattern for this.
  const kept = keepOpenedAt(openedAt, pathname);
  if (kept !== openedAt) setOpenedAt(kept);
  const open = drawerOpen(openedAt, pathname);
  const close = () => setOpenedAt(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      closeRef.current?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpenedAt(null);
      };
      // Widening past the drawer breakpoint (a rotated tablet, a resized
      // window) closes it, so the desktop page is never left inert.
      const wide = window.matchMedia("(min-width: 861px)");
      const onWide = () => {
        if (wide.matches) setOpenedAt(null);
      };
      onWide();
      document.addEventListener("keydown", onKey);
      wide.addEventListener("change", onWide);
      return () => {
        document.removeEventListener("keydown", onKey);
        wide.removeEventListener("change", onWide);
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      menuRef.current?.focus();
    }
  }, [open]);

  return (
    <div className={`cq${open ? " nav-open" : ""}`}>
      <aside className="cq-sidebar" id="cq-nav-drawer" aria-label="Admin menu">
        <div className="cq-brand">
          <button
            type="button"
            ref={closeRef}
            className="cq-close"
            aria-label="Close menu"
            onClick={close}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/email/logo.jpg" alt="Casa de Leyva" className="cq-logo" />
          <div className="cq-brand-tag">Rewards Admin</div>
        </div>
        <nav className="cq-nav">
          {NAV.map((g) => (
            <div className="cq-group" key={g.group}>
              <div className="cq-group-label">{g.group}</div>
              {g.items.map((it) =>
                it.soon || !it.href ? (
                  <div className="cq-item soon" key={it.label}>
                    <Icon name={it.icon} />
                    <span>{it.label}</span>
                    <span className="tag">Soon</span>
                  </div>
                ) : (
                  <Link
                    key={it.label}
                    href={it.href}
                    className={`cq-item${isActive(it.href, pathname) ? " active" : ""}`}
                    aria-current={isActive(it.href, pathname) ? "page" : undefined}
                    onClick={close}
                  >
                    <Icon name={it.icon} />
                    <span>{it.label}</span>
                  </Link>
                ),
              )}
            </div>
          ))}
        </nav>
        <div className="cq-foot">
          <button
            type="button"
            className="cq-lock"
            onClick={async () => {
              await fetch("/api/logout", { method: "POST" });
              window.location.href = "/cocina-login";
            }}
          >
            Lock admin
          </button>
        </div>
      </aside>
      <div className="cq-backdrop" aria-hidden="true" onClick={close} />
      {/* While the drawer is open the page behind it is inert, so Tab
          stays inside the menu. */}
      <div className="cq-main" inert={open}>
        <div className="cq-topbar">
          <button
            type="button"
            ref={menuRef}
            className="cq-menu"
            aria-label="Open menu"
            aria-controls="cq-nav-drawer"
            aria-expanded={open}
            onClick={() => setOpenedAt(pathname)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <span>Casa Rewards</span>
          <span className="sep">›</span>
          <span className="cur">{current}</span>
        </div>
        <div className="cq-inner">{children}</div>
      </div>
    </div>
  );
}
