import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router"
import { Menu, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/shared/Logo"
import { NAV_ITEMS, SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-sm font-medium transition-colors",
      isActive
        ? "text-primary"
        : "text-neutral-700 hover:text-primary"
    )

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5"
          aria-label={`${SITE.tradeName} – Startseite`}
        >
          <Logo />
          <span className="text-lg font-bold tracking-tight text-primary">
            Gashi Installations
          </span>
        </Link>

        <nav
          aria-label="Hauptnavigation"
          className="hidden items-center gap-7 lg:flex lg:justify-self-center"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.href} to={item.href} className={navLinkClasses}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:justify-self-end">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={SITE.phoneHref}>
              <Phone aria-hidden="true" />
              Notdienst anrufen
            </a>
          </Button>

          <Button asChild size="icon" variant="outline" className="sm:hidden">
            <a href={SITE.phoneHref} aria-label={`Notdienst anrufen: ${SITE.phoneDisplay}`}>
              <Phone aria-hidden="true" />
            </a>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Menü öffnen"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80vw] max-w-sm">
              <SheetHeader>
                <SheetTitle className="text-left text-primary">
                  Menü
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-1 px-4"
              >
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    className={({ isActive }) =>
                      cn(
                        "rounded-md px-3 py-2.5 text-base font-medium transition-colors",
                        isActive
                          ? "bg-primary-50 text-primary"
                          : "text-neutral-800 hover:bg-accent hover:text-accent-foreground"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 px-4 pb-6">
                <Button asChild size="lg" className="w-full">
                  <a href={SITE.phoneHref}>
                    <Phone aria-hidden="true" />
                    Notdienst anrufen
                  </a>
                </Button>
                <SheetClose asChild>
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <Link to="/kontakt">Angebot anfordern</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

export default Header
