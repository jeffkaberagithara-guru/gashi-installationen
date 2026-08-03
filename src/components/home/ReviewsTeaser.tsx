import { Link } from "react-router"
import { ArrowRight, Quote } from "lucide-react"

import { Reveal } from "@/components/shared/Reveal"
import { RatingStars } from "@/components/shared/RatingStars"
import { REVIEWS } from "@/data/reviews"

function ReviewsTeaser() {
  return (
    <section className="bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Kundenstimmen
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Was unsere Kundinnen und Kunden sagen.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {`100 % Weiterempfehlung bei ${REVIEWS.length} Bewertungen – für uns
              das wichtigste Signal, dass wir richtig arbeiten.`}
            </p>
          </div>
          <Link
            to="/ueber-uns"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-700"
          >
            Alle Bewertungen ansehen
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.author} delay={index * 0.08}>
              <figure className="relative flex h-full flex-col gap-4 rounded-xl border bg-card p-6 shadow-sm">
                <Quote
                  aria-hidden="true"
                  className="absolute top-6 right-6 size-7 text-primary-100"
                />
                <RatingStars rating={review.rating} />
                <blockquote className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  „{review.quote}“
                </blockquote>
                <figcaption className="border-t pt-4">
                  <p className="font-semibold text-foreground">
                    {review.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {review.date}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReviewsTeaser
