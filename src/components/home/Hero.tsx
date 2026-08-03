import { Link } from "react-router"
import { motion, useReducedMotion } from "motion/react"
import { ChevronDown, Phone, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { RatingStars } from "@/components/shared/RatingStars"
import { SITE } from "@/lib/site"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80"

function Hero() {
  const reduceMotion = useReducedMotion()
  const entrance = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }
  const stagger = (delay: number) => ({ delay, duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] as const })

  return (
    <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:pt-20 lg:pb-24 lg:px-8">
      <div className="flex flex-col items-start gap-6">
        <motion.div {...entrance} transition={stagger(0)}>
          <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold tracking-wide text-neutral-700 uppercase shadow-sm">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {SITE.badge}
          </span>
        </motion.div>

        <motion.h1
          {...entrance}
          transition={stagger(0.08)}
          className="text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]"
        >
          Gas, Wasser &amp; Heizung –{" "}
          <span className="text-primary">handwerklich sauber installiert.</span>
        </motion.h1>

        <motion.p
          {...entrance}
          transition={stagger(0.16)}
          className="max-w-xl text-lg leading-relaxed text-muted-foreground"
        >
          Meisterbetrieb in Meidling (1120 Wien) für Sanitär, Heizung und Gas.
          Vom Notdienst bis zur Bad-Sanierung –{" "}
          <span className="font-semibold text-foreground">
            alles aus einer Hand
          </span>
          , beim ersten Mal richtig gemacht.
        </motion.p>

        <motion.div
          {...entrance}
          transition={stagger(0.24)}
          className="flex flex-wrap items-center gap-3"
        >
          <Button asChild size="xl">
            <a href={SITE.phoneHref}>
              <Phone aria-hidden="true" />
              Notdienst anrufen
            </a>
          </Button>
          <Button asChild size="xl" variant="outline">
            <Link to="/leistungen">
              Leistungen ansehen
              <ChevronDown aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>

        <motion.div
          {...entrance}
          transition={stagger(0.32)}
          className="mt-2 flex items-center gap-3 text-sm text-muted-foreground"
        >
          <RatingStars rating={5} />
          <span>
            <strong className="font-semibold text-foreground">100 %</strong>{" "}
            Weiterempfehlung
          </span>
          <span aria-hidden="true" className="text-neutral-300">
            ·
          </span>
          <span>
            {SITE.rating.count} Bewertungen
          </span>
        </motion.div>
      </div>

      <motion.div
        {...entrance}
        transition={stagger(0.2)}
        className="relative"
      >
        <div className="overflow-hidden rounded-2xl border bg-card shadow-md">
          <img
            src={HERO_IMAGE}
            alt="Monteur der Gashi Installations GmbH prüft die Heizungsanlage"
            width={1400}
            height={1050}
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:bottom-6 sm:left-6">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-white">
            <Star aria-hidden="true" className="size-5 fill-current" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-foreground">
              100 % Weiterempfehlung
            </p>
            <p className="text-xs text-muted-foreground">
              {SITE.rating.count} Bewertungen · {SITE.rating.average},0 Sterne
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
