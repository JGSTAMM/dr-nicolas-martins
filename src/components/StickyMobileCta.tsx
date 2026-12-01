'use client'

import React from 'react'
import { MessageCircle, MapPin } from 'lucide-react'
import { WHATSAPP_LINKS, SITE_METADATA } from '@/lib/site-data'

export default function StickyMobileCta() {
  return (
    <aside
      aria-label="Ações rápidas de contato e localização"
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 p-3 pb-5 bg-obsidian-950/95 backdrop-blur-md border-t border-ouro/30 shadow-[0_-8px_24px_rgba(0,0,0,0.65)]"
    >
      <div className="max-w-md mx-auto flex items-center gap-2">
        <a
          href={SITE_METADATA.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-2xl bg-obsidian-850 text-ouro-light border border-ouro/35 hover:bg-obsidian-800 transition-colors flex items-center justify-center shrink-0"
          title="Ver no Google Maps"
          aria-label="Abrir localização no Google Maps"
        >
          <MapPin className="w-5 h-5 text-ouro" />
        </a>

        <a
          href={WHATSAPP_LINKS.general}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark hover:brightness-110 text-obsidian-950 font-bold text-sm flex items-center justify-center gap-2 shadow-gold-glow active:scale-95 transition-all duration-150"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Agendar no WhatsApp</span>
          <span className="w-2 h-2 rounded-full bg-obsidian-950 animate-ping" />
        </a>
      </div>
    </aside>
  )
}
