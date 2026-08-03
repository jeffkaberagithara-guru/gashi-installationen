import Hero from "@/components/home/Hero"
import EmergencyStrip from "@/components/home/EmergencyStrip"
import ServicesPreview from "@/components/home/ServicesPreview"
import Showcase from "@/components/home/Showcase"
import WhyUs from "@/components/home/WhyUs"
import ReviewsTeaser from "@/components/home/ReviewsTeaser"
import { CtaBand } from "@/components/shared/CtaBand"
import {
  organizationSchema,
  plumberSchema,
  usePageSeo,
} from "@/lib/seo"

export function HomePage() {
  usePageSeo({
    path: "/",
    title: "Gashi Installations GmbH – Installateur in 1120 Wien (Meidling)",
    description:
      "Gas-, Wasser- und Heizungsinstallateur in Meidling, 1120 Wien. Meisterbetrieb mit Notdienst, Wartung und Bad-Sanierung. Jetzt anrufen.",
    jsonLd: [plumberSchema(), organizationSchema()],
  })

  return (
    <>
      <Hero />
      <EmergencyStrip />
      <ServicesPreview />
      <Showcase />
      <WhyUs />
      <ReviewsTeaser />
      <CtaBand />
    </>
  )
}
