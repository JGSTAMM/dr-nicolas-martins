import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import {
  SITE_METADATA,
  LINKS_PAGE_METADATA,
  ARTICLES,
  FAQS,
  COMPARATIVE_TABLE,
  CHECKLIST_CUIDADOS_SORRISO,
  BEFORE_AFTER_CASES,
} from '../lib/site-data'
import { generateHomeJsonLd } from '../lib/json-ld'

describe('Padrão 100/100 de SEO Técnico, Geo-SEO, GEO e Social Preview — Dr. Nicolas Martins', () => {
  it('1. Deve ter <title> estritamente entre 50 e 60 caracteres na Home, /links e nos artigos', () => {
    expect(SITE_METADATA.title.length).toBeGreaterThanOrEqual(50)
    expect(SITE_METADATA.title.length).toBeLessThanOrEqual(60)

    expect(LINKS_PAGE_METADATA.title.length).toBeGreaterThanOrEqual(50)
    expect(LINKS_PAGE_METADATA.title.length).toBeLessThanOrEqual(60)

    for (const article of ARTICLES) {
      const len = article.title.length
      expect(len, `Artigo "${article.slug}" title tem ${len} chars`).toBeGreaterThanOrEqual(50)
      expect(len, `Artigo "${article.slug}" title tem ${len} chars`).toBeLessThanOrEqual(60)
    }
  })

  it('2. Deve ter <meta name="description"> estritamente entre 120 e 160 caracteres na Home, /links e nos artigos', () => {
    expect(SITE_METADATA.description.length).toBeGreaterThanOrEqual(120)
    expect(SITE_METADATA.description.length).toBeLessThanOrEqual(160)

    expect(LINKS_PAGE_METADATA.description.length).toBeGreaterThanOrEqual(120)
    expect(LINKS_PAGE_METADATA.description.length).toBeLessThanOrEqual(160)

    for (const article of ARTICLES) {
      const len = article.description.length
      expect(len, `Artigo "${article.slug}" description tem ${len} chars`).toBeGreaterThanOrEqual(120)
      expect(len, `Artigo "${article.slug}" description tem ${len} chars`).toBeLessThanOrEqual(160)
    }
  })

  it('3. Deve ter imagens OpenGraph otimizadas em JPEG e fotos reais do Dr. Nicolas', () => {
    const ogCoverPath = path.resolve('public/images/og-cover.jpg')
    const ogSquarePath = path.resolve('public/images/og-square.jpg')

    expect(fs.existsSync(ogCoverPath)).toBe(true)
    expect(fs.existsSync(ogSquarePath)).toBe(true)

    expect(fs.statSync(ogCoverPath).size).toBeLessThan(250 * 1024)
    expect(fs.statSync(ogSquarePath).size).toBeLessThan(150 * 1024)

    const requiredPhotos = [
      'dr-nicolas-avatar.jpg',
      'dr-nicolas-retrato.jpg',
      'dr-nicolas-jaleco.jpg',
      'dr-nicolas-atendimento.jpg',
      'antes-depois-1.jpg',
      'antes-depois-2.jpg',
      'antes-depois-3.jpg',
    ]
    for (const file of requiredPhotos) {
      expect(fs.existsSync(path.resolve('public/images', file))).toBe(true)
    }
    expect(BEFORE_AFTER_CASES.length).toBe(3)
  })

  it('4. Deve possuir favicons completos e manifest.webmanifest', () => {
    expect(fs.existsSync(path.resolve('public/favicon.ico'))).toBe(true)
    expect(fs.existsSync(path.resolve('public/icon.png'))).toBe(true)
    expect(fs.existsSync(path.resolve('public/apple-touch-icon.png'))).toBe(true)
    expect(fs.existsSync(path.resolve('src/app/manifest.ts'))).toBe(true)
  })

  it('5. Deve ter arquivos llms.txt e llms-full.txt atualizados para o Dr. Nicolas Martins sem referências antigas', () => {
    const llmsPath = path.resolve('public/llms.txt')
    const llmsFullPath = path.resolve('public/llms-full.txt')

    expect(fs.existsSync(llmsPath)).toBe(true)
    expect(fs.existsSync(llmsFullPath)).toBe(true)

    const llmsContent = fs.readFileSync(llmsPath, 'utf-8')
    expect(llmsContent).toContain('Dr. Nicolas Martins')
    expect(llmsContent).toContain('Torres')
    expect(llmsContent).toContain('Pixirica Tecnologias')
    expect(llmsContent).not.toContain('Daiane')
  })

  it('6. Deve conter todos os 10 rastreadores de IA explicitamente no robots.ts', () => {
    const robotsPath = path.resolve('src/app/robots.ts')
    expect(fs.existsSync(robotsPath)).toBe(true)
    const robotsContent = fs.readFileSync(robotsPath, 'utf-8')

    const requiredBots = [
      'GPTBot',
      'ChatGPT-User',
      'OAI-SearchBot',
      'ClaudeBot',
      'Claude-Web',
      'anthropic-ai',
      'PerplexityBot',
      'CCBot',
      'Google-Extended',
      'Applebot-Extended',
    ]

    for (const bot of requiredBots) {
      expect(robotsContent).toContain(bot)
    }
  })

  it('7. Schema JSON-LD deve conter todas as entidades (@graph), VideoObject e assinatura da Pixirica Tecnologias', () => {
    const homeJsonLd = generateHomeJsonLd()
    expect(homeJsonLd['@context']).toBe('https://schema.org')
    expect(Array.isArray(homeJsonLd['@graph'])).toBe(true)

    const types = homeJsonLd['@graph'].map((item: { '@type': string }) => item['@type'])
    expect(types).toContain('Dentist')
    expect(types).toContain('Person')
    expect(types).toContain('VideoObject')
    expect(types).toContain('WebSite')
    expect(types).toContain('FAQPage')

    const dentist = homeJsonLd['@graph'].find((item) => item['@type'] === 'Dentist')
    expect(dentist).toBeDefined()
    if (dentist && 'geo' in dentist && dentist.geo && 'address' in dentist && dentist.address) {
      expect(dentist.geo.latitude).toBeCloseTo(-29.3353, 4)
      expect(dentist.geo.longitude).toBeCloseTo(-49.7269, 4)
      expect(dentist.address.addressLocality).toBe('Torres')
      expect(dentist.address.addressRegion).toBe('RS')
    } else {
      throw new Error('Dentist schema missing geo or address')
    }

    const website = homeJsonLd['@graph'].find((item) => item['@type'] === 'WebSite')
    expect(website).toBeDefined()
    if (website && 'creator' in website && website.creator && 'publisher' in website && website.publisher) {
      expect(website.creator.name).toBe('Pixirica Tecnologias')
      expect(website.publisher.name).toBe('Pixirica Tecnologias')
    } else {
      throw new Error('WebSite schema missing creator or publisher')
    }
  })

  it('8. Deve conter tabela semântica, lista semântica, FAQ completo e componente de vídeo do Instagram', () => {
    expect(COMPARATIVE_TABLE.columns.length).toBeGreaterThanOrEqual(4)
    expect(COMPARATIVE_TABLE.rows.length).toBeGreaterThanOrEqual(4)
    expect(CHECKLIST_CUIDADOS_SORRISO.length).toBe(5)
    expect(FAQS.length).toBeGreaterThanOrEqual(5)
    expect(fs.existsSync(path.resolve('src/components/InstagramVideoShowcase.tsx'))).toBe(true)
  })

  it('9. Deve possuir dados de contato, rota /links separada e links reais do Dr. Nicolas Martins', () => {
    expect(fs.existsSync(path.resolve('src/app/links/page.tsx'))).toBe(true)
    expect(SITE_METADATA.phoneRaw).toBe('5554996324245')
    expect(SITE_METADATA.instagram).toBe('https://www.instagram.com/dr.nicolasmartins/')
    expect(SITE_METADATA.instagramVideoUrl).toBe('https://www.instagram.com/reel/DFp-xsKOU2t/')
    expect(SITE_METADATA.address.fullFormatted).toContain('R. José Luís de Freitas')
  })
})
