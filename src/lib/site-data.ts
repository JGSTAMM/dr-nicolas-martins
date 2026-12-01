export interface Article {
  slug: string
  title: string
  description: string
  category: string
  readingTime: string
  datePublished: string
  dateModified: string
  excerpt: string
  content: string[]
  keyTakeaways: string[]
}

export interface BeforeAfterCase {
  id: string
  label: string
  title: string
  procedure: string
  summary: string
  image: string
  alt: string
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://drnicolaslandingpage.vercel.app'

export const SITE_METADATA = {
  title: 'Dr. Nicolas Martins | Dentista em Torres RS e Litoral SC', // 56 chars (50-60)
  description:
    'Dr. Nicolas Martins - Clinic em Torres/RS e SC. Facetas estéticas, lentes dentais, clareamento e odontologia moderna. Agende sua avaliação no WhatsApp!', // 152 chars (120-160)
  canonical: '/',
  name: 'Dr. Nicolas Martins',
  specialtyLabel: 'Cirurgião-Dentista • SC - RS',
  clinicName: 'Dr. Nicolas Martins - Clinic',
  phone: '+55 54 99632-4245',
  phoneDisplay: '(54) 99632-4245',
  phoneRaw: '5554996324245',
  instagram: 'https://www.instagram.com/dr.nicolasmartins/',
  instagramHandle: '@dr.nicolasmartins',
  instagramVideoUrl: 'https://www.instagram.com/reel/DFp-xsKOU2t/',
  instagramVideoEmbedUrl: 'https://www.instagram.com/reel/DFp-xsKOU2t/embed/',
  threadsUrl: 'https://www.threads.net/@dr.nicolasmartins',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dr.+Nicolas+Martins+-+Clinic+R.+Jos%C3%A9+Lu%C3%ADs+de+Freitas+Centro+Torres+RS+95560-000',
  address: {
    street: 'R. José Luís de Freitas',
    neighborhood: 'Centro',
    city: 'Torres',
    state: 'RS',
    postalCode: '95560-000',
    country: 'BR',
    fullFormatted: 'R. José Luís de Freitas - Centro, Torres - RS, CEP 95560-000',
  },
  geo: {
    region: 'BR-RS',
    placename: 'Torres, Rio Grande do Sul, Brasil',
    latitude: -29.3353,
    longitude: -49.7269,
  },
  hours: 'Atendimento em Torres/RS e Litoral SC • Agendamento via WhatsApp',
  developer: {
    name: 'Pixirica Tecnologias',
    url: 'https://pixirica.com',
  },
}

export const LINKS_PAGE_METADATA = {
  title: 'Links e Agendamento | Dr. Nicolas Martins Dentista RS SC', // 56 chars (50-60)
  description:
    'Links oficiais do Dr. Nicolas Martins em Torres/RS e SC: agende avaliação pelo WhatsApp, veja resultados reais, rota no Google Maps e Instagram oficial.', // 153 chars (120-160)
  canonical: '/links',
}

export const WHATSAPP_LINKS = {
  general: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dr.%20Nicolas!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica%20em%20Torres.&utm_source=site&utm_medium=landingpage&utm_content=btn_geral`,
  veneers: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dr.%20Nicolas!%20Tenho%20interesse%20em%20saber%20mais%20sobre%20Facetas%20em%20Resina%20e%20Lentes%20Dentais.&utm_source=site&utm_medium=landingpage&utm_content=btn_facetas`,
  whitening: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dr.%20Nicolas!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20para%20Clareamento%20Dental.&utm_source=site&utm_medium=landingpage&utm_content=btn_clareamento`,
  rehabilitation: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dr.%20Nicolas!%20Quero%20agendar%20um%20planejamento%20de%20Reabilita%C3%A7%C3%A3o%20Est%C3%A9tica%20do%20Sorriso.&utm_source=site&utm_medium=landingpage&utm_content=btn_reabilitacao`,
  urgency: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dr.%20Nicolas!%20Preciso%20de%20um%20atendimento%20odontol%C3%B3gico%20priorit%C3%A1rio%20por%20favor.&utm_source=site&utm_medium=landingpage&utm_content=btn_urgencia`,
  routine: `https://api.whatsapp.com/send?phone=${SITE_METADATA.phoneRaw}&text=Ol%C3%A1%2C%20Dr.%20Nicolas!%20Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o%20est%C3%A9tica%20e%20revis%C3%A3o%20do%20sorriso.&utm_source=site&utm_medium=landingpage&utm_content=btn_revisao`,
}

export const QUICK_LINKS = [
  {
    title: 'Agende sua Avaliação no WhatsApp',
    description: 'Atendimento direto e personalizado em Torres/RS e SC',
    url: WHATSAPP_LINKS.general,
    icon: 'MessageCircle',
    highlight: true,
    badge: 'Mais Rápido',
  },
  {
    title: 'Facetas em Resina & Lentes Dentais',
    description: 'Transformação natural com planejamento estético exclusivo',
    url: WHATSAPP_LINKS.veneers,
    icon: 'Sparkles',
    highlight: false,
    badge: 'Estética',
  },
  {
    title: 'Clareamento Dental Supervisionado',
    description: 'Luminosidade segura com proteção do esmalte',
    url: WHATSAPP_LINKS.whitening,
    icon: 'ShieldCheck',
    highlight: false,
    badge: 'Brilho Natural',
  },
  {
    title: 'Urgências & Atendimento Prioritário',
    description: 'Suporte clínico ágil quando você mais precisa',
    url: WHATSAPP_LINKS.urgency,
    icon: 'AlertCircle',
    highlight: false,
    badge: 'Prioritário',
  },
  {
    title: 'Localização no Google Maps',
    description: 'R. José Luís de Freitas - Centro, Torres - RS',
    url: SITE_METADATA.googleMapsUrl,
    icon: 'MapPin',
    highlight: false,
    badge: 'Torres / RS',
  },
  {
    title: 'Acompanhe no Instagram',
    description: 'Bastidores, casos reais de antes e depois e vídeos',
    url: SITE_METADATA.instagram,
    icon: 'Instagram',
    highlight: false,
    badge: '@dr.nicolasmartins',
  },
]

export const PROCEDURES = [
  {
    id: 'facetas',
    name: 'Facetas em Resina & Lentes',
    subtitle: 'Harmonização do Sorriso',
    description:
      'Escultura dental de alta precisão em resina composta estratificada ou cerâmica, devolvendo proporção, textura natural e brilho sem aspecto artificial.',
    benefits: [
      'Desgaste mínimo ou zero do dente natural',
      'Planejamento personalizado para o rosto',
      'Acabamento e polimento espelhado',
      'Correção de forma, cor e diastemas',
    ],
    featured: true,
  },
  {
    id: 'clareamento',
    name: 'Clareamento Dental',
    subtitle: 'Consultório & Caseiro',
    description:
      'Protocolo seguro que remove pigmentações profundas sem enfraquecer o esmalte, com agentes dessensibilizantes que garantem conforto.',
    benefits: [
      'Preservação total do esmalte dentário',
      'Controle rigoroso de sensibilidade',
      'Acompanhamento clínico em cada etapa',
      'Luminosidade natural e duradoura',
    ],
    featured: true,
  },
  {
    id: 'reabilitacao',
    name: 'Reabilitação Oral & Estética',
    subtitle: 'Função + Estética Integrada',
    description:
      'Restabelecimento completo da mastigação, dimensão vertical e estética do sorriso com materiais contemporâneos de alta resistência.',
    benefits: [
      'Equilíbrio oclusal e conforto articular',
      'Integração entre estética e função',
      'Materiais biomiméticos de última geração',
      'Plano de tratamento por etapas claras',
    ],
    featured: true,
  },
  {
    id: 'restauracoes',
    name: 'Restaurações Biomiméticas',
    subtitle: 'Resinas Nanoparticuladas',
    description:
      'Reconstrução anatômica de dentes com fraturas ou cáries antigas, reproduzindo fielmente as nuances de cor e translucidez natural.',
    benefits: [
      'Substituição de amálgamas escurecidos',
      'Selamento marginal de alta durabilidade',
      'Estética imperceptível ao sorrir',
      'Técnica conservadora',
    ],
    featured: false,
  },
  {
    id: 'profilaxia',
    name: 'Profilaxia & Prevenção',
    subtitle: 'Manutenção de Alto Padrão',
    description:
      'Limpeza ultrassônica, remoção de biofilme e polimento profissional para manter gengivas saudáveis e prolongar a vida útil de facetas e restaurações.',
    benefits: [
      'Prevenção de gengivite e tártaro',
      'Manutenção do brilho de resinas',
      'Diagnóstico preventivo digital',
      'Hálito fresco e conforto periodontal',
    ],
    featured: false,
  },
  {
    id: 'urgencias',
    name: 'Clínica Geral & Urgências',
    subtitle: 'Cuidado Ágil e Preciso',
    description:
      'Diagnóstico clínico detalhado, alívio imediato de dor aguda, fraturas dentárias e acompanhamento contínuo para pacientes de Torres/RS e SC.',
    benefits: [
      'Alívio rápido de dor e desconforto',
      'Protocolo rigoroso de biossegurança',
      'Atendimento humanizado e transparente',
      'Acesso central em Torres/RS',
    ],
    featured: false,
  },
]

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'caso-01',
    label: 'Caso 01',
    title: 'Harmonização & Alinhamento em Resina',
    procedure: 'Facetas em Resina Composta',
    summary:
      'Correção de proporção, fechamento de pequenos espaços e uniformização de cor preservando a naturalidade masculina do sorriso.',
    image: '/images/antes-depois-1.jpg',
    alt: 'Antes e depois de facetas em resina composta realizado pelo Dr. Nicolas Martins em paciente masculino',
  },
  {
    id: 'caso-02',
    label: 'Caso 02',
    title: 'Reabilitação Estética & Luminosidade',
    procedure: 'Design do Sorriso + Resinas',
    summary:
      'Transformação completa do arco superior com anatomia detalhada, brilho natural e equilíbrio facial.',
    image: '/images/antes-depois-2.jpg',
    alt: 'Antes e depois de reabilitação estética do sorriso realizado pelo Dr. Nicolas Martins',
  },
  {
    id: 'caso-03',
    label: 'Caso 03',
    title: 'Delicadeza, Simetria & Naturalidade',
    procedure: 'Estética Dental Conservadora',
    summary:
      'Ajuste sutil de bordas incisais, volume e simetria para um sorriso harmônico, leve e natural.',
    image: '/images/antes-depois-3.jpg',
    alt: 'Antes e depois de estética dental conservadora em paciente feminina realizado pelo Dr. Nicolas Martins',
  },
]

