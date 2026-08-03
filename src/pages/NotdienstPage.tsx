import type { LucideIcon } from "lucide-react"
import {
  Clock,
  Droplet,
  Flame,
  MapPin,
  Phone,
  PhoneCall,
  ShowerHead,
  Snowflake,
  Thermometer,
  TriangleAlert,
  Wrench,
  Waves,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/shared/PageHero"
import { Reveal } from "@/components/shared/Reveal"
import { SITE } from "@/lib/site"
import {
  breadcrumbSchema,
  organizationSchema,
  usePageSeo,
} from "@/lib/seo"

type EmergencyCase = {
  title: string
  description: string
  icon: LucideIcon
}

const EMERGENCY_CASES: EmergencyCase[] = [
  {
    title: "Gasgeruch",
    description: "Gasgeruch irgendwo in Ihrer Wohnung oder Ihrem Haus.",
    icon: Flame,
  },
  {
    title: "Rohrbruch oder Leck",
    description: "Geplatzte oder stark leckende Leitungen in Wand und Boden.",
    icon: Droplet,
  },
  {
    title: "Keine Heizung",
    description: "Ausfall der Heizung bei kaltem Wetter.",
    icon: Snowflake,
  },
  {
    title: "Warmwasser-Ausfall",
    description: "Warmwasserbereiter oder Boiler funktioniert nicht mehr.",
    icon: ShowerHead,
  },
  {
    title: "Verstopfte Abflüsse",
    description: "Verstopfte Abflüsse, die zu Überschwemmung führen.",
    icon: Waves,
  },
]

type WaitingTip = {
  title: string
  steps: string
  icon: LucideIcon
}

const WAITING_TIPS: WaitingTip[] = [
  {
    title: "Bei Gasgeruch",
    steps:
      "Kein Licht und keine Geräte einschalten. Fenster öffnen, das Gebäude verlassen und von draußen anrufen.",
    icon: TriangleAlert,
  },
  {
    title: "Bei Rohrbruch",
    steps:
      "Den Hauptwasserhahn zudrehen, falls Sie wissen, wo er sich befindet.",
    icon: Wrench,
  },
  {
    title: "Bei fehlender Heizung",
    steps:
      "Vor dem Anruf Thermostat und Kesseldruck prüfen – ist die Ursache einfach, spart das Zeit. Wir führen Sie sonst am Telefon durch.",
    icon: Thermometer,
  },
]

type ResponseWindow = {
  title: string
  description: string
  icon: LucideIcon
}

const RESPONSE_WINDOWS: ResponseWindow[] = [
  {
    title: "Meidling (1120)",
    description:
      "Wir betreuen den 12. Bezirk direkt und sind in den meisten Fällen gleichtags vor Ort.",
    icon: Clock,
  },
  {
    title: "Umliegende Bezirke",
    description:
      "Benachbarte Bezirke sind mit etwas längeren Wartezeiten abgedeckt.",
    icon: MapPin,
  },
]

export function NotdienstPage() {
  usePageSeo({
    path: "/notdienst",
    title: "Notdienst Installateur 1120 Wien – 0660 470 52 03",
    description:
      "Notdienst für Gas, Wasser und Heizung in Meidling (1120 Wien). Gasgeruch, Rohrbruch oder Heizungsausfall? Rufen Sie sofort an.",
    jsonLd: [
      breadcrumbSchema([
        { name: "Startseite", path: "/" },
        { name: "Leistungen", path: "/leistungen" },
        { name: "Notdienst", path: "/notdienst" },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <>
      <PageHero
        tone="crimson"
        overline="24/7 Notdienst"
        title={
          <>
            Wenn es nicht warten kann,{" "}
            <span className="text-white/80">warten wir auch nicht.</span>
          </>
        }
        description="Gasgeruch, ein Rohrbruch oder eine ausgefallene Heizung mitten im Winter – das sind keine Probleme, die in der Warteschleife landen sollten. Hier erfahren Sie, was im Ernstfall zu tun ist."
      >
        <Button asChild size="xl" className="bg-white text-primary hover:bg-primary-50">
          <a href={SITE.phoneHref}>
            <Phone aria-hidden="true" />
            {SITE.phoneDisplay}
          </a>
        </Button>
        <Button
          asChild
          size="xl"
          variant="ghost"
          className="text-white hover:bg-white/15 hover:text-white"
        >
          <a href="#bevor-wir-kommen">Tipps vor dem Anruf</a>
        </Button>
      </PageHero>

      <section className="bg-card">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Was zählt als Notfall
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Diese Situationen erfordern sofortiges Handeln.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Bei einer dieser Situationen nicht auf einen Rückruf warten –
              direkt anrufen. Wir priorisieren Notfalleinsätze vor geplanten
              Arbeiten.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EMERGENCY_CASES.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="flex h-full items-start gap-4 rounded-xl border bg-background p-5 shadow-sm">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-bold text-foreground">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
            <Reveal delay={0.36}>
              <div className="flex h-full flex-col justify-center gap-3 rounded-xl border border-dashed border-primary-200 bg-primary-50 p-5">
                <p className="text-sm font-medium text-primary-900">
                  Nicht sicher, ob es ein Notfall ist? Rufen Sie trotzdem an –
                  wir beraten Sie sofort.
                </p>
                <Button asChild variant="outline" className="self-start">
                  <a href={SITE.phoneHref}>
                    <PhoneCall aria-hidden="true" />
                    Jetzt anrufen
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="bevor-wir-kommen" className="bg-background">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Während Sie auf uns warten
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Was Sie sofort selbst tun können.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Drei einfache Schritte, die Schäden begrenzen und Zeit sparen –
              bevor wir bei Ihnen eintreffen.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {WAITING_TIPS.map((tip, index) => {
              const Icon = tip.icon
              return (
                <Reveal key={tip.title} delay={index * 0.08}>
                  <div className="relative flex h-full flex-col gap-4 rounded-xl border bg-card p-6 shadow-sm">
                    <span className="absolute top-6 right-6 text-4xl font-bold text-primary-50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex size-11 items-center justify-center rounded-lg bg-secondary-600 text-white">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <h3 className="text-lg font-bold text-foreground">
                      {tip.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {tip.steps}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Reaktionszeiten
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Wie schnell wir bei Ihnen sind.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {RESPONSE_WINDOWS.map((window, index) => {
              const Icon = window.icon
              return (
                <Reveal key={window.title} delay={index * 0.08}>
                  <div className="flex h-full items-start gap-4 rounded-xl border bg-background p-6 shadow-sm">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-tertiary-50 text-tertiary-600">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        {window.title}
                      </h3>
                      <p className="mt-1 text-muted-foreground">
                        {window.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.1} className="mt-8">
            <div className="flex flex-col items-start gap-4 rounded-xl bg-secondary-950 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
              <p className="font-medium">
                Unsicher bei der Anfahrtszeit für Ihre Adresse? Rufen Sie an –
                wir bestätigen sofort.
              </p>
              <Button asChild size="lg" className="shrink-0">
                <a href={SITE.phoneHref}>
                  <Phone aria-hidden="true" />
                  {SITE.phoneDisplay}
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
