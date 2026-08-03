import type { LucideIcon } from "lucide-react"
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Flame,
  Gauge,
  ShieldCheck,
  Snowflake,
  Thermometer,
} from "lucide-react"
import { Link } from "react-router"

import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/shared/PageHero"
import { Reveal } from "@/components/shared/Reveal"
import {
  breadcrumbSchema,
  organizationSchema,
  usePageSeo,
} from "@/lib/seo"

type MaintenanceService = {
  title: string
  description: string
  icon: LucideIcon
  points: string[]
  accent: string
}

const MAINTENANCE_SERVICES: MaintenanceService[] = [
  {
    title: "Kesselwartung",
    description:
      "Die jährliche Wartung hält Ihren Kessel effizient, erkennt kleine Probleme, bevor sie teuer werden – und ist oft Voraussetzung dafür, dass die Herstellergarantie gültig bleibt.",
    icon: Flame,
    accent: "bg-primary-50 text-primary",
    points: [
      "Effizienz und Sicherheit prüfen",
      "Herstellergarantie sichern",
      "Kleine Fehler früh erkennen",
    ],
  },
  {
    title: "Gas-Installation & Sicherheitschecks",
    description:
      "Zertifizierte Prüfung von Gasleitungen und Gasgeräten mit vollständiger Dokumentation – ob Sie vermieten, eine Immobilie kaufen oder einfach eine Überprüfung fällig ist.",
    icon: ShieldCheck,
    accent: "bg-secondary-50 text-secondary-600",
    points: [
      "Zertifizierte Gas-Prüfung",
      "Vollständige Dokumentation",
      "Für Vermieter und Käufer",
    ],
  },
  {
    title: "Heizsaison-Vorbereitung",
    description:
      "Bevor es kalt wird, prüfen wir den Druck, entlüften die Heizkörper und kontrollieren Verschleiß – damit Ihre Anlage für die Monate gerüstet ist, in denen sie am härtesten arbeitet.",
    icon: Snowflake,
    accent: "bg-tertiary-50 text-tertiary-600",
    points: [
      "Druck prüfen",
      "Heizkörper entlüften",
      "Verschleiß kontrollieren",
    ],
  },
]

type Benefit = {
  title: string
  description: string
  icon: LucideIcon
}

const BENEFITS: Benefit[] = [
  {
    title: "Weniger Notfälle",
    description:
      "Die meisten Probleme, zu denen wir gerufen werden, wären bei einer Wartung frühzeitig aufgefallen.",
    icon: BadgeCheck,
  },
  {
    title: "Längere Lebensdauer",
    description:
      "Gepflegte Anlagen laufen länger und zuverlässiger – und müssen seltener vorzeitig ersetzt werden.",
    icon: Gauge,
  },
  {
    title: "Niedrigere Kosten",
    description:
      "Ein kleiner Wartungsaufwand kostet deutlich weniger als ein teurer Notfall am Wochenende.",
    icon: Thermometer,
  },
]

export function WartungPage() {
  usePageSeo({
    path: "/wartung",
    title: "Wartung & Sicherheitschecks – Installateur 1120 Wien",
    description:
      "Gasthermen-Wartung, Sicherheitschecks und Heizungsvorbereitung für den Winter. Regelmäßige Wartung verhindert teure Notfälle.",
    jsonLd: [
      breadcrumbSchema([
        { name: "Startseite", path: "/" },
        { name: "Wartung", path: "/wartung" },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <>
      <PageHero
        tone="navy"
        overline="Wartung"
        title={
          <>
            Die Arbeit, die{" "}
            <span className="text-tertiary-400">den Notruf verhindert.</span>
          </>
        }
        description="Die meisten Probleme, zu denen wir gerufen werden, hätten frühzeitig erkannt werden können. Regelmäßige Wartung ist die günstigste Versicherung für Ihre Heizung und Gasanlage."
      >
        <Button asChild size="xl">
          <Link to="/kontakt">
            <CalendarCheck aria-hidden="true" />
            Wartungstermin vereinbaren
          </Link>
        </Button>
      </PageHero>

      <section className="bg-card">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-3">
            {MAINTENANCE_SERVICES.map((service, index) => {
              const Icon = service.icon
              return (
                <Reveal key={service.title} delay={index * 0.08}>
                  <div className="flex h-full flex-col gap-5 rounded-xl border border-t-4 border-t-secondary-600 bg-background p-6 shadow-sm">
                    <span
                      className={`flex size-11 items-center justify-center rounded-lg ${service.accent}`}
                    >
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <h2 className="text-xl font-bold text-foreground">
                      {service.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <ul className="mt-auto flex flex-col gap-2 border-t pt-4">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-center gap-2.5">
                          <BadgeCheck
                            aria-hidden="true"
                            className="size-4 shrink-0 text-secondary-600"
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
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Warum Wartung?
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Vorsorge schlägt Reparatur.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Reveal key={benefit.title} delay={index * 0.08}>
                  <div className="flex h-full flex-col items-start gap-4 rounded-xl border bg-card p-6 shadow-sm">
                    <span className="flex size-11 items-center justify-center rounded-lg bg-primary-50 text-primary">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <h3 className="text-lg font-bold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.1} className="mt-10">
            <div className="flex flex-col items-center justify-between gap-5 rounded-xl bg-secondary-950 p-8 text-center text-white sm:flex-row sm:text-left">
              <div>
                <h3 className="text-xl font-bold">
                  Jährlich warten lassen – sicher, effizient, dokumentiert.
                </h3>
                <p className="mt-1 text-secondary-100">
                  Wir vereinbaren einen Termin, der zu Ihrem Alltag passt.
                </p>
              </div>
              <Button asChild size="lg" className="shrink-0">
                <Link to="/kontakt">
                  Wartungstermin vereinbaren
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
