import sharp from "sharp"
import { fileURLToPath } from "url"
import path from "path"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.join(__dirname, "../../Gashi-installationen/public/logo2.png")
const OUT = path.join(__dirname, "../../Gashi-installationen/public")

const BG = [238, 239, 243]

async function loadRaw(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  return { data, width: info.width, height: info.height }
}

function dist(x) {
  const r = BG[0] - x[0], g = BG[1] - x[1], b = BG[2] - x[2]
  return Math.abs(r) + Math.abs(g) + Math.abs(b)
}

// Crop the logo band (emblem + wordmark + tagline), then flood-fill background to transparency.
const full = await loadRaw(SRC)
const { width: W } = full

// content bounds determined from analysis: x 369-867, y 340-479, +margin
const margin = 6
const cxl = 369 - margin, cxr = 867 + margin, cyt = 340 - margin, cyb = 479 + margin
const cw = cxr - cxl + 1, ch = cyb - cyt + 1

function get(x, y) {
  const i = (y * W + x) * 3
  return [full.data[i], full.data[i + 1], full.data[i + 2]]
}

const isBg = []
for (let y = 0; y < ch; y++) {
  const row = new Uint8Array(cw)
  for (let x = 0; x < cw; x++) {
    const c = get(cxl + x, cyt + y)
    row[x] = dist(c) < 42 ? 1 : 0
  }
  isBg.push(row)
}

// 4-connected flood fill from edges over background cells
const filled = new Uint8Array(cw * ch)
const stack = []
const push = (x, y) => {
  if (x < 0 || y < 0 || x >= cw || y >= ch) return
  const idx = y * cw + x
  if (!isBg[y][x] || filled[idx]) return
  filled[idx] = 1
  stack.push(idx)
}
for (let x = 0; x < cw; x++) { push(x, 0); push(x, ch - 1) }
for (let y = 0; y < ch; y++) { push(0, y); push(cw - 1, y) }
while (stack.length) {
  const idx = stack.pop()
  const x = idx % cw, y = (idx / cw) | 0
  push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1)
}

// Build RGBA: flooded -> alpha from distance (feathered edge), else opaque
const rgba = Buffer.alloc(cw * ch * 4)
for (let y = 0; y < ch; y++) {
  for (let x = 0; x < cw; x++) {
    const i = (y * cw + x) * 4
    const c = get(cxl + x, cyt + y)
    const d = dist(c)
    let a
    if (filled[y * cw + x]) {
      a = Math.max(0, Math.min(255, Math.round((d - 16) * 7)))
    } else {
      a = 255
    }
    rgba[i] = c[0]; rgba[i + 1] = c[1]; rgba[i + 2] = c[2]; rgba[i + 3] = a
  }
}

const cleaned = sharp(rgba, { raw: { width: cw, height: ch, channels: 4 } })
// trim transparent edges
const trimmed = await cleaned.trim().png().toBuffer()
const { info: trimmedInfo } = await sharp(trimmed).toBuffer({ resolveWithObject: true })
console.log("trimmed logo size:", trimmedInfo.width, "x", trimmedInfo.height)

// upscale to ~2x (min width 900)
const scale = Math.max(2, 900 / trimmedInfo.width)
const big = await sharp(trimmed).resize({ width: Math.round(trimmedInfo.width * scale), height: Math.round(trimmedInfo.height * scale) }).png({ compressionLevel: 9, palette: true, quality: 95 }).toBuffer()
await sharp(big).toFile(path.join(OUT, "logo2-nav.png"))
console.log("wrote logo2-nav.png")

// Favicon: keep only emblem content (x < 544 in original coords => crop that band before scaling)
const emW = 544 - cxl
const emRaw = Buffer.alloc(emW * ch * 4)
for (let y = 0; y < ch; y++) {
  rgba.copy(emRaw, y * emW * 4, y * cw * 4, y * cw * 4 + emW * 4)
}
const emT = await sharp(emRaw, { raw: { width: emW, height: ch, channels: 4 } }).trim().png().toBuffer()
const { info: emInfo } = await sharp(emT).toBuffer({ resolveWithObject: true })
console.log("emblem trimmed size:", emInfo.width, "x", emInfo.height)

// Place emblem centered on transparent square canvas (512), ~78% fill
const canvas = 512
const target = Math.round(canvas * 0.82)
const emScale = Math.min(target / emInfo.width, target / emInfo.height)
const emW2 = Math.round(emInfo.width * emScale), emH2 = Math.round(emInfo.height * emScale)
const left = Math.round((canvas - emW2) / 2), top = Math.round((canvas - emH2) / 2)
const base = await sharp({ create: { width: canvas, height: canvas, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).png().toBuffer()
const emResized = await sharp(emT).resize(emW2, emH2).png().toBuffer()
await sharp(base).composite([{ input: emResized, left, top }]).png({ compressionLevel: 9, palette: true, quality: 95 }).toFile(path.join(OUT, "logo2-icon.png"))
console.log("wrote logo2-icon.png (512)")

await sharp(path.join(OUT, "logo2-icon.png")).resize(180, 180).png({ compressionLevel: 9 }).toFile(path.join(OUT, "logo2-icon-180.png"))
console.log("wrote logo2-icon-180.png")
