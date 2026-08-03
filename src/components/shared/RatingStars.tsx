import { Star } from "lucide-react"

import { cn } from "@/lib/utils"

type RatingStarsProps = {
  rating: number
  className?: string
  starClassName?: string
}

export function RatingStars({
  rating,
  className,
  starClassName,
}: RatingStarsProps) {
  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      role="img"
      aria-label={`${rating} von 5 Sternen`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={cn(
            "size-4",
            index < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-neutral-200 text-neutral-200",
            starClassName
          )}
        />
      ))}
    </div>
  )
}
