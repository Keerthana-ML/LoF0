import Link from "next/link";
import { FOOTER_LINKS, SITE_INFO } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border-soft bg-surface-soft/70">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/"
              className="font-heading text-base sm:text-lg font-bold text-ink hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-md"
            >
              {SITE_INFO.name}
            </Link>
            <p className="mt-1 text-xs sm:text-sm text-ink-muted">{SITE_INFO.collegeNote}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-muted transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-md py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="mt-6 border-t border-border-soft pt-5 text-xs text-ink-muted">
          &copy; 2026 {SITE_INFO.name}
        </p>
      </div>
    </footer>
  );
}
