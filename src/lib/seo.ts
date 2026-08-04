import { useEffect } from "react"

import { SITE } from "@/lib/site"

export const SITE_IMAGE = `${SITE.url}/og-image.png`

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  const selector =
    attr === "name" ? `meta[name="${key}"]` : `meta[property="${key}"]`
  let element = document.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement("meta")
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }
  element.setAttribute("content", content)
}

function upsertLink(rel: string, href: string) {
  let element = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement("link")
    element.setAttribute("rel", rel)
    document.head.appendChild(element)
  }
  element.setAttribute("href", href)
}

export type PageSeo = {
  path: string
  title: string
  description: string
  image?: string
  jsonLd?: Record<string, unknown>[]
}

export function usePageSeo({
  path,
  title,
  description,
  image = SITE_IMAGE,
  jsonLd = [],
}: PageSeo) {
  useEffect(() => {
    const url = `${SITE.url}${path === "/" ? "" : path}`

    document.title = title
    upsertMeta("name", "description", description)
    upsertLink("canonical", url)

    upsertMeta("property", "og:title", title)
    upsertMeta("property", "og:description", description)
    upsertMeta("property", "og:url", url)
    upsertMeta("property", "og:type", "website")
    upsertMeta("property", "og:site_name", SITE.tradeName)
    upsertMeta("property", "og:locale", "de_AT")
    upsertMeta("property", "og:image", image)
    upsertMeta("property", "og:image:alt", title)

    upsertMeta("name", "twitter:card", "summary_large_image")
    upsertMeta("name", "twitter:title", title)
    upsertMeta("name", "twitter:description", description)
    upsertMeta("name", "twitter:image", image)

    document
      .querySelectorAll('script[data-seo-jsonld]')
      .forEach((element) => element.remove())
    jsonLd.forEach((payload) => {
      const script = document.createElement("script")
      script.type = "application/ld+json"
      script.dataset.seoJsonld = "true"
      script.textContent = JSON.stringify(payload)
      document.head.appendChild(script)
    })
  }, [path, title, description, image, jsonLd])
}

export function organizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phoneDisplay,
    logo: `${SITE.url}/logo2-nav.png`,
    founder: { "@type": "Person", name: SITE.managingDirector },
  }
}

export function plumberSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phoneDisplay,
    email: SITE.email,
    image: SITE_IMAGE,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressCountry: "AT",
    },
    geo: { "@type": "GeoCoordinates", latitude: 48.1839, longitude: 16.3278 },
    areaServed: {
      "@type": "City",
      name: "Wien",
      containsPlace: { "@type": "AdministrativeArea", name: "Meidling" },
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(SITE.rating.average),
      reviewCount: String(SITE.rating.count),
      bestRating: "5",
    },
  }
}

export function breadcrumbSchema(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path === "/" ? "" : item.path}`,
    })),
  }
}
