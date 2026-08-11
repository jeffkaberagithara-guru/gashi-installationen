import { Link } from "react-router"
import { CalendarCheck, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/shared/Reveal"
import { SITE } from "@/lib/site"

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-card text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-tertiary-400/25 blur-3xl"
      />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8 lg:py-20">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-tertiary-600 uppercase">
            Jetzt anfragen
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Bereit für einen Termin oder ein Angebot?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Wir melden uns schnellstmöglich zurück und beraten Sie gerne zu
            Ihrem Projekt in Wien.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
          <Button asChild size="xl">
            <Link to="/kontakt">
              <CalendarCheck aria-hidden="true" />
              Angebot anfordern
            </Link>
          </Button>
          <Button
            asChild
            size="xl"
            variant="outline"
            className="border-secondary-300 bg-white text-secondary-700 hover:bg-secondary-50 hover:text-secondary-800"
          >
            <a href={SITE.phoneHref}>
              <Phone aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
