import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  MessageCircle,
} from 'lucide-react'
import { ARTICLES, SITE_METADATA, SITE_URL, WHATSAPP_LINKS } from '@/lib/site-data'
import { generateArticleJsonLd } from '@/lib/json-ld'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = ARTICLES.find((a) => a.slug === slug)

  if (!article) {
    return {
      title: 'Artigo Não Encontrado | Dr. Nicolas Martins',
      description:
        'Artigo não encontrado na clínica odontológica do Dr. Nicolas Martins em Torres/RS.',
    }
  }

  const articleUrl = `${SITE_URL}/artigos/${article.slug}`

  return {
    title: article.title,
    description: article.description,
    authors: [{ name: SITE_METADATA.name, url: SITE_URL }],
    creator: 'Pixirica Tecnologias',
    publisher: 'Pixirica Tecnologias',
    alternates: {
      canonical: `/artigos/${article.slug}`,
      languages: {
        'pt-BR': `/artigos/${article.slug}`,
        'x-default': `/artigos/${article.slug}`,
      },
    },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      url: articleUrl,
      title: article.title,
      description: article.description,
      siteName: SITE_METADATA.clinicName,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: [SITE_METADATA.name],
      images: [
        {
          url: '/images/og-cover.jpg',
          width: 1200,
          height: 630,
          alt: article.title,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: ['/images/og-cover.jpg'],
    },
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = ARTICLES.find((a) => a.slug === slug)

  if (!article) {
    notFound()
  }

  const jsonLd = generateArticleJsonLd(article)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="min-h-screen bg-obsidian-900 text-marfim-50 pb-20">
        {/* Navigation Bar */}
        <nav className="w-full py-4 px-4 sm:px-6 bg-obsidian-950/90 backdrop-blur-md border-b border-ouro/25 sticky top-0 z-30 shadow-md">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-marfim-50 hover:text-ouro-light transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-ouro" />
              <span>Voltar ao Início</span>
            </Link>

            <span className="text-xs font-semibold text-ouro-light uppercase tracking-wider">
              {SITE_METADATA.specialtyLabel}
            </span>
          </div>
        </nav>

        {/* Article Header */}
        <header className="w-full pt-12 pb-8 px-4 sm:px-6 max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-ouro-light mb-4">
            <span className="px-3 py-1 rounded-full bg-obsidian-850 border border-ouro/35">
              {article.category}
            </span>
            <span className="flex items-center gap-1 text-marfim-200">
              <Clock className="w-3.5 h-3.5 text-ouro" /> {article.readingTime}
            </span>
            <span className="flex items-center gap-1 text-marfim-200">
              <Calendar className="w-3.5 h-3.5 text-ouro" /> Atualizado em 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-marfim-50 leading-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-marfim-200 font-serif italic border-l-2 border-ouro pl-4 leading-relaxed">
            {article.excerpt}
          </p>

          {/* Author Badge */}
          <div className="mt-6 flex items-center gap-3.5 pt-4 border-t border-obsidian-700">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-ouro/50 shadow-sm relative shrink-0 bg-obsidian-950">
              <Image
                src="/images/dr-nicolas-avatar.jpg"
                alt="Dr. Nicolas Martins"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="block text-sm font-bold text-marfim-50">
                {SITE_METADATA.name}
              </span>
              <span className="text-xs text-marfim-200 font-medium">
                {SITE_METADATA.specialtyLabel} • Torres/RS
              </span>
            </div>
          </div>
        </header>

        {/* Key Takeaways Box */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 mb-8">
          <div className="p-6 rounded-3xl bg-obsidian-850 border border-ouro/30 shadow-gold-ring">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-ouro" />
              <h2 className="text-base font-serif font-bold text-marfim-50">
                Destaques Principais deste Artigo
              </h2>
            </div>
            <ul className="space-y-2">
              {article.keyTakeaways.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-marfim-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-ouro shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Article Body Content */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 text-base sm:text-lg text-marfim-100 leading-relaxed font-sans">
          {article.content.map((paragraph, idx) => (
            <p key={idx} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>

        {/* Contextual WhatsApp Booking Banner */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 mt-12">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-obsidian-850 via-obsidian-900 to-obsidian-950 border border-ouro/40 text-marfim-50 shadow-gold-ring relative overflow-hidden">
            <div className="relative z-10 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-ouro-light">
                Agendamento Direto
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-marfim-50 mt-1">
                Ficou com alguma dúvida sobre este tratamento?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-marfim-200 leading-relaxed">
                Envie uma mensagem pelo WhatsApp do Dr. Nicolas Martins. Atendimento na {SITE_METADATA.address.fullFormatted}.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_LINKS.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-6 rounded-2xl bg-gradient-to-r from-ouro-light via-ouro to-ouro-dark hover:brightness-110 text-obsidian-950 font-bold text-xs sm:text-sm shadow-gold-glow transition-all flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Agendar Consulta no WhatsApp</span>
                </a>

                <Link
                  href="/"
                  className="py-3 px-5 rounded-2xl bg-obsidian-800 hover:bg-obsidian-700 text-marfim-50 font-bold text-xs sm:text-sm transition-all flex items-center gap-2 border border-ouro/30"
                >
                  <span>Ver Todos os Serviços</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Article Footer with Pixirica Signature */}
        <footer className="max-w-4xl mx-auto px-4 sm:px-6 mt-16 pt-8 border-t border-obsidian-800 text-center text-xs text-marfim-300">
          <p>
            © {new Date().getFullYear()} {SITE_METADATA.clinicName}.
          </p>
          <p className="mt-1 font-medium text-marfim-100">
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
        </footer>
      </article>
    </>
  )
}
