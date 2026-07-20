export interface ExperienceItem {
  id: number;
  pt: {
    role: string;
    company: string;
    type: string;
    description: string;
    achievements: string[];
  };
  en: {
    role: string;
    company: string;
    type: string;
    description: string;
    achievements: string[];
  };
  period: {
    start: string;
    end: string | null;
  };
  tech: string[];
  url?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    pt: {
      role: 'Desenvolvedor Full-Stack',
      company: 'Freelancer',
      type: 'Freelance',
      description:
        'Desenvolvimento independente de sistemas web completos ao longo de 2 anos, cobrindo frontend, backend, APIs e integrações — com entregas reais para clientes e projectos próprios.',
      achievements: [
        'APIs RESTful com Node.js, Express, Nodemailer e MongoDB para autenticação e notificações',
        'Plataforma devocional full-stack com OTP, painel admin e gestão de assinantes (Next.js + Supabase)',
        'Sistema de gestão de permissões e roles com PHP, MySQL e arquitectura MVC',
        'Blog universitário colectivo em PHP puro com CRUD, categorias e gestão de utilizadores',
        'Loja digital com Magento CMS configurada para o mercado moçambicano (MZN, produtos digitais)',
        'Sistema de gestão de eventos com Spring Boot (backend) e React (frontend)',
      ],
    },
    en: {
      role: 'Full-Stack Developer',
      company: 'Freelancer',
      type: 'Freelance',
      description:
        'Independent development of complete web systems over 2 years, covering frontend, backend, APIs and integrations — with real deliveries for clients and personal projects.',
      achievements: [
        'RESTful APIs with Node.js, Express, Nodemailer and MongoDB for authentication and notifications',
        'Full-stack devotional platform with OTP, admin panel and subscriber management (Next.js + Supabase)',
        'Permissions and roles management system with PHP, MySQL and MVC architecture',
        'Collective university blog in pure PHP with CRUD, categories and user management',
        'Digital storefront with Magento CMS configured for the Mozambican market (MZN, digital products)',
        'Event management system with Spring Boot (backend) and React (frontend)',
      ],
    },
    period: { start: '2024-01', end: null },
    tech: [
      'React',
      'Next.js',
      'Node.js',
      'Express',
      'Spring Boot',
      'PHP',
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'Supabase',
      'Tailwind CSS',
      'Magento',
    ],
    url: 'https://nataniel-uqueio.github.io',
  },
  {
    id: 2,
    pt: {
      role: 'Analista & Desenvolvedor de Sistemas',
      company: 'A Cruz Que Salva',
      type: 'Voluntário',
      description:
        'Responsável principal pela identificação de problemas, apresentação de soluções digitais, e todo ciclo de desenvolvimento de produtos digitais, desde aplicações web à mobiles, e internas',
      achievements: [
        'Devocional ACQS',
        'Optimização do blog introdutório da ACQS, desde a Interface do usuário, perfomance, e adição de funcionalidades',
        'Projecto de inclusão juvenil ao empreendedorismo, com foco em expansão da visibilidade dos negócios dos membros da comunidade ACQS',
        'Líder de uma equipe interna de desenvolvimento',
        'Analise e levantamento de requisitos',
        'Documentação de sistema e apresentação de protótipos',
        'Responsavel principal por analisar dados a partir de feedbacks continuos, e propor alterações e melhorias conforme as etapas do desenvolvimento, e regras de negócio de cada aplicação',
      ],
    },
    en: {
      role: 'Systems Developer & Analyst',
      company: 'A Cruz Que Salva',
      type: 'Volunteer',
      description:
        'Collective blog for Mozambican universities with MVC architecture in pure PHP without framework.',
      achievements: [
        'Procedural MVC architecture without external dependencies',
        'Authentication system and user management',
        'Full CRUD for articles with categories and tags',
        'MySQL integration via PDO with prepared statements',
      ],
    },
    period: { start: '2026-05', end: null },
    tech: [
      'NextJs',
      'Supabase',
      'ExpressJs',
      'MongoDB',
      'Resend',
      'Scrum',
      'Docker',
      'Github',
    ],
    url: 'https://acruzquesalva.org',
  },
  {
    id: 3,
    pt: {
      role: 'Tecnico de TI & Operações',
      company: 'PROSOL Microcrédito',
      type: 'Contracto temporário',
      description:
        'Loja de ebooks digitais com Magento, configurada para o mercado moçambicano.',
      achievements: [
        'Configuração de produtos digitais descarregáveis',
        'Moeda MZN e fuso horário Africa/Maputo',
        'Atributos personalizados de produtos',
        'Fluxo completo de checkout para bens digitais',
      ],
    },
    en: {
      role: 'IT Technician & Operations',
      company: 'PROSOL Microcrédito',
      type: 'Fixed-terms contract',
      description:
        'Digital ebook store with Magento, configured for the Mozambican market.',
      achievements: [
        'Downloadable digital product configuration',
        'MZN currency and Africa/Maputo timezone',
        'Custom product attributes',
        'Full checkout flow for digital goods',
      ],
    },
    period: { start: '2026-03', end: '2026-07' },
    tech: ['Excel', 'VBA Macro', 'First-Line Support'],
  },
];
