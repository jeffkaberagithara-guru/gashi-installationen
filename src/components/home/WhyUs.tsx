import type { LucideIcon } from "lucide-react"
import { Award, BadgeCheck, FileCheck, Siren } from "lucide-react"

import { Reveal } from "@/components/shared/Reveal"
import { cn } from "@/lib/utils"

type TrustFeature = {
  title: string
  description: string
  icon: LucideIcon
  accent: string
}

const TRUST_FEATURES: TrustFeature[] = [
  {
    title: "Meisterbetrieb",
    description:
      "Meisterqualität in jedem Auftrag – Gas, Wasser und Heizung aus einer Hand in Wien.",
    icon: Award,
    accent: "bg-primary-50 text-primary",
  },
  {
    title: "Zertifizierte Gasarbeiten",
    description:
      "Geprüfte Gas-Installationen mit vollständiger Dokumentation und sauberer Abnahme.",
    icon: BadgeCheck,
    accent: "bg-secondary-50 text-secondary-600",
  },
  {
    title: "Transparente Dokumentation",
    description:
      "Klare Angebote, nachvollziehbare Abrechnung und lückenlose Unterlagen zu jedem Auftrag.",
    icon: FileCheck,
    accent: "bg-tertiary-50 text-tertiary-600",
  },
  {
    title: "Schneller Notdienst",
    description:
      "Gleichtags-Einsätze in Meidling – umliegende Bezirke mit kurzen Wartezeiten.",
    icon: Siren,
    accent: "bg-primary-50 text-primary",
  },
]

function WhyUs() {
  return (
    <section className="bg-card">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">
            Warum Gashi?
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Handwerk, dem Sie vertrauen können.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ihr Zuhause verdient mehr als schnelle Fixes. Wir arbeiten sauber,
            dokumentiert und so, dass es beim ersten Mal hält.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_FEATURES.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Reveal key={feature.title} delay={index * 0.08}>
                <div className="flex h-full flex-col gap-4 rounded-xl border bg-background p-6 shadow-sm">
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-lg",
                      feature.accent
                    )}
                  >
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyUs
