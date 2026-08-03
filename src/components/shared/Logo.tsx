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
          "flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm",
          className
        )}
      >
        <Wrench className="size-5" />
      </span>
    )
  }

  return (
    <img
      src="/logo.svg"
      alt={`${SITE.name} Logo`}
      width={36}
      height={36}
      className={cn("size-9 shrink-0 rounded-lg object-contain", className)}
      onError={() => setLogoFailed(true)}
    />
  )
}
