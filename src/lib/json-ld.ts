import { SITE_METADATA, SITE_URL, FAQS, PROCEDURES, Article } from './site-data'

export function generateHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dentist',
        '@id': `${SITE_URL}#dentist`,
        name: SITE_METADATA.clinicName,
        alternateName: ['Dr. Nicolas Martins', 'Clínica Dr. Nicolas Martins Torres'],
        description: SITE_METADATA.description,
        url: SITE_URL,
        telephone: SITE_METADATA.phone,
        image: `${SITE_URL}/images/og-cover.jpg`,
        logo: `${SITE_URL}/icon.png`,
        priceRange: '$$',
        currenciesAccepted: 'BRL',
        paymentAccepted: 'Dinheiro, Cartão de Crédito, Cartão de Débito, PIX',
        hasMap: SITE_METADATA.googleMapsUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_METADATA.address.street,
          addressLocality: SITE_METADATA.address.city,
          addressRegion: SITE_METADATA.address.state,
          postalCode: SITE_METADATA.address.postalCode,
          addressCountry: SITE_METADATA.address.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE_METADATA.geo.latitude,
          longitude: SITE_METADATA.geo.longitude,
        },
        areaServed: [
          {
            '@type': 'City',
            name: 'Torres',
            addressRegion: 'RS',
          },
          {
            '@type': 'City',
            name: 'Passo de Torres',
            addressRegion: 'SC',
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Litoral Norte Gaúcho',
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Extremo Sul Catarinense',
          },
        ],
        sameAs: [
          SITE_METADATA.instagram,
          SITE_METADATA.threadsUrl,
          SITE_METADATA.googleMapsUrl,
        ],
        founder: {
          '@type': 'Person',
          '@id': `${SITE_URL}#doctor`,
          name: SITE_METADATA.name,
          jobTitle: 'Cirurgião-Dentista',
          sameAs: [SITE_METADATA.instagram, SITE_METADATA.threadsUrl],
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Procedimentos e Tratamentos Odontológicos',
          itemListElement: PROCEDURES.map((p, idx) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'MedicalProcedure',
              name: p.name,
              description: p.description,
            },
            position: idx + 1,
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}#doctor`,
        name: SITE_METADATA.name,
        jobTitle: 'Cirurgião-Dentista',
        worksFor: {
          '@id': `${SITE_URL}#dentist`,
        },
        description:
          'Cirurgião-Dentista com atuação em Torres/RS e Santa Catarina, focado em estética do sorriso, facetas em resina composta, clareamento dental e reabilitação oral.',
        image: `${SITE_URL}/images/dr-nicolas-avatar.jpg`,
        sameAs: [SITE_METADATA.instagram, SITE_METADATA.threadsUrl],
      },
      {
        '@type': 'VideoObject',
        '@id': `${SITE_URL}#featured-video`,
        name: 'Dr. Nicolas Martins — Odontologia Estética e Bastidores Clínicos',
        description:
          'Vídeo em destaque do Dr. Nicolas Martins mostrando atendimento e estética do sorriso em Torres/RS.',
        thumbnailUrl: `${SITE_URL}/images/dr-nicolas-atendimento.jpg`,
        uploadDate: '2025-02-04T12:00:00-03:00',
        embedUrl: SITE_METADATA.instagramVideoEmbedUrl,
        contentUrl: SITE_METADATA.instagramVideoUrl,
        publisher: {
          '@id': `${SITE_URL}#dentist`,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: SITE_METADATA.title,
        description: SITE_METADATA.description,
        inLanguage: 'pt-BR',
        publisher: {
          '@type': 'Organization',
          name: SITE_METADATA.developer.name,
          url: SITE_METADATA.developer.url,
        },
        creator: {
          '@type': 'Organization',
          name: SITE_METADATA.developer.name,
          url: SITE_METADATA.developer.url,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  }
}

export function generateArticleJsonLd(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/artigos/${article.slug}`,
    },
    headline: article.title,
    description: article.description,
    image: `${SITE_URL}/images/og-cover.jpg`,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    inLanguage: 'pt-BR',
    author: {
      '@type': 'Person',
      name: SITE_METADATA.name,
      jobTitle: 'Cirurgião-Dentista',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_METADATA.clinicName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon.png`,
      },
      creator: {
        '@type': 'Organization',
        name: SITE_METADATA.developer.name,
        url: SITE_METADATA.developer.url,
      },
    },
  }
}
