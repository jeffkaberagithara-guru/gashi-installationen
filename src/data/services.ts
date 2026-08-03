import type { LucideIcon } from "lucide-react"
import { Bath, Flame, Thermometer, Waves } from "lucide-react"

export type Service = {
  title: string
  description: string
  tag: string
  icon: LucideIcon
  accent: "primary" | "secondary" | "tertiary"
}

export const SERVICES: Service[] = [
  {
    title: "Gasthermen-Wartung",
    description:
      "Regelmäßige Wartung Ihrer Gastherme – für Sicherheit, Effizienz und volle Garantie.",
    tag: "Wartung",
    icon: Flame,
    accent: "primary",
  },
  {
    title: "Rohrreinigung",
    description:
      "Verstopfte Abflüsse und Rohre schnell und schonend beseitigt – bevor daraus ein Notfall wird.",
    tag: "Sanitär",
    icon: Waves,
    accent: "secondary",
  },
  {
    title: "Heizungsbau",
    description:
      "Planung und Installation von Heizungsanlagen – vom Heizkörper bis zur kompletten Modernisierung.",
    tag: "Heizung",
    icon: Thermometer,
    accent: "tertiary",
  },
  {
    title: "Bad-Sanierung",
    description:
      "Komplette Bad- und Sanitärsanierung mit sauberer Planung, Ausführung und zertifizierter Übergabe.",
    tag: "Sanitär",
    icon: Bath,
    accent: "secondary",
  },
]
