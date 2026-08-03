import { Globe, Mail, MapPin, Phone, Siren } from "lucide-react"

import { ContactForm } from "@/components/kontakt/ContactForm"
import { PageHero } from "@/components/shared/PageHero"
import { Reveal } from "@/components/shared/Reveal"
import {
  breadcrumbSchema,
  organizationSchema,
  plumberSchema,
  usePageSeo,
} from "@/lib/seo"
import { SITE } from "@/lib/site"

const MAP_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=16.3218%2C48.1789%2C16.3338%2C48.1889&layer=mapnik&marker=48.1839%2C16.3278"

const CONTACT_DETAILS = [
  {
    icon: MapPin,
    label: "Adresse",
    value: `${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}`,
    href: undefined as string | undefined,
  },
  {
    icon: Phone,
    label: "Telefon",
    value: SITE.phoneDisplay,
    href: SITE.phoneHref,
  },
  {
    icon: Mail,
    label: "E-Mail",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: Globe,
    label: "Web",
    value: "www.gashi-installationen.at",
    href: SITE.url,
  },
]

export function KontaktPage() {
  usePageSeo({
    path: "/kontakt",
    title: "Kontakt – Angebot anfordern | Gashi Installations 1120 Wien",
    description:
      "Kontaktieren Sie Gashi Installations in Wien: Angebot anfordern, Termin vereinbaren oder Notdienst rufen. 0660 470 52 03.",
    jsonLd: [
      plumberSchema(),
      breadcrumbSchema([
        { name: "Startseite", path: "/" },
        { name: "Kontakt", path: "/kontakt" },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <>
      <PageHero
        overline="Kontakt"
        title={
          <>
            Wir sind für Sie da – <span className="text-primary">in Wien.</span>
          </>
        }
        description="Fordern Sie ein Angebot an, vereinbaren Sie einen Wartungstermin oder klären Sie ein Anliegen – wir melden uns schnellstmöglich zurück."
      />

      <section className="bg-card">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-14 lg:px-8 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-5">
              <div className="rounded-xl border bg-background p-6 shadow-sm">
                <h2 className="text-xl font-bold text-foreground">
                  Kontaktdaten
                </h2>
                <ul className="mt-5 flex flex-col gap-4">
                  {CONTACT_DETAILS.map((item) => {
                    const Icon = item.icon
                    const inner = (
                      <>
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary-50 text-secondary-600">
                          <Icon aria-hidden="true" className="size-5" />
                        </span>
                        <span className="flex flex-col gap-0.5">
                          <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                            {item.label}
                          </span>
                          <span className="font-medium text-foreground">
                            {item.value}
                          </span>
                        </span>
                      </>
                    )
                    return (
                      <li key={item.label}>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="flex items-center gap-3 transition-opacity hover:opacity-75"
                          >
                            {inner}
                          </a>
                        ) : (
                          <span className="flex items-center gap-3">{inner}</span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="rounded-xl border border-t-4 border-t-primary bg-primary-50 p-6">
                <p className="font-semibold text-primary-900">
                  Notfall außerhalb der Geschäftszeiten?
                </p>
                <p className="mt-1 text-sm text-primary-800">
                  Rufen Sie uns direkt an – wir sind auch für Notfälle
                  erreichbar und priorisieren dringende Einsätze.
                </p>
                <a
                  href={SITE.phoneHref}
                  className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                >
                  <Siren aria-hidden="true" className="size-4" />
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-xl border bg-background p-6 shadow-sm sm:p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground">
                  Anfrage senden
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Alle Felder mit * sind Pflichtfelder.
                </p>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Anfahrt
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Finden Sie uns in Meidling.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border shadow-sm">
              <iframe
                src={MAP_SRC}
                title={`Karte: ${SITE.name}, ${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}`}
                loading="lazy"
                className="h-[380px] w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
