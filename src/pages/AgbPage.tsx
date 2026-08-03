import { breadcrumbSchema, organizationSchema, usePageSeo } from "@/lib/seo"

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

export function AgbPage() {
  usePageSeo({
    path: "/agb",
    title: "AGB – Gashi Installations GmbH",
    description: "Allgemeine Geschäftsbedingungen der Gashi Installations GmbH, 1120 Wien.",
    jsonLd: [
      breadcrumbSchema([
        { name: "Startseite", path: "/" },
        { name: "AGB", path: "/agb" },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="text-4xl font-bold tracking-tight">
        Allgemeine Geschäftsbedingungen
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">Stand: August 2026</p>

      <div className="mt-8 flex flex-col gap-8">
        <Section title="1. Geltungsbereich">
          <p>
            Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle
            Verträge, Leistungen und Angebote der GASHI INSTALLATIONS GmbH,
            Fockygasse 36/3, 1120 Wien, gegenüber Verbrauchern und
            Unternehmern. Abweichende Bedingungen des Auftraggebers gelten nur,
            wenn wir ihnen ausdrücklich zustimmen.
          </p>
        </Section>

        <Section title="2. Vertragsabschluss & Angebote">
          <p>
            Angebote sind grundsätzlich freibleibend und gelten, soweit nicht
            anders angegeben, 30 Tage. Ein Vertrag kommt erst durch unsere
            schriftliche Auftragsbestätigung oder die mündliche
            Auftragsannahme zustande.
          </p>
        </Section>

        <Section title="3. Preise & Zahlung">
          <p>
            Es gelten die bei Auftragserteilung vereinbarten Preise. Enthält ein
            Angebot keine Pauschalpreise, werden Leistungen nach Aufwand gemäß
            dem jeweils gültigen Preisverzeichnis bzw. den branchenüblichen
            Sätzen verrechnet. Rechnungen sind, sofern nichts anderes
            vereinbart, innerhalb von 14 Tagen ohne Abzug zahlbar.
          </p>
        </Section>

        <Section title="4. Leistungsumfang & Termine">
          <p>
            Leistungsumfang und Ausführungszeiten richten sich nach der
            Auftragsbestätigung. Vereinbarte Termine werden nach Möglichkeit
            eingehalten; Abweichungen durch höhere Gewalt, widrige Witterung
            oder nicht vorhersehbare Umstände berechtigen zu einer angemessenen
            Terminverschiebung.
          </p>
        </Section>

        <Section title="5. Mitwirkung des Auftraggebers">
          <p>
            Der Auftraggeber stellt die erforderliche Zugänglichkeit der
            Arbeitsbereiche sicher und informiert uns über bekannte Gefahren
            (z. B. verdeckte Leitungen). Unterlassene Mitwirkung kann zu
            Verschiebungen und Mehraufwand führen, der gesondert verrechnet
            wird.
          </p>
        </Section>

        <Section title="6. Gewährleistung">
          <p>
            Es gelten die gesetzlichen Gewährleistungsbestimmungen. Für
            Arbeiten gewähren wir, soweit gesetzlich zulässig, eine
            Gewährleistung gemäß den gesetzlichen Fristen. Bei
            Verbrauchergeschäften gelten die gesetzlichen Fristen
            unangetastet.
          </p>
        </Section>

        <Section title="7. Haftung">
          <p>
            Wir haften für Schäden aus der Verletzung des Lebens, des Körpers
            oder der Gesundheit sowie für Schäden, die auf Vorsatz oder grober
            Fahrlässigkeit beruhen, unbeschränkt. Im Übrigen ist unsere
            Haftung, soweit gesetzlich zulässig, auf den vertragstypischen,
            vorhersehbaren Schaden begrenzt.
          </p>
        </Section>

        <Section title="8. Notdienst">
          <p>
            Notdienstleistungen unterliegen, soweit nichts anderes vereinbart
            ist, den gleichen AGB. Für Notdiensteinsätze können erhöhte
            Zuschläge verrechnet werden, die vor Auftragserteilung bekannt
            gegeben werden.
          </p>
        </Section>

        <Section title="9. Schlussbestimmungen">
          <p>
            Es gilt österreichisches Recht. Sollten einzelne Bestimmungen dieser
            AGB unwirksam sein, bleibt die Wirksamkeit der übrigen
            Bestimmungen unberührt (Salvatorische Klausel). Gerichtsstand ist,
            soweit zulässig, das sachlich zuständige Gericht in Wien.
          </p>
        </Section>

        <Section title="Hinweis">
          <p>
            Diese AGB dienen als Vorlage und sollten vor Veröffentlichung
            rechtlich geprüft werden.
          </p>
        </Section>
      </div>
    </section>
  )
}