export const COMPARATIVE_TABLE = {
  columns: [
    'Procedimento',
    'Indicação Principal',
    'Duração Média',
    'Técnica Empregada',
    'Manutenção Recomendada',
  ],
  rows: [
    {
      procedimento: 'Facetas em Resina Composta',
      indicacao: 'Forma, cor, desgastes e diastemas',
      duracao: '1 a 2 sessões',
      tecnica: 'Estratificação direta biomimética',
      frequencia: 'Polimento a cada 6–12 meses',
    },
    {
      procedimento: 'Clareamento Dental',
      indicacao: 'Amarelamento e manchas extrínsecas',
      duracao: '45 a 60 min',
      tecnica: 'Gel clareador com dessensibilizante',
      frequencia: 'Revisão anual personalizada',
    },
    {
      procedimento: 'Reabilitação Oral',
      indicacao: 'Perda de estrutura e desarmonia oclusal',
      duracao: 'Planejamento em etapas',
      tecnica: 'Protocolo estético e funcional integrado',
      frequencia: 'Acompanhamento semestral',
    },
    {
      procedimento: 'Restauração Estética',
      indicacao: 'Cáries, trincas e troca de restaurações',
      duracao: '40 a 60 min',
      tecnica: 'Resina nanoparticulada fotoativada',
      frequencia: 'Revisão periódica anual',
    },
    {
      procedimento: 'Profilaxia & Prevenção',
      indicacao: 'Placa bacteriana, tártaro e manutenção',
      duracao: '30 a 45 min',
      tecnica: 'Ultrassom + jato e polimento seletivo',
      frequencia: 'A cada 6 meses',
    },
  ],
}

