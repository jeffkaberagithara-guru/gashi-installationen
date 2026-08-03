import type { LucideIcon } from "lucide-react"
import {
  ArrowRight,
  ClipboardCheck,
  FileText,
  Scale,
  Siren,
} from "lucide-react"
import { Link } from "react-router"

import { Button } from "@/components/ui/button"
import { CtaBand } from "@/components/shared/CtaBand"
import { PageHero } from "@/components/shared/PageHero"
import { Reveal } from "@/components/shared/Reveal"
import {
  breadcrumbSchema,
  organizationSchema,
  usePageSeo,
} from "@/lib/seo"
import { cn } from "@/lib/utils"

type CommercialFeature = {
  title: string
  description: string
  icon: LucideIcon
  iconBg: string
  points: string[]
}

const COMMERCIAL_FEATURES: CommercialFeature[] = [
  {
    title: "Wartungsverträge",
    description:
      "Geplante Wartung über alle Ihre Objekte – mit konsistenten Berichten, damit Sie den Zustand Ihrer Anlagen immer kennen. Nicht erst, wenn etwas kaputt ist.",
    icon: ClipboardCheck,
    iconBg: "bg-primary-50 text-primary",
    points: [
      "Termingerechte Wartung über alle Einheiten",
      "Einheitliche Berichte & Dokumentation",
      "Zustand Ihrer Anlagen jederzeit im Blick",
    ],
  },
  {
    title: "Prioritätsreaktion",
    description:
      "Gewerbekunden werden bei Routinearbeiten und Notfällen priorisiert – denn ein Heizungsausfall im Mehrparteienhaus betrifft mehr als einen Haushalt.",
    icon: Siren,
    iconBg: "bg-secondary-50 text-secondary-600",
    points: [
      "Priorisierte Terminvergabe",
      "Schnelle Reaktion bei Notfällen",
      "Planbarer Betrieb über alle Objekte",
    ],
  },
  {
    title: "Klare Konditionen",
    description:
      "Gewerbliche Preise und Vertragsbedingungen sind separat von Privatkunden strukturiert – abgestimmt auf Ihr Immobilienportfolio und Ihren Berichtsbedarf.",
    icon: Scale,
    iconBg: "bg-tertiary-50 text-tertiary-600",
    points: [
      "Separate Gewerbekonditionen",
      "Verträge passend zum Portfolio",
      "Nachvollziehbare Abrechnung",
    ],
  },
]

const REPORT_POINTS = [
  "Ein Ansprechpartner für alle Objekte",
  "Planbare Kosten statt Überraschungen",
  "Vollständige Unterlagen für Prüfungen und Abnahmen",
]

export function GewerbePage() {
  usePageSeo({
    path: "/gewerbe",
    title: "Gewerbekunden – Wartungsverträge & Prioritätsservice in Wien",
    description:
      "Zuverlässige Wartung für Hausverwaltungen und Unternehmen in Wien. Wartungsverträge, Prioritätsreaktion und klare Konditionen.",
    jsonLd: [
      breadcrumbSchema([
        { name: "Startseite", path: "/" },
        { name: "Gewerbekunden", path: "/gewerbe" },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <>
      <PageHero
        overline="Gewerbekunden"
        title={
          <>
            Zuverlässige Wartung für{" "}
            <span className="text-primary">Vermieter und Betriebe.</span>
          </>
        }
        description="Sanitär- und Heizungstechnik über mehrere Einheiten oder in einer Gewerbeimmobilie zu betreuen, ist eine andere Aufgabe als ein einzelner Haushalt: andere Zeitpläne, andere Verantwortung – und kein Platz für einen Partner, der nicht erscheint."
      >
        <Button asChild size="xl">
          <Link to="/kontakt">
            Wartungsvertrag besprechen
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <section className="bg-card">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-3">
            {COMMERCIAL_FEATURES.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Reveal key={feature.title} delay={index * 0.08}>
                  <div className="flex h-full flex-col gap-5 rounded-xl border border-t-4 border-t-secondary-600 bg-background p-6 shadow-sm">
                    <span
                      className={cn(
                        "flex size-11 items-center justify-center rounded-lg",
                        feature.iconBg
                      )}
                    >
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <h2 className="text-xl font-bold text-foreground">
                      {feature.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                    <ul className="mt-auto flex flex-col gap-2 border-t pt-4">
                      {feature.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <FileText
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-secondary-600"
                          />
                          <span className="text-sm text-foreground">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Für Hausverwaltungen &amp; Eigentümer
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Ein Partner, auf den Sie sich verlassen können.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {REPORT_POINTS.map((point, index) => (
              <Reveal key={point} delay={index * 0.08}>
                <div className="flex h-full items-start gap-4 rounded-xl border bg-card p-6 shadow-sm">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary-600 text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="font-medium text-foreground">{point}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
