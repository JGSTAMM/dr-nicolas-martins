import React from 'react'
import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import Link from 'next/link'
import {
  MapPin,
  Clock,
  Phone,
  Sparkles,
  ShieldCheck,
  Check,
  ArrowRight,
  HelpCircle,
  BookOpen,
  Award,
  MessageCircle,
  Link2,
  Film,
} from 'lucide-react'
import { InstagramIcon } from '@/components/Icons'
import {
  SITE_METADATA,
  WHATSAPP_LINKS,
  PROCEDURES,
  COMPARATIVE_TABLE,
  FAQS,
  ARTICLES,
} from '@/lib/site-data'
import { generateHomeJsonLd } from '@/lib/json-ld'
import DentalScene3D from '@/components/DentalScene3D'
import TiltCard3D from '@/components/TiltCard3D'
import InstagramVideoShowcase from '@/components/InstagramVideoShowcase'
import {
  BeforeAfterShowcase,
  SmileCareChecklistInteractive,
} from '@/components/InteractiveTools'
import StickyMobileCta from '@/components/StickyMobileCta'

export default function HomePage() {
  const jsonLd = generateHomeJsonLd()
  const hasLocalVideo = fs.existsSync(
    path.resolve('public/videos/dr-nicolas-reel.mp4')
  )

  return (
    <>
      {/* Structured Data JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Main Container — Black & Gold Luxury */}
      <div className="relative min-h-screen flex flex-col bg-obsidian-900 text-marfim-50 pb-20 lg:pb-0">
        {/* Subtle Ambient Gold Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:26px_26px]"
        />

        {/* Full-Page Interactive 3D Anatomical Tooth Background */}
        <DentalScene3D variant="landing" />

        {/* Top Announcement Bar */}
        <div className="relative z-20 w-full py-2 px-4 bg-obsidian-950 text-marfim-100 text-xs font-medium text-center border-b border-ouro/30">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-1.5 text-ouro-light">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Atendimento em Torres/RS &amp; Litoral Sul de SC
            </span>
            <span className="hidden md:inline text-obsidian-600">•</span>
            <span>R. José Luís de Freitas - Centro, Torres - RS</span>
            <span className="hidden md:inline text-obsidian-600">•</span>
            <a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ouro-light hover:underline font-bold"
            >
              WhatsApp: {SITE_METADATA.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Sticky Navigation Bar */}
        <header className="sticky top-0 z-30 w-full bg-obsidian-950/85 backdrop-blur-md border-b border-ouro/25 shadow-lg">
          <nav
            aria-label="Navegação Principal"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
          >
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-ouro/60 relative bg-obsidian-900">
                <Image
                  src="/images/dr-nicolas-avatar.jpg"
                  alt="Dr. Nicolas Martins"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-serif font-bold text-base sm:text-lg text-marfim-50">
                  Dr. Nicolas Martins
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-ouro-light">
                  {SITE_METADATA.specialtyLabel}
                </span>
              </div>
            </Link>

            <ul className="hidden lg:flex items-center gap-5 text-xs font-semibold text-marfim-200">
              <li>
                <a href="#video" className="hover:text-ouro-light transition-colors">
                  Vídeo
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-ouro-light transition-colors">
                  Quem Sou
                </a>
              </li>
              <li>
                <a
                  href="#especialidades"
                  className="hover:text-ouro-light transition-colors"
                >
                  Especialidades
                </a>
              </li>
              <li>
                <a
                  href="#resultados"
                  className="hover:text-ouro-light transition-colors"
                >
                  Antes &amp; Depois
                </a>
              </li>
              <li>
                <a
                  href="#localizacao"
                  className="hover:text-ouro-light transition-colors"
                >
                  Localização
                </a>
              </li>
              <li>
                <a href="#artigos" className="hover:text-ouro-light transition-colors">
                  Artigos
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-ouro-light transition-colors">
                  Dúvidas
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/links"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-obsidian-850 hover:bg-obsidian-800 text-marfim-50 border border-ouro/35 shadow-sm transition-all"
              >
                <Link2 className="w-3.5 h-3.5 text-ouro" />
                <span>Links Rápidos</span>
              </Link>

              <a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark hover:brightness-110 text-obsidian-950 shadow-gold-glow transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Agendar</span>
              </a>
            </div>
          </nav>
        </header>

        {/* SECTION 1: EDITORIAL LANDING PAGE HERO WITH OPEN 3D TOOTH STAGE */}
        <section className="relative z-10 w-full min-h-[calc(100vh-7rem)] flex items-center py-10 lg:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            {/* Left Column: Editorial Proposal, CTAs & Doctor Card */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-obsidian-850/90 backdrop-blur-md text-ouro-light border border-ouro/40 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-ouro" /> Estética Dental &amp; Reabilitação Oral
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-ouro-light to-ouro text-obsidian-950 shadow-sm">
                  Torres / RS &amp; SC
                </span>
              </div>

              {/* Strict Single H1 */}
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-serif font-bold text-marfim-50 tracking-tight leading-[1.12]">
                Dr. Nicolas Martins | Dentista em Torres RS e Litoral SC
              </h1>

              <p className="text-base sm:text-lg text-marfim-200 max-w-2xl leading-relaxed bg-obsidian-950/45 backdrop-blur-sm rounded-2xl p-2">
                Odontologia moderna com foco em naturalidade, proporção e conforto. Realize{' '}
                <strong className="text-ouro-light">facetas em resina composta</strong>,{' '}
                <strong className="text-ouro-light">lentes de contato dental</strong> e{' '}
                <strong className="text-ouro-light">clareamento supervisionado</strong> na Dr. Nicolas Martins - Clinic.
              </p>

              {/* Primary Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={WHATSAPP_LINKS.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark hover:brightness-110 text-obsidian-950 font-bold text-sm shadow-gold-glow transition-all active:scale-95"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Agendar Avaliação no WhatsApp</span>
                </a>

                <a
                  href="#video"
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bg-obsidian-850/90 backdrop-blur-md hover:bg-obsidian-800 text-marfim-50 font-bold text-sm border border-ouro/40 shadow-sm transition-all"
                >
                  <Film className="w-4 h-4 text-ouro" />
                  <span>Assistir Vídeo</span>
                </a>

                <Link
                  href="/links"
                  className="inline-flex items-center gap-1.5 px-4 py-4 rounded-2xl text-xs font-bold text-ouro-light hover:text-ouro underline underline-offset-4"
                >
                  <Link2 className="w-4 h-4" />
                  <span>Abrir Bio Oficial</span>
                </Link>
              </div>

              {/* Doctor Photo Showcase Card */}
              <TiltCard3D maxTilt={4} scale={1.01} className="rounded-3xl max-w-2xl">
                <div className="p-4 sm:p-5 rounded-3xl bg-obsidian-850/85 backdrop-blur-md border border-ouro/35 shadow-gold-ring flex flex-col sm:flex-row items-center gap-5">
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border border-ouro/50 shadow-md bg-obsidian-950">
                    <Image
                      src="/images/dr-nicolas-retrato.jpg"
                      alt="Dr. Nicolas Martins no consultório odontológico em Torres RS"
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="140px"
                    />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <p className="text-sm sm:text-base font-serif italic font-semibold text-marfim-50">
                      &ldquo;Cada sorriso merece um planejamento exclusivo que respeite seus traços e sua naturalidade.&rdquo;
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                      <span className="px-2.5 py-1 rounded-lg bg-obsidian-900 text-[11px] font-bold text-ouro-light border border-ouro/30">
                        Facetas &amp; Lentes
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-obsidian-900 text-[11px] font-bold text-marfim-100 border border-ouro/25">
                        Clareamento Seguro
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-obsidian-900 text-[11px] font-bold text-ouro border border-ouro/30">
                        Atendimento SC - RS
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </div>

            {/* Right Column: Open Stage Showing the Full-Page 3D Molar Tooth in the Background */}
            <div className="hidden lg:flex lg:col-span-5 flex-col justify-between min-h-[480px] relative pointer-events-none select-none">
              <div className="flex justify-end">
                <div className="px-4 py-2 rounded-2xl bg-obsidian-850/80 backdrop-blur-md border border-ouro/35 shadow-md flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-ouro animate-pulse" />
                  <span className="text-xs font-bold text-marfim-100">
                    Dente 3D Interativo • Mova o mouse e role a página
                  </span>
                </div>
              </div>

              <div className="space-y-3 self-end max-w-xs mt-auto">
                <div className="p-3.5 rounded-2xl bg-obsidian-850/85 backdrop-blur-md border border-ouro/30 shadow-md flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-ouro shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-marfim-50">
                      Estética Biomimética
                    </span>
                    <span className="block text-[11px] text-marfim-200">
                      Naturalidade, brilho e preservação
                    </span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-obsidian-850/85 backdrop-blur-md border border-ouro/30 shadow-md flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-ouro-light shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-marfim-50">
                      R. José Luís de Freitas
                    </span>
                    <span className="block text-[11px] text-marfim-200">
                      Centro, Torres - RS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: VÍDEO EM DESTAQUE DO INSTAGRAM RODANDO DENTRO DO SITE */}
        <section
          id="video"
          className="relative z-10 w-full py-16 lg:py-20 bg-obsidian-950/80 backdrop-blur-md border-y border-ouro/25"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Video Player Column */}
              <div className="lg:col-span-5">
                <InstagramVideoShowcase hasLocalVideo={hasLocalVideo} />
              </div>

              {/* Editorial Context Column */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-obsidian-850 text-ouro-light border border-ouro/35">
                  <Film className="w-3.5 h-3.5 text-ouro" /> Vídeo em Destaque
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 leading-tight">
                  Precisão Clínica e Bastidores do Dr. Nicolas Martins
                </h2>

                <p className="text-base text-marfim-200 leading-relaxed">
                  Acompanhe de perto nossa rotina clínica, os cuidados com cada detalhe anatômico e a busca constante por sorrisos harmônicos, naturais e funcionais.
                </p>

                <ul className="space-y-3 pt-1">
                  <li className="flex items-start gap-3 p-3.5 rounded-2xl bg-obsidian-850/90 border border-ouro/25">
                    <Check className="w-4 h-4 text-ouro shrink-0 mt-0.5 stroke-[3]" />
                    <span className="text-xs sm:text-sm text-marfim-100">
                      <strong className="text-ouro-light">Planejamento individualizado:</strong> análise de proporção dental, linha do sorriso e harmonia facial.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 p-3.5 rounded-2xl bg-obsidian-850/90 border border-ouro/25">
                    <Check className="w-4 h-4 text-ouro shrink-0 mt-0.5 stroke-[3]" />
                    <span className="text-xs sm:text-sm text-marfim-100">
                      <strong className="text-ouro-light">Materiais de referência:</strong> resinas compostas nanoparticuladas e protocolos modernos de clareamento.
                    </span>
                  </li>
                  <li className="flex items-start gap-3 p-3.5 rounded-2xl bg-obsidian-850/90 border border-ouro/25">
                    <Check className="w-4 h-4 text-ouro shrink-0 mt-0.5 stroke-[3]" />
                    <span className="text-xs sm:text-sm text-marfim-100">
                      <strong className="text-ouro-light">Atendimento direto:</strong> tire suas dúvidas e agende sua consulta diretamente pelo WhatsApp.
                    </span>
                  </li>
                </ul>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark hover:brightness-110 text-obsidian-950 font-bold text-sm shadow-gold-glow transition-all active:scale-95"
                  >
                    <span>Agendar Minha Avaliação</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={SITE_METADATA.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-obsidian-850 hover:bg-obsidian-800 text-marfim-50 font-bold text-sm border border-ouro/35 transition-all"
                  >
                    <InstagramIcon className="w-4 h-4 text-ouro" />
                    <span>Seguir @dr.nicolasmartins</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: QUEM SOU EU & HISTÓRIA */}
        <section id="conheca" className="relative z-10 w-full py-16 lg:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Doctor Photo Card */}
              <div className="lg:col-span-5 flex justify-center">
                <TiltCard3D
                  maxTilt={6}
                  className="rounded-3xl overflow-hidden shadow-gold-ring border-2 border-ouro/40 max-w-md w-full"
                >
                  <div className="relative aspect-[3/4] w-full bg-obsidian-950">
                    <Image
                      src="/images/dr-nicolas-jaleco.jpg"
                      alt="Dr. Nicolas Martins com jaleco preto e dourado em seu consultório odontológico"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 450px"
                    />
                  </div>
                </TiltCard3D>
              </div>

              {/* Bio & Philosophy Content */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-obsidian-850 text-ouro-light border border-ouro/30">
                  <Award className="w-3.5 h-3.5 text-ouro" /> Quem Sou Eu
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 leading-tight">
                  Dr. Nicolas Martins: Odontologia Estética com Identidade e Precisão
                </h2>

                <p className="text-base text-marfim-200 leading-relaxed">
                  Cirurgião-Dentista com atuação no eixo <strong className="text-ouro-light">Santa Catarina e Rio Grande do Sul (SC - RS)</strong>, dedico meu trabalho à criação de sorrisos autênticos, equilibrados e saudáveis — unindo sensibilidade estética, rigor técnico e atendimento acolhedor.
                </p>

                <p className="text-base text-marfim-200 leading-relaxed">
                  Na <strong className="text-ouro-light">Dr. Nicolas Martins - Clinic</strong>, no Centro de Torres/RS, cada paciente recebe um diagnóstico transparente e um plano clínico sob medida, seja para facetas em resina composta, clareamento dental ou reabilitação funcional.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <li className="flex items-center gap-2.5 p-3 rounded-xl bg-obsidian-850/90 border border-ouro/25">
                    <Check className="w-4 h-4 text-ouro shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-marfim-50">
                      Estética dental de alta naturalidade
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5 p-3 rounded-xl bg-obsidian-850/90 border border-ouro/25">
                    <Check className="w-4 h-4 text-ouro shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-marfim-50">
                      Facetas em resina estratificada
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5 p-3 rounded-xl bg-obsidian-850/90 border border-ouro/25">
                    <Check className="w-4 h-4 text-ouro shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-marfim-50">
                      Atendimento em Torres/RS e SC
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5 p-3 rounded-xl bg-obsidian-850/90 border border-ouro/25">
                    <Check className="w-4 h-4 text-ouro shrink-0 stroke-[3]" />
                    <span className="text-xs sm:text-sm font-semibold text-marfim-50">
                      Biossegurança e conforto clínico
                    </span>
                  </li>
                </ul>

                <div className="pt-3">
                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark hover:brightness-110 text-obsidian-950 font-bold text-sm shadow-gold-glow transition-all active:scale-95"
                  >
                    <span>Falar Diretamente com o Dr. Nicolas</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: PROCEDIMENTOS & ESPECIALIDADES COM CARDS 3D */}
        <section
          id="especialidades"
          className="relative z-10 w-full py-16 lg:py-24 bg-obsidian-950/75 backdrop-blur-md border-y border-ouro/25"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold tracking-wider uppercase text-ouro-light">
                Tratamentos Exclusivos
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
                Especialidades Odontológicas com Tecnologia e Estética
              </h2>
              <p className="mt-2 text-sm sm:text-base text-marfim-200">
                Protocolos clínicos modernos para elevar a saúde, a função mastigatória e a beleza natural do seu sorriso.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROCEDURES.map((proc) => (
                <TiltCard3D key={proc.id} maxTilt={6} className="h-full rounded-3xl">
                  <div className="h-full flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-obsidian-850/90 backdrop-blur-md border border-ouro/25 hover:border-ouro/60 shadow-lg hover:shadow-gold-ring transition-all duration-300">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-obsidian-900 text-ouro-light border border-ouro/30">
                          {proc.subtitle}
                        </span>
                        {proc.featured && (
                          <span className="text-xs font-bold text-ouro flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" /> Destaque
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-serif font-bold text-marfim-50">
                        {proc.name}
                      </h3>

                      <p className="mt-2.5 text-xs sm:text-sm text-marfim-200 leading-relaxed">
                        {proc.description}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-obsidian-700 pt-4">
                        {proc.benefits.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs text-marfim-100 font-medium"
                          >
                            <Check className="w-3.5 h-3.5 text-ouro shrink-0 mt-0.5 stroke-[3]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-obsidian-700">
                      <a
                        href={
                          proc.id === 'facetas'
                            ? WHATSAPP_LINKS.veneers
                            : proc.id === 'clareamento'
                              ? WHATSAPP_LINKS.whitening
                              : proc.id === 'reabilitacao'
                                ? WHATSAPP_LINKS.rehabilitation
                                : WHATSAPP_LINKS.general
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 bg-obsidian-900 hover:bg-gradient-to-r hover:from-ouro-light hover:to-ouro hover:text-obsidian-950 text-ouro-light border border-ouro/35 transition-all duration-200"
                      >
                        <span>Saber mais e agendar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: ANTES E DEPOIS REAIS & CHECKLIST INTERATIVO */}
        <section id="resultados" className="relative z-10 w-full py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold tracking-wider uppercase text-ouro-light">
                Resultados Reais &amp; Manutenção
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
                Transformações Reais e Cuidados com o Sorriso
              </h2>
              <p className="mt-2 text-sm sm:text-base text-marfim-200">
                Navegue pelos casos clínicos reais de antes e depois e confira seus hábitos diários de preservação.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              {/* Left Tool: Real Before & After Gallery */}
              <div className="flex flex-col items-center">
                <div className="mb-4 text-center">
                  <h3 className="text-xl font-serif font-bold text-marfim-50">
                    Galeria Clínica: Antes &amp; Depois
                  </h3>
                  <p className="text-xs text-marfim-200">
                    Casos reais documentados em estúdio pelo Dr. Nicolas Martins.
                  </p>
                </div>
                <BeforeAfterShowcase />
              </div>

              {/* Right Tool: Interactive 5-step Smile Care Checklist */}
              <div className="flex flex-col items-center">
                <div className="mb-4 text-center">
                  <h3 className="text-xl font-serif font-bold text-marfim-50">
                    Seu Compromisso com a Saúde Bucal
                  </h3>
                  <p className="text-xs text-marfim-200">
                    Siga os 5 passos orientados pelo Dr. Nicolas para manter seu sorriso impecável.
                  </p>
                </div>
                <SmileCareChecklistInteractive />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: TABELA COMPARATIVA DE TRATAMENTOS (GEO 100/100) */}
        <section className="relative z-10 w-full py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold tracking-wider uppercase text-ouro-light">
              Transparência Clínica
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
              Tabela Comparativa de Procedimentos Odontológicos
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-marfim-200">
              Informações técnicas estruturadas sobre indicação, duração e manutenção para sua melhor decisão.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-ouro/35 shadow-gold-ring bg-obsidian-850/90 backdrop-blur-md">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-obsidian-950 text-ouro-light text-xs sm:text-sm font-serif">
                  {COMPARATIVE_TABLE.columns.map((col) => (
                    <th
                      key={col}
                      className="py-4 px-4 sm:px-6 font-bold tracking-wide border-b border-ouro/30"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-obsidian-700 text-xs sm:text-sm text-marfim-100">
                {COMPARATIVE_TABLE.rows.map((row, idx) => (
                  <tr
                    key={row.procedimento}
                    className={
                      idx % 2 === 0
                        ? 'bg-obsidian-900/60 hover:bg-obsidian-800/80'
                        : 'bg-obsidian-850/60 hover:bg-obsidian-800/80'
                    }
                  >
                    <td className="py-4 px-4 sm:px-6 font-bold text-marfim-50 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-ouro shrink-0" />
                      <span>{row.procedimento}</span>
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-marfim-200">{row.indicacao}</td>
                    <td className="py-4 px-4 sm:px-6 tabular-nums">{row.duracao}</td>
                    <td className="py-4 px-4 sm:px-6 text-marfim-200">{row.tecnica}</td>
                    <td className="py-4 px-4 sm:px-6 font-semibold text-ouro-light">
                      {row.frequencia}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 7: CLÍNICA & LOCALIZAÇÃO TORRES / RS */}
        <section
          id="localizacao"
          className="relative z-10 w-full py-16 bg-obsidian-950/80 backdrop-blur-md border-y border-ouro/25"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Clinic Photos Gallery */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <TiltCard3D
                  maxTilt={5}
                  className="rounded-2xl overflow-hidden shadow-gold-ring border border-ouro/35"
                >
                  <div className="relative aspect-[4/5] w-full bg-obsidian-950">
                    <Image
                      src="/images/dr-nicolas-atendimento.jpg"
                      alt="Dr. Nicolas Martins em atendimento clínico odontológico em Torres RS"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 300px"
                    />
                    <div className="absolute bottom-2 inset-x-2 bg-obsidian-950/85 backdrop-blur-sm border border-ouro/30 rounded-lg p-1.5 text-center text-[10px] font-bold text-ouro-light">
                      Atendimento Clínico de Precisão
                    </div>
                  </div>
                </TiltCard3D>

                <TiltCard3D
                  maxTilt={5}
                  className="rounded-2xl overflow-hidden shadow-gold-ring border border-ouro/35"
                >
                  <div className="relative aspect-[4/5] w-full bg-obsidian-950">
                    <Image
                      src="/images/dr-nicolas-retrato.jpg"
                      alt="Consultório odontológico Dr. Nicolas Martins - Clinic no Centro de Torres RS"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 50vw, 300px"
                    />
                    <div className="absolute bottom-2 inset-x-2 bg-obsidian-950/85 backdrop-blur-sm border border-ouro/30 rounded-lg p-1.5 text-center text-[10px] font-bold text-ouro-light">
                      Dr. Nicolas Martins - Clinic
                    </div>
                  </div>
                </TiltCard3D>
              </div>

              {/* Geo-Location Details & Map Card */}
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-obsidian-850 text-ouro-light border border-ouro/35">
                  <MapPin className="w-3.5 h-3.5 text-ouro" /> Localização Central
                </span>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 leading-tight">
                  Dr. Nicolas Martins - Clinic no Centro de Torres / RS
                </h2>

                <p className="text-sm sm:text-base text-marfim-200 leading-relaxed">
                  Localizado na <strong className="text-ouro-light">R. José Luís de Freitas - Centro, Torres - RS</strong>, nosso espaço oferece fácil acesso para pacientes de Torres, Passo de Torres e região.
                </p>

                <div className="p-4 rounded-2xl bg-obsidian-850/90 border border-ouro/30 space-y-2.5 text-xs sm:text-sm text-marfim-100">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-ouro shrink-0 mt-0.5" />
                    <span>
                      <strong>Endereço:</strong> {SITE_METADATA.address.fullFormatted}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-ouro-light shrink-0 mt-0.5" />
                    <span>
                      <strong>Horários:</strong> {SITE_METADATA.hours}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>WhatsApp:</strong> {SITE_METADATA.phone}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={SITE_METADATA.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-2xl bg-obsidian-850 hover:bg-obsidian-800 text-ouro-light font-bold text-xs sm:text-sm border border-ouro/40 shadow-md transition-all flex items-center gap-2"
                  >
                    <MapPin className="w-4 h-4 text-ouro" />
                    <span>Abrir Rota no Google Maps</span>
                  </a>

                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-5 rounded-2xl bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark hover:brightness-110 text-obsidian-950 font-bold text-xs sm:text-sm shadow-gold-glow transition-all flex items-center gap-2"
                  >
                    <span>Agendar Consulta</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8: ARTIGOS & DICAS DE SAÚDE BUCAL (INDEXÁVEIS) */}
        <section
          id="artigos"
          className="relative z-10 w-full py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-wider uppercase text-ouro-light flex items-center justify-center gap-1.5">
              <BookOpen className="w-4 h-4 text-ouro" /> Conteúdo Educativo
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
              Artigos e Orientações do Dr. Nicolas Martins
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-marfim-200">
              Guias baseados em evidências clínicas para decisões seguras sobre estética dental e prevenção.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES.map((art) => (
              <TiltCard3D key={art.slug} maxTilt={5} className="h-full rounded-3xl">
                <article className="h-full flex flex-col justify-between p-6 rounded-3xl bg-obsidian-850/90 backdrop-blur-md border border-ouro/25 hover:border-ouro/60 shadow-lg transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between text-xs text-ouro-light font-semibold mb-2">
                      <span>{art.category}</span>
                      <span className="text-marfim-300">{art.readingTime}</span>
                    </div>

                    <h3 className="text-lg font-serif font-bold text-marfim-50 leading-snug">
                      <Link
                        href={`/artigos/${art.slug}`}
                        className="hover:text-ouro-light transition-colors"
                      >
                        {art.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-xs text-marfim-200 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-obsidian-700">
                    <Link
                      href={`/artigos/${art.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-ouro-light hover:text-ouro transition-colors"
                    >
                      <span>Ler artigo completo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* SECTION 9: PERGUNTAS FREQUENTES (FAQ) & SCHEMA FAQPAGE */}
        <section
          id="faq"
          className="relative z-10 w-full py-16 bg-obsidian-950/75 backdrop-blur-md border-t border-ouro/25"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-bold tracking-wider uppercase text-ouro-light flex items-center justify-center gap-1">
                <HelpCircle className="w-4 h-4 text-ouro" /> Tire Suas Dúvidas
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-marfim-50 mt-1">
                Perguntas Frequentes sobre os Tratamentos
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-marfim-200">
                Respostas diretas para as principais dúvidas de quem busca estética e saúde bucal em Torres/RS.
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div
                  key={faq.question}
                  className="p-5 sm:p-6 rounded-2xl bg-obsidian-850/90 border border-ouro/25 shadow-md"
                >
                  <h3 className="text-base sm:text-lg font-serif font-bold text-marfim-50 flex items-start gap-3">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-ouro/20 text-ouro-light border border-ouro/35 shrink-0 mt-1">
                      0{idx + 1}
                    </span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-marfim-200 leading-relaxed pl-8">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10: RODAPÉ INSTITUCIONAL & ASSINATURA OBRIGATÓRIA PIXIRICA TECNOLOGIAS */}
        <footer className="relative z-10 w-full bg-obsidian-950 text-marfim-200 pt-16 pb-12 border-t-2 border-ouro/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-obsidian-800">
              {/* Col 1: Doctor Info */}
              <div className="md:col-span-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-ouro" />
                  <span className="text-lg font-serif font-bold text-marfim-50 tracking-wide">
                    {SITE_METADATA.name}
                  </span>
                </div>
                <p className="text-xs text-ouro-light font-bold uppercase tracking-widest">
                  {SITE_METADATA.specialtyLabel}
                </p>
                <p className="text-xs text-marfim-300 leading-relaxed max-w-sm">
                  Odontologia estética, facetas em resina composta, clareamento dental e reabilitação oral em Torres/RS e Litoral Sul de Santa Catarina.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={SITE_METADATA.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-obsidian-850 border border-ouro/30 hover:bg-ouro hover:text-obsidian-950 flex items-center justify-center transition-colors text-ouro-light"
                    aria-label="Acompanhe o Instagram do Dr. Nicolas Martins"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={SITE_METADATA.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-obsidian-850 border border-ouro/30 hover:bg-ouro hover:text-obsidian-950 flex items-center justify-center transition-colors text-ouro-light"
                    aria-label="Localização no Google Maps"
                  >
                    <MapPin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Col 2: Quick Links */}
              <div className="md:col-span-3 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-ouro">
                  Links Rápidos
                </h4>
                <ul className="space-y-1.5 text-xs text-marfim-300">
                  <li>
                    <Link
                      href="/links"
                      className="hover:text-ouro-light transition-colors font-semibold text-ouro-light"
                    >
                      Bio Oficial / Links
                    </Link>
                  </li>
                  <li>
                    <a href="#video" className="hover:text-marfim-50 transition-colors">
                      Vídeo em Destaque
                    </a>
                  </li>
                  <li>
                    <a href="#conheca" className="hover:text-marfim-50 transition-colors">
                      Quem Sou Eu
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_LINKS.veneers}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-marfim-50 transition-colors"
                    >
                      Facetas &amp; Lentes
                    </a>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_LINKS.whitening}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-marfim-50 transition-colors"
                    >
                      Clareamento Dental
                    </a>
                  </li>
                  <li>
                    <Link href="/llms.txt" className="hover:text-marfim-50 transition-colors">
                      Arquivo llms.txt (IA)
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Direct Contact */}
              <div className="md:col-span-4 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-ouro">
                  Atendimento &amp; Endereço
                </h4>
                <p className="text-xs text-marfim-300 leading-relaxed">
                  {SITE_METADATA.address.fullFormatted}
                </p>
                <p className="text-xs text-marfim-300">{SITE_METADATA.hours}</p>
                <div className="pt-2">
                  <a
                    href={WHATSAPP_LINKS.general}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-ouro-light hover:text-ouro"
                  >
                    <span>WhatsApp: {SITE_METADATA.phoneDisplay}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright & Mandatory Pixirica Tecnologias Signature */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-marfim-300">
              <p>
                © {new Date().getFullYear()} {SITE_METADATA.clinicName}. Todos os direitos reservados.
              </p>
              <p className="font-medium text-marfim-100">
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
          </div>
        </footer>

        {/* Sticky Mobile Floating Bar */}
        <StickyMobileCta />
      </div>
    </>
  )
}
