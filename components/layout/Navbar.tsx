import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MobileNav } from "@/components/layout/MobileNav";
import { NAV_ITEMS, SITE_IDENTITY } from "@/data/profile";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-canvas/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group inline-flex min-h-11 min-w-0 shrink-0 items-center gap-3 rounded-md py-1.5"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/12 bg-surface font-mono text-xs font-semibold tracking-wider text-ink-primary transition-colors group-hover:border-accent/40 group-hover:text-accent"
          >
            {SITE_IDENTITY.initials}
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate whitespace-nowrap text-sm font-semibold tracking-tight text-ink-primary">
              {SITE_IDENTITY.fullName}
            </span>
            <span className="hidden truncate whitespace-nowrap font-mono text-xs tracking-wide text-ink-muted sm:inline">
              {SITE_IDENTITY.presentation}
            </span>
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-ink-secondary transition-colors duration-200 hover:bg-white/[0.04] hover:text-ink-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <MobileNav items={NAV_ITEMS} />
      </Container>
    </header>
  );
}
