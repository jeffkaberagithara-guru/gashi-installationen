import { useState } from "react"
import { Wrench } from "lucide-react"

import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  const [logoFailed, setLogoFailed] = useState(false)

  if (logoFailed) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm",
          className
        )}
      >
        <Wrench className="size-6" />
      </span>
    )
  }

  return (
    <img
      src="/logo.png"
      alt={`${SITE.name} Logo`}
      width={480}
      height={131}
      className={cn("h-12 w-auto shrink-0 object-contain", className)}
      onError={() => setLogoFailed(true)}
    />
  )
}
