import { breadcrumbSchema, organizationSchema, usePageSeo } from "@/lib/seo"
import { SITE } from "@/lib/site"

const IMPRINT_ENTRIES = [
  { label: "Firmenname", value: "GASHI INSTALLATIONS GmbH" },
  { label: "Anschrift", value: `${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}, Österreich` },
  { label: "Telefon", value: SITE.phoneDisplay },
  { label: "E-Mail", value: SITE.email },
  { label: "Web", value: "www.gashi-installationen.at" },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      <div className="mt-3 flex flex-col gap-3 text-muted-foreground">
        {children}
      </div>
    </section>
  )
}

export function ImpressumPage() {
  usePageSeo({
    path: "/impressum",
    title: "Impressum – Gashi Installations GmbH, 1120 Wien",
    description: "Impressum der Gashi Installations GmbH, Fockygasse 36/3, 1120 Wien.",
    jsonLd: [
      breadcrumbSchema([
        { name: "Startseite", path: "/" },
        { name: "Impressum", path: "/impressum" },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="text-4xl font-bold tracking-tight">Impressum</h1>
      <p className="mt-2 text-sm text-muted-foreground">Stand: August 2026</p>

      <div className="mt-8 flex flex-col gap-8">
        <Section title="Medieninhaber & Betreiber">
          <dl className="grid gap-2 sm:grid-cols-[minmax(9rem,auto)_1fr] sm:gap-x-6">
            {IMPRINT_ENTRIES.map((entry) => (
              <div
                key={entry.label}
                className="contents sm:grid sm:grid-cols-subgrid sm:items-baseline"
              >
                <dt className="text-sm font-semibold text-foreground">
                  {entry.label}:
                </dt>
                <dd>{entry.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Vertretungsbefugte">
          <p>
            <span className="font-semibold text-foreground">
              {SITE.managingDirector}
            </span>
            , Geschäftsführerin (alleinvertretungsbefugt)
          </p>
        </Section>

        <Section title="Unternehmensgegenstand">
          <p>
            Gas-, Wasser- und Heizungsinstallateur; Ausübung eines reglementierten
            Gewerbes gemäß Gewerbeordnung (GewO 1994) in Österreich.
          </p>
        </Section>

        <Section title="Zuständige Behörde & Kammer">
          <p>
            Magistrat der Stadt Wien – Magistratisches Bezirksamt für den
            12. Bezirk; Mitglied der Wirtschaftskammer Wien.
          </p>
        </Section>

        <Section title="UID-Nummer & Firmenbuch">
          <p>
            UID-Nummer: <span className="text-muted-foreground">wird ergänzt</span>
          </p>
          <p>
            Firmenbuchnummer:{" "}
            <span className="text-muted-foreground">wird ergänzt</span> ·
            Handelsgericht Wien
          </p>
        </Section>

        <Section title="Verbraucherstreitbeilegung">
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung
            (OS) bereit, erreichbar unter https://ec.europa.eu/consumers/odr. Wir sind
            nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </Section>

        <Section title="Haftung für Inhalte">
          <p>
            Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die
            Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernehmen wir
            jedoch keine Gewähr.
          </p>
        </Section>
      </div>
    </section>
  )
}
