export type Review = {
  author: string
  date: string
  rating: number
  quote: string
}

export const REVIEWS: Review[] = [
  {
    author: "Com.Rat Herbert",
    date: "27.10.2022",
    rating: 5,
    quote:
      "Vormittags wegen eines kaputten Wasserhahns angefragt – nachmittags um 17 Uhr war der neue Wasserhahn bereits preiswert und professionell montiert! Dieses Unternehmen kann man wegen Freundlichkeit, Kompetenz, Preis-Leistung und Fachkenntnis guten Gewissens jedem weiterempfehlen.",
  },
  {
    author: "DM Berisha",
    date: "12.05.2020",
    rating: 5,
    quote:
      "Vielen Dank für die Professionalität, mit der Sie Ihre Kunden in den Mittelpunkt stellen. Bei der Wartung unserer Gasheizung hat alles perfekt funktioniert – von der Terminvereinbarung bis zur Ausführung. Nur lobenswert: die freundliche Beratung und das ausgezeichnete Team.",
  },
  {
    author: "Savu1",
    date: "12.05.2020",
    rating: 5,
    quote:
      "Vielen Dank für die schnelle Hilfe und die gezielte Fehlersuche und Lösung. Selten haben wir einen so ausgezeichneten Service erlebt! Für Installationen und Wartung werden wir Gashi auch in Zukunft beauftragen und Referenzen gerne weitergeben.",
  },
]
