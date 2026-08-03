import { Link, useLocation } from "react-router"
import { ArrowLeft, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { usePageSeo } from "@/lib/seo"
import { NAV_ITEMS, SITE } from "@/lib/site"

export function NotFoundPage() {
  const location = useLocation()
  usePageSeo({
    path: location.pathname,
    title: "Seite nicht gefunden – Gashi Installations",
    description:
      "Diese Seite existiert nicht. Zurück zur Startseite der Gashi Installations GmbH in 1120 Wien.",
  })

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold tracking-widest text-primary uppercase">
        Fehler 404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">
        Seite nicht gefunden
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Die aufgerufene Seite existiert nicht oder wurde verschoben. Hier
        finden Sie den Weg zurück.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild size="lg">
          <Link to="/">
            <ArrowLeft aria-hidden="true" />
            Zur Startseite
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={SITE.phoneHref}>
            <Phone aria-hidden="true" />
            {SITE.phoneDisplay}
          </a>
        </Button>
      </div>

      <nav aria-label="Beliebte Seiten" className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className="font-medium text-primary transition-colors hover:text-primary-700"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
