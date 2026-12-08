"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Menu, X } from "lucide-react";
import { AUTH_LINKS, NAV_LINKS, SITE_INFO } from "@/lib/constants";
import { LogoutButton } from "@/components/auth/LogoutButton";

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
      <defs>
        <radialGradient id="brandClayBg" cx="30%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#6D97FF" />
          <stop offset="65%" stopColor="#3B6EF5" />
          <stop offset="100%" stopColor="#2856D6" />
        </radialGradient>
        <radialGradient id="brandPin" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFA087" />
          <stop offset="100%" stopColor="#FF7A59" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="12" fill="url(#brandClayBg)" />
      <circle cx="18" cy="18" r="8" fill="#FFFFFF" />
      <circle cx="18" cy="18" r="4" fill="url(#brandPin)" />
      <rect x="23" y="23" width="8" height="4.5" rx="2.25" transform="rotate(45 23 23)" fill="#FFFFFF" />
    </svg>
  );
}

export function Navbar({ initialAuthenticated = false }: { initialAuthenticated?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuthenticated);
  const pathname = usePathname();

  const refreshSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { authenticated?: boolean };
      setIsAuthenticated(Boolean(data.authenticated));
    } catch {
      // Ignore transient network errors on passive navbar check
    }
  }, []);

  useEffect(() => {
    let active = true;
    const loadSession = async () => {
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        if (!res.ok || !active) return;
        const data = (await res.json()) as { authenticated?: boolean };
        if (active) setIsAuthenticated(Boolean(data.authenticated));
      } catch {
        // Ignore transient network errors on passive navbar check
      }
    };

    void loadSession();

    const onAuthChange = () => {
      void refreshSession();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("clf-auth-change", onAuthChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      active = false;
      window.removeEventListener("clf-auth-change", onAuthChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname, refreshSession]);

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === "/" && href.startsWith("/#")) {
      const targetId = href.slice(2);
      const element = document.getElementById(targetId);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border-soft/80 bg-canvas/90 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 rounded-xl py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <BrandMark />
          <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-ink whitespace-nowrap">
            {SITE_INFO.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleSectionClick(e, item.href)}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {item.label}
            </Link>
          ))}

          <div className="ml-2 flex items-center gap-2.5">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="clay-button-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold text-white transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  <span>Dashboard</span>
                </Link>
                <LogoutButton onLoggedOut={() => setIsAuthenticated(false)} />
              </>
            ) : (
              <>
                <Link
                  href={AUTH_LINKS[0].href}
                  className="clay-button-secondary rounded-full px-5 py-2 text-sm font-semibold text-ink transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {AUTH_LINKS[0].label}
                </Link>
                <Link
                  href={AUTH_LINKS[1].href}
                  className="clay-button-primary rounded-full px-5 py-2 text-sm font-semibold text-white transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {AUTH_LINKS[1].label}
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-2xl clay-button-secondary text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile collapsible menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-border-soft bg-canvas px-4 pb-5 pt-3 shadow-lg"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleSectionClick(e, item.href)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-ink transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-3 pt-2 border-t border-border-soft/70">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="clay-button-primary inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    <span>Dashboard</span>
                  </Link>
                  <LogoutButton
                    className="py-3"
                    onLoggedOut={() => {
                      setIsAuthenticated(false);
                      setMenuOpen(false);
                    }}
                  />
                </>
              ) : (
                <>
                  <Link
                    href={AUTH_LINKS[0].href}
                    onClick={() => setMenuOpen(false)}
                    className="clay-button-secondary inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {AUTH_LINKS[0].label}
                  </Link>
                  <Link
                    href={AUTH_LINKS[1].href}
                    onClick={() => setMenuOpen(false)}
                    className="clay-button-primary inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {AUTH_LINKS[1].label}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
