import type { MetadataRoute } from 'next'
import { SITE_METADATA } from '@/lib/site-data'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Dr. Nicolas Martins - Clinic',
    short_name: 'Dr. Nicolas',
    description: SITE_METADATA.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0C',
    theme_color: '#0A0A0C',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
