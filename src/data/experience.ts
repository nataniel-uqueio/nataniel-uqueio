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
    end: string | null; // null = presente
  };
  tech: string[];
  url?: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    pt: {
      role: 'Desenvolvedor Full-Stack',
      company: 'ACQS',
      type: 'Freelance',
      description: 'Desenvolvimento completo de plataforma devocional com autenticação, painel administrativo e gestão de assinantes.',
      achievements: [
        'App de leitura devocional com autenticação OTP via email',
        'Painel admin protegido com gestão de conteúdo via Tiptap',
        'Sistema de assinantes com HMAC unsubscribe tokens',
        'Envio de emails transacionais com Resend',
      ],
    },
    en: {
      role: 'Full-Stack Developer',
      company: 'ACQS',
      type: 'Freelance',
      description: 'Full development of a devotional platform with authentication, admin panel and subscriber management.',
      achievements: [
        'Devotional reading app with OTP email authentication',
        'Protected admin panel with content management via Tiptap',
        'Subscriber system with HMAC unsubscribe tokens',
        'Transactional email sending with Resend',
      ],
    },
    period: { start: '2024-08', end: null },
    tech: ['Next.js 15', 'Supabase', 'Tailwind v4', 'Tiptap', 'Resend'],
    url: 'https://acqs.org',
  },
  {
    id: 2,
    pt: {
      role: 'Desenvolvedor Backend',
      company: 'UniBlog Moçambique',
      type: 'Projecto Académico',
      description: 'Blog coletivo para universidades moçambicanas com arquitectura MVC em PHP puro sem framework.',
      achievements: [
        'Arquitectura MVC procedural sem dependências externas',
        'Sistema de autenticação e gestão de utilizadores',
        'CRUD completo de artigos com categorias e tags',
        'Integração com MySQL via PDO com prepared statements',
      ],
    },
    en: {
      role: 'Backend Developer',
      company: 'UniBlog Mozambique',
      type: 'Academic Project',
      description: 'Collective blog for Mozambican universities with MVC architecture in pure PHP without framework.',
      achievements: [
        'Procedural MVC architecture without external dependencies',
        'Authentication system and user management',
        'Full CRUD for articles with categories and tags',
        'MySQL integration via PDO with prepared statements',
      ],
    },
    period: { start: '2023-09', end: '2024-06' },
    tech: ['PHP', 'MySQL', 'Bootstrap 5', 'PDO', 'MVC'],
    url: 'https://github.com',
  },
  {
    id: 3,
    pt: {
      role: 'Desenvolvedor Full-Stack',
      company: 'Projecto Magento',
      type: 'Projecto Académico',
      description: 'Loja de ebooks digitais com Magento, configurada para o mercado moçambicano.',
      achievements: [
        'Configuração de produtos digitais descarregáveis',
        'Moeda MZN e fuso horário Africa/Maputo',
        'Atributos personalizados de produtos',
        'Fluxo completo de checkout para bens digitais',
      ],
    },
    en: {
      role: 'Full-Stack Developer',
      company: 'Magento Project',
      type: 'Academic Project',
      description: 'Digital ebook store with Magento, configured for the Mozambican market.',
      achievements: [
        'Downloadable digital product configuration',
        'MZN currency and Africa/Maputo timezone',
        'Custom product attributes',
        'Full checkout flow for digital goods',
      ],
    },
    period: { start: '2023-03', end: '2023-08' },
    tech: ['Magento', 'PHP', 'MySQL', 'DDEV', 'Docker'],
  },
];