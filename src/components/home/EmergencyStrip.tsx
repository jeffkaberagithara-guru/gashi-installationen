import { Link } from "react-router"
import { ArrowRight, Phone, Siren } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SITE } from "@/lib/site"

function EmergencyStrip() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-start gap-4 md:items-center">
          <span className="hidden size-12 shrink-0 items-center justify-center rounded-xl bg-white/15 sm:flex">
            <Siren aria-hidden="true" className="size-6" />
          </span>
          <div>
            <p className="text-lg font-bold">
              Notfall? Rufen Sie sofort an.
            </p>
            <p className="text-sm text-primary-100">
              Wir priorisieren Notfälle vor geplanten Arbeiten – gleichtags in
              Meidling.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            asChild
            size="lg"
            className="bg-white text-primary hover:bg-primary-50"
          >
            <a href={SITE.phoneHref}>
              <Phone aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="ghost"
            className="text-primary-foreground hover:bg-white/15 hover:text-white"
          >
            <Link to="/notdienst">
              Notdienst-Infos
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default EmergencyStrip
