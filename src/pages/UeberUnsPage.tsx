import type { LucideIcon } from "lucide-react"
import { Award, MapPin, UserCheck } from "lucide-react"

import { CtaBand } from "@/components/shared/CtaBand"
import { PageHero } from "@/components/shared/PageHero"
import { RatingStars } from "@/components/shared/RatingStars"
import { Reveal } from "@/components/shared/Reveal"
import { REVIEWS } from "@/data/reviews"
import {
  breadcrumbSchema,
  organizationSchema,
  usePageSeo,
} from "@/lib/seo"
import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80"

type Highlight = {
  title: string
  description: string
  icon: LucideIcon
  iconBg: string
}

const HIGHLIGHTS: Highlight[] = [
  {
    title: "Meisterbetrieb",
    description:
      "Gas, Wasser und Heizung aus einer Hand – mit Meisterqualität in jedem Auftrag.",
    icon: Award,
    iconBg: "bg-primary-50 text-primary",
  },
  {
    title: "Aus Meidling, für ganz Wien",
    description:
      "Direkt im 12. Bezirk zuhause, betreuen wir auf Anfrage auch alle anderen Wiener Bezirke.",
    icon: MapPin,
    iconBg: "bg-secondary-50 text-secondary-600",
  },
  {
    title: "Ein Ansprechpartner",
    description:
      "Von der ersten Anfrage bis zur Übergabe betreut Sie ein vertrautes Team – persönlich und verbindlich.",
    icon: UserCheck,
    iconBg: "bg-tertiary-50 text-tertiary-600",
  },
]

export function UeberUnsPage() {
  usePageSeo({
    path: "/ueber-uns",
    title: "Über uns – Gashi Installations GmbH, Meisterbetrieb in 1120 Wien",
    description:
      "Gashi Installations GmbH – Meisterbetrieb für Gas, Wasser und Heizung in Meidling, 1120 Wien. 100 % Weiterempfehlung.",
    jsonLd: [
      breadcrumbSchema([
        { name: "Startseite", path: "/" },
        { name: "Über uns", path: "/ueber-uns" },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <>
      <PageHero
        overline="Über uns"
        title={
          <>
            Meisterbetrieb in{" "}
            <span className="text-primary">1120 Wien – Meidling.</span>
          </>
        }
        description={`Die ${SITE.name} ist Ihr Meisterbetrieb für Gas, Wasser und Heizung im 12. Bezirk. Unter der Leitung von ${SITE.managingDirector} verbinden wir handwerkliche Sorgfalt mit verlässlichem Service – vom Notdienst bis zur Bad-Sanierung.`}
      />

      <section className="bg-card">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border bg-card shadow-md">
              <img
                src={ABOUT_IMAGE}
                alt="Sanitär- und Heizungsinstallation von Gashi Installations in Wien"
                width={1200}
                height={900}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs font-semibold tracking-widest text-primary uppercase">
                  Wer wir sind
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                  Handwerk, das in Wien zuhause ist.
                </h2>
              </div>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Wir betreuen Haushalte und Gewerbe in Meidling direkt und
                gleichtags – die übrigen Bezirke Wiens auf Anfrage mit kurzen
                Wartezeiten. Was uns auszeichnet: klare Angebote, saubere
                Arbeit und eine vollständige Dokumentation zu jedem Auftrag.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {HIGHLIGHTS.map((highlight, index) => {
                  const Icon = highlight.icon
                  return (
                    <Reveal key={highlight.title} delay={index * 0.08}>
                      <div className="flex h-full flex-col gap-3 rounded-xl border bg-background p-4 shadow-sm">
                        <span
                          className={cn(
                            "flex size-9 items-center justify-center rounded-lg",
                            highlight.iconBg
                          )}
                        >
                          <Icon aria-hidden="true" className="size-5" />
                        </span>
                        <h3 className="text-sm font-bold text-foreground">
                          {highlight.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {highlight.description}
                        </p>
                      </div>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Bewertungen
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Das sagen unsere Kundinnen und Kunden.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <Reveal className="lg:col-span-1">
              <div className="flex h-full flex-col justify-center gap-4 rounded-xl bg-secondary-950 p-8 text-white">
                <p className="text-5xl font-bold">
                  {SITE.rating.average},0
                </p>
                <RatingStars rating={SITE.rating.average} starClassName="size-6" />
                <p className="text-lg font-semibold">
                  {SITE.rating.recommendation}
                </p>
                <p className="text-sm text-secondary-100">
                  basierend auf {SITE.rating.count} verifizierten Bewertungen
                </p>
              </div>
            </Reveal>

            <div className="grid gap-5 lg:col-span-2">
              {REVIEWS.map((review, index) => (
                <Reveal key={review.author} delay={index * 0.08}>
                  <figure className="flex h-full flex-col gap-3 rounded-xl border bg-card p-6 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <RatingStars rating={review.rating} />
                      <span className="text-xs text-muted-foreground">
                        {review.date}
                      </span>
                    </div>
                    <blockquote className="flex-1 leading-relaxed text-muted-foreground">
                      „{review.quote}“
                    </blockquote>
                    <figcaption className="font-semibold text-foreground">
                      {review.author}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
