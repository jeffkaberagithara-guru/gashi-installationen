import { Link } from "react-router"
import { Mail, MapPin, Phone } from "lucide-react"

import { Logo } from "@/components/shared/Logo"
import { LEGAL_LINKS, NAV_ITEMS, SITE } from "@/lib/site"

function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-200">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5"
            aria-label={`${SITE.tradeName} – Startseite`}
          >
            <Logo />
            <span className="text-lg font-bold tracking-tight text-white">
              Gashi Installations
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-neutral-400">
            {SITE.tagline} im {SITE.address.district} in Wien. Meisterbetrieb mit
            Notdienst – schnell, sauber und zuverlässig.
          </p>
        </div>

        <nav aria-label="Navigation" className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
            Leistungen
          </h2>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm text-neutral-400 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/notdienst"
            className="text-sm font-medium text-primary-200 transition-colors hover:text-white"
          >
            24/7 Notdienst
          </Link>
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
            Kontakt
          </h2>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            <Phone aria-hidden="true" className="size-4 text-primary-300" />
            {SITE.phoneDisplay}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            <Mail aria-hidden="true" className="size-4 text-primary-300" />
            {SITE.email}
          </a>
          <p className="inline-flex items-start gap-2 text-sm text-neutral-400">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-primary-300"
            />
            {SITE.address.street}
            <br />
            {SITE.address.postalCode} {SITE.address.city}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
            Rechtliches
          </h2>
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm text-neutral-400 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-neutral-400 sm:flex-row sm:px-6 lg:px-8">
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
