import { Link } from "react-router"
import { ArrowRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Reveal } from "@/components/shared/Reveal"
import { SERVICES, type Service } from "@/data/services"
import { cn } from "@/lib/utils"

const ACCENT_STYLES: Record<
  Service["accent"],
  { border: string; icon: string }
> = {
  primary: {
    border: "border-t-primary",
    icon: "bg-primary-50 text-primary",
  },
  secondary: {
    border: "border-t-secondary-600",
    icon: "bg-secondary-50 text-secondary-600",
  },
  tertiary: {
    border: "border-t-tertiary-400",
    icon: "bg-tertiary-50 text-tertiary-600",
  },
}

function ServicesPreview() {
  return (
    <section className="bg-card">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Unsere Leistungen
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Das machen wir – und das richtig.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Vom tropfenden Wasserhahn bis zur kompletten Bad-Sanierung: die
              Arbeiten, die ein Zuhause am Laufen halten – mit handwerklicher
              Sorgfalt ausgeführt.
            </p>
          </div>
          <Link
            to="/leistungen"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-700"
          >
            Alle Leistungen ansehen
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            const styles = ACCENT_STYLES[service.accent]
            return (
              <Reveal key={service.title} delay={index * 0.08}>
                <Link
                  to="/leistungen"
                  className={cn(
                    "group flex h-full flex-col gap-4 rounded-xl border border-t-4 bg-card p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md",
                    styles.border
                  )}
                >
                  <span className={cn("flex flex-wrap items-center gap-2")}>
                    <span
                      className={cn(
                        "flex size-11 items-center justify-center rounded-lg",
                        styles.icon
                      )}
                    >
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <Badge variant="secondary">{service.tag}</Badge>
                  </span>
                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="text-lg leading-snug font-bold text-foreground group-hover:text-primary">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesPreview
