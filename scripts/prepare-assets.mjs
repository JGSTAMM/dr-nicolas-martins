import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const uploadedDir =
  'C:/Users/Admin/.gemini/antigravity/brain/5713001a-2f1b-456c-abd5-d99a720c1ab1/.user_uploaded'
const publicDir = path.resolve('public')
const imagesDir = path.join(publicDir, 'images')

fs.mkdirSync(imagesDir, { recursive: true })

// Clean legacy Dra. Daiane images so no stale assets remain
for (const existing of fs.readdirSync(imagesDir)) {
  fs.unlinkSync(path.join(imagesDir, existing))
}

const imageMap = [
  { file: 'media_1796138870445_9ac3d4ec.jpg', dest: 'dr-nicolas-retrato.jpg' },
  { file: 'media_1796138805386_e96205b8.jpg', dest: 'dr-nicolas-jaleco.jpg' },
  { file: 'media_1796138922739_b54c8e94.jpg', dest: 'dr-nicolas-atendimento.jpg' },
  { file: 'media_1796138895629_b71a662c.jpg', dest: 'antes-depois-1.jpg' },
  { file: 'media_1796138902663_ffc7b8d0.jpg', dest: 'antes-depois-2.jpg' },
  { file: 'media_1796138911776_c6257e54.jpg', dest: 'antes-depois-3.jpg' },
  { file: 'media_1796138830009_6ce0974a.jpg', dest: 'instagram-feed.jpg' },
]

for (const item of imageMap) {
  const src = path.join(uploadedDir, item.file)
  const dest = path.join(imagesDir, item.dest)
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest)
    console.log(`Copied ${item.file} -> ${item.dest}`)
  } else {
    console.warn(`Source not found: ${src}`)
  }
}

// Create dedicated square Avatar portrait (400x400) from Dr. Nicolas's portrait (340x510)
const retratoPath = path.join(imagesDir, 'dr-nicolas-retrato.jpg')
if (fs.existsSync(retratoPath)) {
  await sharp(retratoPath)
    .extract({ left: 10, top: 15, width: 320, height: 320 })
    .resize(400, 400)
    .jpeg({ quality: 92 })
    .toFile(path.join(imagesDir, 'dr-nicolas-avatar.jpg'))
  console.log('Created dr-nicolas-avatar.jpg')
}

// Generate OpenGraph Panoramic (1200x630, < 250 KB) — Black & Gold Luxury
const ogSvgOverlay = Buffer.from(`
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050506" />
      <stop offset="55%" stop-color="#0E0E12" />
      <stop offset="100%" stop-color="#1A1508" />
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F5E1A4" />
      <stop offset="50%" stop-color="#D4AF37" />
      <stop offset="100%" stop-color="#B58D26" />
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)" />
  <circle cx="960" cy="315" r="280" fill="#D4AF37" opacity="0.08" />
  <rect x="24" y="24" width="1152" height="582" rx="20" fill="none" stroke="url(#gold)" stroke-width="2" opacity="0.55" />

  <g transform="translate(64, 86)">
    <rect x="0" y="0" width="290" height="38" rx="19" fill="#D4AF37" fill-opacity="0.16" stroke="#D4AF37" stroke-width="1.5" />
    <text x="145" y="24" fill="#F5E1A4" font-family="system-ui, sans-serif" font-size="15" font-weight="bold" text-anchor="middle" letter-spacing="1.2">CIRURGIÃO-DENTISTA • RS / SC</text>

    <text x="0" y="96" fill="#FAF8F5" font-family="Georgia, serif" font-size="54" font-weight="bold">Dr. Nicolas Martins</text>
    <text x="0" y="142" fill="#D4AF37" font-family="system-ui, sans-serif" font-size="25" font-weight="600">Estética do Sorriso • Torres / RS &amp; Litoral SC</text>

    <text x="0" y="205" fill="#EFECE6" font-family="system-ui, sans-serif" font-size="20">✦ Facetas em Resina &amp; Lentes de Contato Dental</text>
    <text x="0" y="242" fill="#EFECE6" font-family="system-ui, sans-serif" font-size="20">✦ Clareamento Dental &amp; Reabilitação Estética</text>
    <text x="0" y="279" fill="#EFECE6" font-family="system-ui, sans-serif" font-size="20">✦ Resultados Naturais com Planejamento Digital</text>

    <g transform="translate(0, 332)">
      <rect x="0" y="0" width="460" height="54" rx="12" fill="url(#gold)" />
      <text x="230" y="34" fill="#050506" font-family="system-ui, sans-serif" font-size="19" font-weight="bold" text-anchor="middle">Agendar Avaliação: (54) 99632-4245</text>
    </g>

    <text x="0" y="422" fill="#D6D0C4" font-family="system-ui, sans-serif" font-size="16">R. José Luís de Freitas - Centro • Torres / RS</text>
    <text x="0" y="452" fill="#B58D26" font-family="system-ui, sans-serif" font-size="14">Desenvolvido com excelência por Pixirica Tecnologias</text>
  </g>
</svg>
`)

const doctorPortraitBuffer = await sharp(retratoPath)
  .resize(430, 565, { fit: 'cover', position: 'top' })
  .toBuffer()

const ogCoverDest = path.join(imagesDir, 'og-cover.jpg')
await sharp(ogSvgOverlay)
  .composite([
    {
      input: doctorPortraitBuffer,
      top: 32,
      left: 720,
    },
  ])
  .jpeg({ quality: 86, progressive: true })
  .toFile(ogCoverDest)

const ogCoverStat = fs.statSync(ogCoverDest)
console.log(
  `Generated og-cover.jpg: ${ogCoverStat.size} bytes (< 250 KB target: ${ogCoverStat.size < 250 * 1024 ? 'PASS' : 'FAIL'})`
)

// Generate OpenGraph Square (600x600, < 150 KB)
const ogSquareSvg = Buffer.from(`
<svg width="600" height="600" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgSq" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050506" />
      <stop offset="100%" stop-color="#1A1508" />
    </linearGradient>
    <linearGradient id="goldSq" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F5E1A4" />
      <stop offset="100%" stop-color="#D4AF37" />
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bgSq)" />
  <rect x="16" y="16" width="568" height="568" rx="20" fill="none" stroke="#D4AF37" stroke-width="2" opacity="0.6" />

  <text x="300" y="416" fill="#FAF8F5" font-family="Georgia, serif" font-size="34" font-weight="bold" text-anchor="middle">Dr. Nicolas Martins</text>
  <text x="300" y="452" fill="#D4AF37" font-family="system-ui, sans-serif" font-size="17" font-weight="600" text-anchor="middle">Cirurgião-Dentista • Torres / RS &amp; SC</text>
  <text x="300" y="486" fill="#EFECE6" font-family="system-ui, sans-serif" font-size="15" text-anchor="middle">Facetas, Lentes Dentais &amp; Clareamento</text>

  <rect x="120" y="514" width="360" height="44" rx="22" fill="url(#goldSq)" />
  <text x="300" y="542" fill="#050506" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" text-anchor="middle">WhatsApp: (54) 99632-4245</text>
</svg>
`)

const portraitSquare = await sharp(path.join(imagesDir, 'dr-nicolas-avatar.jpg'))
  .resize(290, 290)
  .toBuffer()

const ogSquareDest = path.join(imagesDir, 'og-square.jpg')
await sharp(ogSquareSvg)
  .composite([
    {
      input: portraitSquare,
      top: 62,
      left: 155,
    },
  ])
  .jpeg({ quality: 84, progressive: true })
  .toFile(ogSquareDest)

const ogSquareStat = fs.statSync(ogSquareDest)
console.log(
  `Generated og-square.jpg: ${ogSquareStat.size} bytes (< 150 KB target: ${ogSquareStat.size < 150 * 1024 ? 'PASS' : 'FAIL'})`
)

// Generate Black & Gold Favicons and App Icons
const toothIconSvg = Buffer.from(`
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="toothGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F5E1A4" />
      <stop offset="50%" stop-color="#D4AF37" />
      <stop offset="100%" stop-color="#9A7214" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="110" fill="#09090B" />
  <rect x="18" y="18" width="476" height="476" rx="96" fill="none" stroke="#D4AF37" stroke-width="8" opacity="0.45" />
  <path d="M176 100 C 130 100, 96 140, 96 190 C 96 250, 130 330, 180 430 C 200 470, 225 430, 235 370 C 245 310, 267 310, 277 370 C 287 430, 312 470, 332 430 C 382 330, 416 250, 416 190 C 416 140, 382 100, 336 100 C 300 100, 275 125, 256 140 C 237 125, 212 100, 176 100 Z" fill="url(#toothGrad)" />
</svg>
`)

await sharp(toothIconSvg).resize(512, 512).png().toFile(path.join(publicDir, 'icon.png'))
await sharp(toothIconSvg)
  .resize(180, 180)
  .png()
  .toFile(path.join(publicDir, 'apple-touch-icon.png'))
await sharp(toothIconSvg).resize(48, 48).toFile(path.join(publicDir, 'favicon.ico'))

console.log('Generated icon.png, apple-touch-icon.png, and favicon.ico')