export const CHECKLIST_CUIDADOS_SORRISO = [
  {
    step: 1,
    title: 'Escova Extramacia e Técnica Suave',
    description:
      'Utilize escovas com cerdas ultramacias e movimentos circulares suaves a 45° na linha gengival para proteger tanto o esmalte quanto facetas e restaurações.',
  },
  {
    step: 2,
    title: 'Fio Dental Todos os Dias',
    description:
      'Higienize os espaços interdentais diariamente antes de dormir para evitar inflamação gengival e preservar a margem das restaurações estéticas.',
  },
  {
    step: 3,
    title: 'Creme Dental de Baixa Abrasividade',
    description:
      'Prefira cremes dentais com baixo RDA para manter o polimento espelhado de resinas compostas e evitar micro-riscos na superfície dental.',
  },
  {
    step: 4,
    title: 'Atenção a Hábitos Parafuncionais',
    description:
      'Evite roer unhas, morder tampas de caneta ou abrir embalagens com os dentes. Se houver bruxismo noturno, utilize placa miorrelaxante sob orientação.',
  },
  {
    step: 5,
    title: 'Polimento e Revisão Semestral',
    description:
      'Retorne ao consultório a cada 6 meses para profilaxia profissional e repolimento estético, mantendo o brilho e a saúde periodontal em dia.',
  },
]

