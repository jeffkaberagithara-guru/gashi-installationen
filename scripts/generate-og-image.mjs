import sharp from "sharp"
import { fileURLToPath } from "node:url"
import path from "node:path"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#1B365D"/>
  <rect x="0" y="0" width="1200" height="12" fill="#BE1E2D"/>
  <circle cx="1040" cy="60" r="200" fill="#BE1E2D" opacity="0.22"/>
  <circle cx="180" cy="600" r="170" fill="#5AC8FA" opacity="0.14"/>
  <rect x="80" y="60" width="64" height="64" rx="16" fill="#BE1E2D"/>
  <path d="M112 70l10 10a4 4 0 0 0 5.66 0l8.5-8.5a14 14 0 0 1-19.8 19.8l-16 16a5 5 0 0 1-7.07-7.07l16-16a14 14 0 0 1 12.7-14.2z" fill="#FFFFFF"/>
  <text x="166" y="104" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="800" fill="#FFFFFF">Gashi Installations</text>
  <text x="80" y="270" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="800" fill="#FFFFFF">Meisterbetrieb in 1120 Wien</text>
  <text x="80" y="340" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="600" fill="#8FB4E0">Gas · Wasser · Heizung · Notdienst</text>
  <text x="80" y="520" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#C7D5EA">Fockygasse 36/3, 1120 Wien · 0660 470 52 03</text>
  <text x="80" y="566" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#C7D5EA">www.gashi-installationen.at</text>
</svg>
`

await sharp(Buffer.from(svg), { density: 200 })
  .png()
  .toFile(path.join(root, "public", "og-image.png"))

console.log("og-image.png generated")
