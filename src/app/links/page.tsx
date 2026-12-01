import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, ArrowLeft } from 'lucide-react'
import { LINKS_PAGE_METADATA, SITE_METADATA, SITE_URL } from '@/lib/site-data'
import DentalScene3D from '@/components/DentalScene3D'
import BioLinkHub from '@/components/BioLinkHub'

export const metadata: Metadata = {
  title: LINKS_PAGE_METADATA.title,
  description: LINKS_PAGE_METADATA.description,
  authors: [{ name: SITE_METADATA.name, url: SITE_URL }],
  creator: 'Pixirica Tecnologias',
  publisher: 'Pixirica Tecnologias',
  alternates: {
    canonical: LINKS_PAGE_METADATA.canonical,
    languages: {
      'pt-BR': LINKS_PAGE_METADATA.canonical,
      'x-default': LINKS_PAGE_METADATA.canonical,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: `${SITE_URL}${LINKS_PAGE_METADATA.canonical}`,
    siteName: SITE_METADATA.clinicName,
    title: LINKS_PAGE_METADATA.title,
    description: LINKS_PAGE_METADATA.description,
    images: [
      {
        url: '/images/og-cover.jpg',
        width: 1200,
        height: 630,
        alt: 'Links Rápidos - Dr. Nicolas Martins - Torres RS e SC',
        type: 'image/jpeg',
      },
      {
        url: '/images/og-square.jpg',
        width: 600,
        height: 600,
        alt: 'Dr. Nicolas Martins - Links e Agendamento',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: LINKS_PAGE_METADATA.title,
    description: LINKS_PAGE_METADATA.description,
    images: ['/images/og-cover.jpg'],
    creator: '@dr.nicolasmartins',
  },
}

export default function LinksPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/links`,
    name: LINKS_PAGE_METADATA.title,
    description: LINKS_PAGE_METADATA.description,
    mainEntity: {
      '@type': 'Dentist',
      name: SITE_METADATA.clinicName,
      telephone: SITE_METADATA.phone,
      hasMap: SITE_METADATA.googleMapsUrl,
      sameAs: [
        SITE_METADATA.instagram,
        SITE_METADATA.threadsUrl,
        SITE_METADATA.googleMapsUrl,
      ],
    },
    creator: {
      '@type': 'Organization',
      name: SITE_METADATA.developer.name,
      url: SITE_METADATA.developer.url,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_METADATA.developer.name,
      url: SITE_METADATA.developer.url,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative min-h-screen flex flex-col justify-between bg-obsidian-900 text-marfim-50 overflow-x-hidden">
        {/* Ambient Gold Dotted Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:26px_26px]"
        />

        {/* Interactive 3D Anatomical Molar Tooth Background */}
        <DentalScene3D variant="links" />

        {/* Subtle Top Bar */}
        <header className="relative z-10 w-full py-3 px-4">
          <div className="max-w-xl mx-auto flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-obsidian-850/90 backdrop-blur-md text-marfim-50 border border-ouro/35 shadow-sm hover:bg-obsidian-800 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-ouro" />
              <span>Site Completo</span>
            </Link>

            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-ouro-light to-ouro text-obsidian-950">
              Bio Oficial
            </span>
          </div>
        </header>

        {/* Main Linktree Content */}
        <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-6 sm:py-10">
          <BioLinkHub />
        </main>

        {/* Compact Footer with Address & Mandatory Pixirica Signature */}
        <footer className="relative z-10 w-full py-6 px-4 border-t border-ouro/25 bg-obsidian-950/85 backdrop-blur-md">
          <div className="max-w-xl mx-auto text-center space-y-2">
            <p className="text-xs text-marfim-200 font-medium flex items-center justify-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-ouro shrink-0" />
              <span>{SITE_METADATA.address.fullFormatted}</span>
            </p>
            <p className="text-[11px] text-marfim-300">
              © {new Date().getFullYear()} {SITE_METADATA.clinicName}
            </p>
            <p className="text-xs font-medium text-marfim-100">
              Desenvolvido com excelência por{' '}
              <a
                href={SITE_METADATA.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-ouro-light hover:underline"
              >
                {SITE_METADATA.developer.name}
              </a>
            </p>
          </div>
        </footer>
      </div>
    </>
  )
}