export const FAQS = [
  {
    question: 'Qual a diferença entre facetas em resina composta e lentes de porcelana?',
    answer:
      'As facetas em resina composta são esculpidas diretamente sobre os dentes com mínimo ou nenhum desgaste, permitindo ajustes rápidos e reversibilidade. Já as lentes cerâmicas são confeccionadas em laboratório com altíssima estabilidade de cor. Na avaliação clínica, definimos juntos a melhor indicação para o seu caso.',
  },
  {
    question: 'O clareamento dental enfraquece os dentes ou causa muita dor?',
    answer:
      'Não! O clareamento profissional atua quebrando moléculas de pigmento sem remover estrutura mineral do esmalte. Utilizamos protocolos dessensibilizantes antes e depois da aplicação para garantir máximo conforto mesmo em pacientes com sensibilidade.',
  },
  {
    question: 'Quanto tempo duram as facetas em resina composta?',
    answer:
      'Com boa higiene diária, controle de hábitos como bruxismo e manutenções semestrais de polimento no consultório, as facetas em resina composta mantêm estética e função excelentes por muitos anos.',
  },
  {
    question: 'Posso ver uma previsão de como meu sorriso ficará antes de fazer?',
    answer:
      'Sim! Trabalhamos com planejamento estético e análise facial para alinhar formato, proporção e tonalidade dos dentes às características do seu rosto antes de executar o procedimento definitivo.',
  },
  {
    question: 'Onde fica o consultório do Dr. Nicolas Martins?',
    answer:
      'A clínica fica na R. José Luís de Freitas, Centro de Torres - RS (CEP 95560-000), com acesso prático tanto para moradores de Torres quanto para pacientes do Litoral Sul de Santa Catarina.',
  },
  {
    question: 'Como agendar uma avaliação ou tirar dúvidas sobre valores?',
    answer:
      'O agendamento é feito diretamente pelo WhatsApp oficial (54) 99632-4245. Nossa equipe organiza o melhor horário para sua consulta de avaliação individualizada.',
  },
]

