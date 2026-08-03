import { Link } from "react-router"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/shared/Reveal"

const SHOWCASE_IMAGE =
  "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80"

const SHOWCASE_POINTS = [
  "Von der Planung bis zur zertifizierten Übergabe – nichts bleibt halbfertig",
  "Koordinierte Sanitär-, Gas- und Heizungsarbeiten rund um Ihren Umbau-Zeitplan",
  "Feste Termine, saubere Baustelle, transparente Dokumentation",
]

function Showcase() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border bg-card shadow-md">
            <img
              src={SHOWCASE_IMAGE}
              alt="Modern saniertes Badezimmer mit freistehender Badewanne"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-secondary-950/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <Sparkles aria-hidden="true" className="size-3.5 text-tertiary-400" />
              Bad-Sanierung
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col items-start gap-5">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Sanierung &amp; Neubau
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Moderne Bäder und komplette Installationen – sauber umgesetzt.
            </h2>
            <p className="text-lg text-muted-foreground">
              Ob zweites Bad, geplante Renovierung oder neue Heizung: Wir
              begleiten Ihre Installation von Anfang an und liefern ein
              dokumentiertes, zertifiziertes Ergebnis ab.
            </p>
            <ul className="flex flex-col gap-3">
              {SHOWCASE_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-secondary-600"
                  />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" variant="secondary" className="mt-2">
              <Link to="/leistungen">
                Mehr über unsere Leistungen
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Showcase
