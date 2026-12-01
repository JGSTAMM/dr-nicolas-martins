import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { SITE_METADATA, SITE_URL } from '@/lib/site-data'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#0A0A0C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  applicationName: SITE_METADATA.clinicName,
  authors: [{ name: SITE_METADATA.name, url: SITE_URL }],
  generator: 'Next.js',
  keywords: [
    'Dentista Torres RS',
    'Dr Nicolas Martins',
    'Facetas em resina Torres RS',
    'Lentes de contato dental Torres',
    'Clareamento dental Torres RS',
    'Clínica odontológica Centro Torres RS',
    'Dentista Litoral Norte RS e SC',
    'Rua José Luís de Freitas Torres',
  ],
  creator: 'Pixirica Tecnologias',
  publisher: 'Pixirica Tecnologias',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
    languages: {
      'pt-BR': '/',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: SITE_METADATA.clinicName,
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [
      {
        url: '/images/og-cover.jpg',
        width: 1200,
        height: 630,
        alt: 'Dr. Nicolas Martins - Cirurgião-Dentista em Torres RS e Litoral SC',
        type: 'image/jpeg',
      },
      {
        url: '/images/og-square.jpg',
        width: 600,
        height: 600,
        alt: 'Dr. Nicolas Martins - Estética Dental e Reabilitação Oral',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: ['/images/og-cover.jpg'],
    creator: '@dr.nicolasmartins',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  other: {
    'geo.region': SITE_METADATA.geo.region,
    'geo.placename': SITE_METADATA.geo.placename,
    'geo.position': `${SITE_METADATA.geo.latitude};${SITE_METADATA.geo.longitude}`,
    ICBM: `${SITE_METADATA.geo.latitude}, ${SITE_METADATA.geo.longitude}`,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-obsidian-900 text-marfim-50 selection:bg-ouro selection:text-obsidian-950">
        {children}
      </body>
    </html>
  )
}
