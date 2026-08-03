import { type ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

type PageHeroProps = {
  overline: string
  title: ReactNode
  description?: ReactNode
  tone?: "light" | "navy" | "crimson"
  children?: ReactNode
}

export function PageHero({
  overline,
  title,
  description,
  tone = "light",
  children,
}: PageHeroProps) {
  const reduceMotion = useReducedMotion()
  const entrance = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }
  const stagger = (delay: number) => ({
    delay,
    duration: 0.55,
    ease: [0.21, 0.47, 0.32, 0.98] as const,
  })

  return (
    <section
      className={cn(
        tone === "crimson" && "bg-primary text-primary-foreground",
        tone === "navy" && "bg-secondary-950 text-white",
        tone === "light" && "bg-background text-foreground"
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <motion.p
          {...entrance}
          transition={stagger(0)}
          className={cn(
            "text-xs font-semibold tracking-widest uppercase",
            tone === "navy" && "text-tertiary-400",
            tone === "crimson" && "text-primary-100",
            tone === "light" && "text-primary"
          )}
        >
          {overline}
        </motion.p>
        <motion.h1
          {...entrance}
          transition={stagger(0.08)}
          className="mt-3 max-w-3xl text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl"
        >
          {title}
        </motion.h1>
        {description ? (
          <motion.p
            {...entrance}
            transition={stagger(0.16)}
            className={cn(
              "mt-5 max-w-2xl text-lg leading-relaxed",
              tone === "light" ? "text-muted-foreground" : "opacity-90"
            )}
          >
            {description}
          </motion.p>
        ) : null}
        {children ? (
          <motion.div
            {...entrance}
            transition={stagger(0.24)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {children}
          </motion.div>
        ) : null}
      </div>
    </section>
  )
}