export const ARTICLES: Article[] = [
  {
    slug: 'facetas-em-resina-ou-lentes-de-contato-dental',
    title: 'Facetas em Resina ou Lentes Dentais | Dr. Nicolas Martins', // 57 chars (50-60)
    description:
      'Entenda as diferenças entre facetas em resina composta e lentes de contato dental com o Dr. Nicolas Martins em Torres/RS e conquiste um sorriso natural.', // 151 chars (120-160)
    category: 'Estética Dental',
    readingTime: '4 min de leitura',
    datePublished: '2026-02-20T09:00:00-03:00',
    dateModified: '2026-11-28T14:30:00-03:00',
    excerpt:
      'Descubra quando escolher facetas em resina composta estratificada ou lentes cerâmicas e como alcançar resultados naturais sem artificialidade.',
    keyTakeaways: [
      'A escolha entre resina e cerâmica depende da estrutura dental existente e dos objetivos estéticos.',
      'Técnicas contemporâneas priorizam a preservação máxima do esmalte saudável.',
      'Proporção, textura e translucidez são o segredo de um sorriso natural e elegante.',
    ],
    content: [
      'Transformar o sorriso não significa padronizar dentes excessivamente brancos ou artificiais. Na odontologia estética moderna, o verdadeiro diferencial está em respeitar a anatomia, a idade e os traços faciais de cada paciente.',
      'As facetas em resina composta permitem corrigir formato, fechar espaços entre dentes (diastemas), restaurar bordas desgastadas e harmonizar a cor diretamente no consultório, com mínimo ou nenhum desgaste dental.',
      'Já as lentes de contato em porcelana são lâminas cerâmicas ultrafinas indicadas para casos específicos que demandam máxima estabilidade cromática ou reabilitações mais amplas.',
      'Durante a avaliação na Dr. Nicolas Martins - Clinic, em Torres/RS, analisamos fotografia clínica, oclusão e proporções faciais para indicar o protocolo mais conservador e duradouro para você.',
    ],
  },
  {
    slug: 'clareamento-dental-seguro-torres-rs',
    title: 'Clareamento Dental Seguro em Torres RS | Dr Nicolas Martins', // 59 chars (50-60)
    description:
      'Saiba como funciona o clareamento dental supervisionado com proteção do esmalte e controle de sensibilidade na clínica do Dr. Nicolas Martins em Torres.', // 150 chars (120-160)
    category: 'Clareamento & Brilho',
    readingTime: '3 min de leitura',
    datePublished: '2026-03-15T10:00:00-03:00',
    dateModified: '2026-11-28T14:30:00-03:00',
    excerpt:
      'Conheça os protocolos clínicos que devolvem luminosidade aos dentes com segurança, conforto e sem agredir o esmalte dentário.',
    keyTakeaways: [
      'O gel clareador profissional não desgasta nem enfraquece a estrutura do dente.',
      'Protocolos combinados (consultório + moldeira) oferecem resultado superior e mais estável.',
      'A dessensibilização prévia torna a experiência confortável mesmo em dentes sensíveis.',
    ],
    content: [
      'O clareamento dental supervisionado é uma das formas mais conservadoras e eficazes de rejuvenescer o sorriso, removendo pigmentações acumuladas ao longo dos anos.',
      'Antes de iniciar o tratamento, realizamos uma avaliação detalhada para verificar a presença de cáries, trincas ou restaurações antigas que precisem de atenção, garantindo segurança biológica total.',
      'Com géis de padrão clínico e agentes dessensibilizantes modernos, é possível alcançar vários tons de clareamento mantendo a translucidez natural do esmalte.',
      'Agende sua avaliação em Torres/RS pelo WhatsApp (54) 99632-4245 e descubra o protocolo ideal para o seu sorriso.',
    ],
  },
  {
    slug: 'cuidados-essenciais-longevidade-do-sorriso',
    title: 'Cuidados para Longevidade do Sorriso | Dr. Nicolas Martins', // 58 chars (50-60)
    description:
      'Guia prático do Dr. Nicolas Martins com 5 hábitos diários para preservar facetas em resina, clareamento dental e saúde bucal em Torres/RS e Litoral SC.', // 149 chars (120-160)
    category: 'Manutenção & Prevenção',
    readingTime: '3 min de leitura',
    datePublished: '2026-04-10T11:00:00-03:00',
    dateModified: '2026-11-28T14:30:00-03:00',
    excerpt:
      'Veja os 5 cuidados simples que mantêm o brilho espelhado das suas facetas e a saúde da gengiva intactos por muito mais tempo.',
    keyTakeaways: [
      'Cerdas extramacias e cremes de baixa abrasividade preservam o polimento estético.',
      'O uso diário de fio dental protege a saúde gengival ao redor de facetas e restaurações.',
      'Consultas semestrais de profilaxia e repolimento garantem longevidade ao investimento.',
    ],
    content: [
      'Depois de conquistar um sorriso mais harmônico e luminoso, a manutenção diária é o fator decisivo para preservar a estética e a saúde bucal a longo prazo.',
      'Escovas de cerdas duras e pastas muito abrasivas podem riscar microscópicamente o esmalte e as resinas compostas, tirando o brilho natural. Opte sempre por cerdas extramacias.',
      'Se você aperta ou range os dentes durante o sono, conversar com o cirurgião-dentista sobre uma placa de proteção evita fraturas e desgastes precoces.',
      'Por fim, o retorno semestral para limpeza ultrassônica e polimento profissional mantém seu sorriso com aspecto de recém-finalizado durante todo o ano.',
    ],
  },
]
