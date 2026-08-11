import { Link } from "react-router"
import { Mail, MapPin, Phone } from "lucide-react"

import { Logo } from "@/components/shared/Logo"
import { LEGAL_LINKS, NAV_ITEMS, SITE } from "@/lib/site"

function Footer() {
  return (
    <footer className="border-t border-border bg-background text-muted-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            aria-label={`${SITE.tradeName} – Startseite`}
            className="inline-flex w-fit items-center rounded-xl bg-card p-3 shadow-sm"
          >
            <Logo />
          </Link>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {SITE.tagline} im {SITE.address.district} in Wien. Meisterbetrieb mit
            Notdienst – schnell, sauber und zuverlässig.
          </p>
        </div>

        <nav aria-label="Navigation" className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
            Leistungen
          </h2>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/notdienst"
            className="text-sm font-medium text-primary transition-colors hover:text-primary-700"
          >
            24/7 Notdienst
          </Link>
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
            Kontakt
          </h2>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Phone aria-hidden="true" className="size-4 text-primary" />
            {SITE.phoneDisplay}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail aria-hidden="true" className="size-4 text-secondary-600" />
            {SITE.email}
          </a>
          <p className="inline-flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-tertiary-600"
            />
            {SITE.address.street}
            <br />
            {SITE.address.postalCode} {SITE.address.city}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
            Rechtliches
          </h2>
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {SITE.name}</p>
          <p>
            {SITE.tagline} · {SITE.address.postalCode} {SITE.address.city}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
