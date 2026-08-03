export const SITE = {
  name: "Gashi Installations GmbH",
  tradeName: "Gashi Installations",
  tagline: "Gas-, Wasser- und Heizungsinstallateur",
  city: "Wien",
  address: {
    street: "Fockygasse 36/3",
    postalCode: "1120",
    city: "Wien",
    district: "Meidling (12. Bezirk)",
  },
  phoneDisplay: "0660 470 52 03",
  phoneHref: "tel:+436604705203",
  email: "office@gashi-installationen.at",
  url: "https://www.gashi-installationen.at",
  managingDirector: "Merita Gashi",
  badge: "MEISTERBETRIEB IN 1120 WIEN",
  rating: {
    average: 5,
    count: 3,
    recommendation: "100 % Weiterempfehlung",
  },
} as const

export const NAV_ITEMS = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Wartung", href: "/wartung" },
  { label: "Gewerbe", href: "/gewerbe" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Kontakt", href: "/kontakt" },
] as const

export const LEGAL_LINKS = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
  { label: "AGB", href: "/agb" },
] as const

export const SERVICE_OPTIONS = [
  "Notdienst",
  "Sanitärinstallation",
  "Gasthermen-Wartung",
  "Heizungsbau",
  "Bad-Sanierung",
  "Rohrreinigung",
  "Gewerbekunden",
  "Sonstiges",
] as const
