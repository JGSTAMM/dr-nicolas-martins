'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import confetti from 'canvas-confetti'
import {
  MessageCircle,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Calendar,
  Clock,
  ArrowRight,
  Globe,
  Film,
} from 'lucide-react'
import { InstagramIcon } from '@/components/Icons'
import { SITE_METADATA, WHATSAPP_LINKS, QUICK_LINKS } from '@/lib/site-data'
import TiltCard3D from './TiltCard3D'

export default function BioLinkHub() {
  const [reminderConfirmed, setReminderConfirmed] = useState(false)

  const handleReminderClick = () => {
    setReminderConfirmed(true)
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#F5E1A4', '#B58D26', '#FAF8F5'],
    })

    setTimeout(() => {
      window.open(WHATSAPP_LINKS.routine, '_blank', 'noopener,noreferrer')
    }, 600)
  }

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageCircle':
        return <MessageCircle className="w-6 h-6 text-obsidian-950" />
      case 'AlertCircle':
        return <AlertCircle className="w-6 h-6 text-ouro-light" />
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-ouro" />
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-ouro-light" />
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-ouro" />
      case 'Instagram':
        return <InstagramIcon className="w-6 h-6 text-ouro-light" />
      default:
        return <ArrowRight className="w-6 h-6 text-ouro" />
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      {/* Profile Header */}
      <div className="relative flex flex-col items-center text-center mb-6">
        {/* Avatar with Black & Gold metallic ring */}
        <div className="relative group">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark opacity-85 blur-[3px] group-hover:opacity-100 transition duration-300" />
          <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-ouro-light shadow-gold-glow bg-obsidian-950">
            <Image
              src="/images/dr-nicolas-avatar.jpg"
              alt="Dr. Nicolas Martins - Cirurgião-Dentista em Torres RS e Santa Catarina"
              width={160}
              height={160}
              priority
              className="w-full h-full object-cover object-center"
            />
          </div>
          <span
            className="absolute bottom-1 right-2 w-5 h-5 bg-emerald-500 border-2 border-obsidian-950 rounded-full flex items-center justify-center shadow-md"
            title="Atendimento Disponível"
          >
            <span className="w-2 h-2 bg-white rounded-full animate-ping" />
          </span>
        </div>

        {/* Doctor Name & Badges */}
        <div className="mt-4 flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-marfim-50 tracking-tight">
              {SITE_METADATA.name}
            </h1>
            <CheckCircle2 className="w-5 h-5 text-ouro inline" />
          </div>

          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2">
            <span className="px-3 py-0.5 rounded-full text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-ouro-light to-ouro text-obsidian-950 shadow-sm">
              {SITE_METADATA.specialtyLabel}
            </span>
            <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-obsidian-800 text-ouro-light border border-ouro/30">
              Estética &amp; Reabilitação
            </span>
          </div>

          <p className="mt-2.5 text-sm text-marfim-200 max-w-md font-medium leading-relaxed">
            Transformando sorrisos com naturalidade, precisão e estética de alto padrão.
          </p>

          {/* Location Badges */}
          <div className="mt-2.5 flex items-center gap-3 text-xs font-medium text-marfim-200">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-ouro" /> Torres / RS
            </span>
            <span className="text-obsidian-600">•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-ouro-light" /> Litoral SC
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Assessment Card */}
      <div className="w-full mb-6">
        <TiltCard3D maxTilt={6} scale={1.01} className="w-full rounded-2xl">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-obsidian-850 via-obsidian-900 to-obsidian-800 p-5 border border-ouro/35 shadow-gold-ring">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-ouro/15 flex items-center justify-center shrink-0 border border-ouro/35">
                <Calendar className="w-5 h-5 text-ouro-light" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-ouro-light">
                    Avaliação Estética
                  </span>
                  <span className="text-[11px] text-marfim-300 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-ouro" /> Torres / RS
                  </span>
                </div>
                <p className="mt-1 text-sm md:text-base font-semibold text-marfim-50 leading-snug">
                  Pronto para planejar a melhor versão do seu sorriso?
                </p>
                <p className="text-xs text-marfim-200 mt-0.5">
                  Agende sua consulta para facetas em resina, clareamento ou revisão clínica.
                </p>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={handleReminderClick}
                    className="w-full py-2.5 px-4 rounded-xl font-bold text-xs md:text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-gold-glow bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark hover:brightness-110 active:scale-95 text-obsidian-950"
                  >
                    {reminderConfirmed ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-obsidian-950" />
                        Abrindo WhatsApp para Agendar...
                      </>
                    ) : (
                      <>
                        <span>Agendar Avaliação Agora</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </TiltCard3D>
      </div>

      {/* Main Linktree Action Buttons */}
      <div className="w-full space-y-3.5">
        {QUICK_LINKS.map((link) => (
          <TiltCard3D key={link.title} maxTilt={5} scale={1.015} className="w-full rounded-2xl">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center justify-between p-4 rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                link.highlight
                  ? 'bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark text-obsidian-950 border-ouro-light shadow-gold-glow hover:brightness-105'
                  : 'bg-obsidian-850/90 hover:bg-obsidian-800 text-marfim-50 border-ouro/25 hover:border-ouro/60 shadow-lg'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                    link.highlight
                      ? 'bg-obsidian-950/15 border border-obsidian-950/25'
                      : 'bg-obsidian-900 border border-ouro/30'
                  }`}
                >
                  {getIcon(link.icon)}
                </div>
                <div className="text-left">
                  <span
                    className={`font-semibold text-sm md:text-base leading-tight tracking-tight ${
                      link.highlight
                        ? 'text-obsidian-950 font-bold'
                        : 'text-marfim-50 group-hover:text-ouro-light'
                    }`}
                  >
                    {link.title}
                  </span>
                  <p
                    className={`text-xs mt-0.5 line-clamp-1 ${
                      link.highlight ? 'text-obsidian-900 font-medium' : 'text-marfim-300'
                    }`}
                  >
                    {link.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 ml-2">
                {link.badge && (
                  <span
                    className={`hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase ${
                      link.highlight
                        ? 'bg-obsidian-950 text-ouro-light'
                        : 'bg-obsidian-900 text-ouro-light border border-ouro/30'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 ${
                    link.highlight
                      ? 'bg-obsidian-950/15 text-obsidian-950'
                      : 'bg-obsidian-900 text-ouro-light'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </a>
          </TiltCard3D>
        ))}

        {/* Featured Video Shortcut */}
        <TiltCard3D maxTilt={5} scale={1.015} className="w-full rounded-2xl">
          <Link
            href="/#video"
            className="group flex items-center justify-between p-4 rounded-2xl border backdrop-blur-md bg-obsidian-850/90 hover:bg-obsidian-800 text-marfim-50 border-ouro/30 hover:border-ouro/60 shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-obsidian-900 border border-ouro/30 transition-transform duration-300 group-hover:scale-110">
                <Film className="w-6 h-6 text-ouro" />
              </div>
              <div className="text-left">
                <span className="font-semibold text-sm md:text-base leading-tight tracking-tight text-marfim-50 group-hover:text-ouro-light">
                  Assistir Vídeo em Destaque no Site
                </span>
                <p className="text-xs mt-0.5 line-clamp-1 text-marfim-300">
                  Veja o vídeo do Dr. Nicolas Martins rodando direto na página inicial
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-2">
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase bg-ouro/20 text-ouro-light border border-ouro/35">
                Reel
              </span>
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-obsidian-900 text-ouro-light transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </TiltCard3D>

        {/* Link to Full Landing Page */}
        <TiltCard3D maxTilt={5} scale={1.015} className="w-full rounded-2xl">
          <Link
            href="/"
            className="group flex items-center justify-between p-4 rounded-2xl border backdrop-blur-md bg-obsidian-900/95 hover:bg-obsidian-800 text-marfim-50 border-ouro/45 hover:border-ouro shadow-gold-ring transition-all duration-300"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-ouro/15 border border-ouro/35 transition-transform duration-300 group-hover:scale-110">
                <Globe className="w-6 h-6 text-ouro-light" />
              </div>
              <div className="text-left">
                <span className="font-semibold text-sm md:text-base leading-tight tracking-tight text-marfim-50 group-hover:text-ouro-light">
                  Acessar Site Completo &amp; Antes e Depois
                </span>
                <p className="text-xs mt-0.5 line-clamp-1 text-marfim-300">
                  Conheça os casos reais, tratamentos, endereço e artigos
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-2">
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase bg-ouro text-obsidian-950">
                Site Oficial
              </span>
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-obsidian-800 text-ouro-light transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </TiltCard3D>
      </div>
    </div>
  )
}
