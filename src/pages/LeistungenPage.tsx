import type { LucideIcon } from "lucide-react"
import {
  ArrowRight,
  Bath,
  Building2,
  Flame,
  PlusCircle,
  Thermometer,
  Waves,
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

type ServiceDetail = {
  title: string
  description: string
  icon: LucideIcon
  points: string[]
  iconBg: string
  borderTop: string
  href?: string
}

const SERVICE_DETAILS: ServiceDetail[] = [
  {
    title: "Bad- & Kücheninstallation",
    description:
      "Vom tropfenden Wasserhahn bis zur kompletten Neuverrohrung: die Alltagsarbeiten, die ein Zuhause am Laufen halten – ausgeführt mit sauberem Handwerk.",
    icon: Bath,
    iconBg: "bg-primary-50 text-primary",
    borderTop: "border-t-primary",
    points: [
      "Armaturen & Sanitärkeramik montieren",
      "Leitungen verlegen & umbauen",
      "Abflüsse und Siphons reparieren",
      "Anschlüsse für laufende Umbauten",
    ],
  },
  {
    title: "Rohrreinigung",
    description:
      "Verstopfte Abflüsse und Rohre werden schnell und schonend beseitigt – bevor aus einer Verstopfung ein Notfall mit Überschwemmung wird.",
    icon: Waves,
    iconBg: "bg-tertiary-50 text-tertiary-600",
    borderTop: "border-t-tertiary-400",
    points: [
      "Verstopfungen fachgerecht beseitigen",
      "Schonende Reinigung der Leitungen",
      "Sofortige Funktionskontrolle",
    ],
  },
  {
    title: "Neue Installationen & Aufwertungen",
    description:
      "Zweites Bad, erneuerte Leitungen oder ein neuer Warmwasserbereiter: Wir begleiten Ihre Installation von der Planung bis zur zertifizierten Übergabe – dokumentiert und vollständig.",
    icon: PlusCircle,
    iconBg: "bg-secondary-50 text-secondary-600",
    borderTop: "border-t-secondary-600",
    points: [
      "Planung bis zur zertifizierten Übergabe",
      "Nichts bleibt halbfertig",
      "Vollständige Dokumentation",
    ],
  },
  {
    title: "Heizungsbau",
    description:
      "Planung und Montage von Heizungsanlagen – vom einzelnen Heizkörper bis zur kompletten Modernisierung Ihrer Heizung in Wien.",
    icon: Thermometer,
    iconBg: "bg-primary-50 text-primary",
    borderTop: "border-t-primary",
    points: [
      "Heizkörper montieren & austauschen",
      "Komplette Heizungsmodernisierung",
      "Hydraulischer Abgleich & Inbetriebnahme",
    ],
  },
  {
    title: "Gasthermen-Wartung",
    description:
      "Regelmäßige Wartung Ihrer Gastherme – für Sicherheit, Effizienz und volle Herstellergarantie. Jährlich, dokumentiert, unkompliziert.",
    icon: Flame,
    iconBg: "bg-secondary-50 text-secondary-600",
    borderTop: "border-t-secondary-600",
    href: "/wartung",
    points: [
      "Sicherheits- und Effizienzprüfung",
      "Herstellergarantie sichern",
      "Kleine Fehler früh erkennen",
    ],
  },
  {
    title: "Renovierungsunterstützung",
    description:
      "Sie arbeiten mit Architekt oder Bauleiter an einer Wohnungs- oder Hausrenovierung? Wir stimmen Sanitär-, Gas- und Heizungsarbeiten auf Ihren Zeitplan ab.",
    icon: Building2,
    iconBg: "bg-tertiary-50 text-tertiary-600",
    borderTop: "border-t-tertiary-400",
    points: [
      "Sanitär, Gas & Heizung gebündelt",
      "Koordination rund um Ihren Zeitplan",
      "Ihr Umbau wird kein Flaschenhals",
    ],
  },
]

export function LeistungenPage() {
  usePageSeo({
    path: "/leistungen",
    title: "Leistungen – Sanitär, Heizung & Installation in 1120 Wien",
    description:
      "Sanitärinstallation, Heizungsbau, Bad-Sanierung und Rohrreinigung in Wien. Handwerk, das beim ersten Mal richtig gemacht wird.",
    jsonLd: [
      breadcrumbSchema([
        { name: "Startseite", path: "/" },
        { name: "Leistungen", path: "/leistungen" },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <>
      <PageHero
        overline="Unsere Leistungen"
        title={
          <>
            Sanitär, Heizung &amp; Gas –{" "}
            <span className="text-primary">
              Handwerk, das beim ersten Mal richtig gemacht wird.
            </span>
          </>
        }
        description="Ob Sie etwas reparieren lassen, das Sie schon lange stört, oder eine komplette Bad-Sanierung planen: Das ist die Arbeit, die wir am häufigsten machen – und genau dort zeigt sich handwerkliche Qualität."
      >
        <Button asChild size="xl">
          <Link to="/kontakt">
            Angebot anfordern
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <section className="bg-card">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {SERVICE_DETAILS.map((service, index) => {
              const Icon = service.icon

              const content = (
                <>
                  <span className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "flex size-11 items-center justify-center rounded-lg",
                        service.iconBg
                      )}
                    >
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    {service.href ? (
                      <span className="text-xs font-semibold tracking-wide text-primary uppercase">
                        Zur Wartungsseite
                      </span>
                    ) : null}
                  </span>
                  <h2 className="text-xl font-bold text-foreground">
                    {service.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="mt-auto flex flex-col gap-2 border-t pt-4">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </>
              )

              return (
                <Reveal key={service.title} delay={index * 0.06}>
                  <div
                    className={cn(
                      "flex h-full flex-col gap-4 rounded-xl border border-t-4 bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md",
                      service.borderTop
                    )}
                  >
                    {service.href ? (
                      <Link
                        to={service.href}
                        className="flex h-full flex-col gap-4"
                      >
                        {content}
                      </Link>
                    ) : (
                      content
                    )}
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
