import { breadcrumbSchema, organizationSchema, usePageSeo } from "@/lib/seo"
import { SITE } from "@/lib/site"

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

export function DatenschutzPage() {
  usePageSeo({
    path: "/datenschutz",
    title: "Datenschutzerklärung – Gashi Installations GmbH",
    description:
      "Datenschutzerklärung der Gashi Installations GmbH gemäß DSGVO und österreichischem Datenschutzgesetz.",
    jsonLd: [
      breadcrumbSchema([
        { name: "Startseite", path: "/" },
        { name: "Datenschutz", path: "/datenschutz" },
      ]),
      organizationSchema(),
    ],
  })

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="text-4xl font-bold tracking-tight">Datenschutzerklärung</h1>
      <p className="mt-2 text-sm text-muted-foreground">Stand: August 2026</p>

      <div className="mt-8 flex flex-col gap-8">
        <Section title="1. Verantwortlicher">
          <p>
            Verantwortlicher für die Verarbeitung personenbezogener Daten auf
            dieser Website ist:
          </p>
          <p className="font-semibold text-foreground">
            GASHI INSTALLATIONS GmbH
            <br />
            {SITE.address.street}, {SITE.address.postalCode} {SITE.address.city}
            <br />
            Telefon: {SITE.phoneDisplay}
            <br />
            E-Mail: {SITE.email}
          </p>
        </Section>

        <Section title="2. Überblick über die Datenverarbeitung">
          <p>
            Diese Website verwendet keine Cookies, keine Analyse-Tools und kein
            Tracking. Personenbezogene Daten werden nur in dem Umfang
            verarbeitet, der für den Betrieb und die angebotenen Funktionen
            erforderlich ist.
          </p>
        </Section>

        <Section title="3. Kontaktformular">
          <p>
            Das Kontaktformular öffnet Ihr E-Mail-Programm mit einer bereits
            ausgefüllten Nachricht. Die von Ihnen eingegebenen Daten (Name,
            E-Mail-Adresse, optional Telefonnummer sowie Ihre Nachricht) werden
            über Ihr eigenes E-Mail-Programm an {SITE.email} übermittelt und
            dort ausschließlich zur Bearbeitung Ihrer Anfrage verarbeitet.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche
            Maßnahmen bzw. Vertragserfüllung).
          </p>
        </Section>

        <Section title="4. Hosting & Server-Log-Dateien">
          <p>
            Beim Aufruf dieser Website werden durch den Hosting-Anbieter
            technisch notwendige Daten verarbeitet (z. B. IP-Adresse, Datum und
            Uhrzeit, aufgerufene Seite, Browsertyp). Diese Daten werden
            automatisch gelöscht, sobald sie für die Auslieferung der Website
            nicht mehr erforderlich sind. Rechtsgrundlage ist Art. 6 Abs. 1
            lit. f DSGVO (berechtigtes Interesse an einem sicheren und
            funktionsfähigen Webangebot).
          </p>
        </Section>

        <Section title="5. Schriftarten (Google Fonts)">
          <p>
            Diese Website nutzt zur einheitlichen Darstellung Schriftarten von
            Google Fonts. Beim Aufruf einer Seite lädt Ihr Browser die
            benötigten Schriftarten von Servern von Google Ireland Limited,
            wodurch Ihre IP-Adresse an Google übertragen wird. Rechtsgrundlage
            ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer
            ansprechenden und konsistenten Darstellung). Weitere Informationen
            finden Sie in der Datenschutzerklärung von Google.
          </p>
        </Section>

        <Section title="6. Karteneinbindung (OpenStreetMap)">
          <p>
            Für die Darstellung des Anfahrtswegs binden wir eine Karte der
            OpenStreetMap Foundation (OSMF) ein. Beim Laden der Karte wird Ihre
            IP-Adresse an die Server der OpenStreetMap Foundation übertragen.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
            Interesse an einer verständlichen Darstellung unseres Standorts).
            Weitere Informationen finden Sie in den Datenschutzhinweisen der
            OSMF.
          </p>
        </Section>

        <Section title="7. Speicherdauer">
          <p>
            Personenbezogene Daten werden nur so lange gespeichert, wie dies für
            die genannten Zwecke erforderlich ist oder gesetzliche
            Aufbewahrungsfristen (insbesondere unternehmens- und
            abgabenrechtliche Vorschriften) dies verlangen.
          </p>
        </Section>

        <Section title="8. Ihre Rechte">
          <p>
            Ihnen stehen folgende Rechte zu: Auskunft über die verarbeiteten
            Daten, Berichtigung unrichtiger Daten, Löschung, Einschränkung der
            Verarbeitung, Datenübertragbarkeit sowie Widerspruch gegen die
            Verarbeitung. Wenden Sie sich dazu bitte an {SITE.email}.
          </p>
        </Section>

        <Section title="9. Beschwerderecht">
          <p>
            Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen
            die Datenschutz-Grundverordnung verstößt, können Sie sich bei der
            Aufsichtsbehörde beschweren: Österreichische Datenschutzbehörde,
            Barichgasse 40–42, 1030 Wien, Österreich.
          </p>
        </Section>

        <Section title="10. Hinweis">
          <p>
            Diese Datenschutzerklärung dient als Information vor Veröffentlichung.
            Eine abschließende rechtliche Prüfung durch eine Rechtsanwältin oder
            einen Rechtsanwalt wird empfohlen.
          </p>
        </Section>
      </div>
    </section>
  )
}
