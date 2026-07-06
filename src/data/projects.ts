export const projects = [
  {
    id: 1,
    pt: {
      title: 'Devocional ACQS',
      description:
        'Plataforma devocional com autenticação OTP, painel admin protegido e gestão de assinantes por email.',
      tools: [
        {
          name: 'Next.js 15',
          use: 'App Router, SSR híbrido e rotas dinâmicas com performance.',
        },
        {
          name: 'Supabase',
          use: 'Autenticação OTP, RLS e persistência de assinantes e conteúdos.',
        },
        {
          name: 'Tiptap',
          use: 'Editor rich-text para criação e gestão de devocionais no admin.',
        },
        {
          name: 'Resend',
          use: 'Envio de emails transacionais com tokens HMAC de unsubscribe.',
        },
        {
          name: 'Tailwind CSS v4',
          use: 'Sistema de design utilitário com suporte a dark mode nativo.',
        },
      ],
    },
    en: {
      title: 'ACQS Devotional',
      description:
        'Devotional platform with OTP authentication, protected admin panel and email subscriber management.',
      tools: [
        {
          name: 'Next.js 15',
          use: 'App Router, hybrid SSR and dynamic routes with performance.',
        },
        {
          name: 'Supabase',
          use: 'OTP authentication, RLS and persistence for subscribers and content.',
        },
        {
          name: 'Tiptap',
          use: 'Rich-text editor for creating and managing devotionals in the admin.',
        },
        {
          name: 'Resend',
          use: 'Transactional email delivery with HMAC-signed unsubscribe tokens.',
        },
        {
          name: 'Tailwind CSS v4',
          use: 'Utility-first design system with native dark mode support.',
        },
      ],
    },
    tech: ['Next.js 15', 'Tailwind CSS v4', 'Supabase', 'Tiptap', 'Resend'],
    link: '#',
    github: 'https://github.com',
    images: [
      '/me/pff.jpg',
      'https://loremflickr.com/800/600/devotional,ui',
      'https://loremflickr.com/800/600/devotional,admin',
    ],
  },
  {
    id: 2,
    pt: {
      title: 'UniBlog Moçambique',
      description:
        'Blog académico colectivo para universidades moçambicanas. MVC em PHP puro, sem framework externo.',
      tools: [
        {
          name: 'PHP',
          use: 'Arquitectura MVC procedural com controllers e lógica de negócio.',
        },
        {
          name: 'MySQL + PDO',
          use: 'Armazenamento de artigos e utilizadores com prepared statements.',
        },
        {
          name: 'Bootstrap 5',
          use: 'Grid responsivo e componentes para prototipagem ágil.',
        },
      ],
    },
    en: {
      title: 'UniBlog Mozambique',
      description:
        'Collective academic blog for Mozambican universities. MVC in pure PHP, no external framework.',
      tools: [
        {
          name: 'PHP',
          use: 'Procedural MVC architecture with controllers and business logic.',
        },
        {
          name: 'MySQL + PDO',
          use: 'Article and user storage with secure prepared statements.',
        },
        {
          name: 'Bootstrap 5',
          use: 'Responsive grid and components for rapid prototyping.',
        },
      ],
    },
    tech: ['PHP', 'MySQL', 'Bootstrap 5', 'MVC', 'PDO'],
    link: '#',
    github: 'https://github.com',
    images: [
      'https://loremflickr.com/800/600/blog,university',
      'https://loremflickr.com/800/600/blog,editor',
      'https://loremflickr.com/800/600/blog,admin',
    ],
  },
  {
    id: 3,
    pt: {
      title: 'Sistema de Permissões',
      description:
        'Painel administrativo de roles e permissões com interface expansível e arquitectura procedural.',
      tools: [
        {
          name: 'PHP',
          use: 'Lógica de autorização, endpoints administrativos e controlo de acesso.',
        },
        {
          name: 'MySQL',
          use: 'Modelo de dados relacional para roles, permissões e atribuições.',
        },
        {
          name: 'PDO',
          use: 'Acesso seguro à base de dados com prepared statements e transacções.',
        },
      ],
    },
    en: {
      title: 'Permissions System',
      description:
        'Administrative panel for roles and permissions with expandable UI and procedural architecture.',
      tools: [
        {
          name: 'PHP',
          use: 'Authorisation logic, administrative endpoints and access control.',
        },
        {
          name: 'MySQL',
          use: 'Relational data model for roles, permissions and assignments.',
        },
        {
          name: 'PDO',
          use: 'Secure database access with prepared statements and transactions.',
        },
      ],
    },
    tech: ['PHP', 'MySQL', 'PDO', 'MVC'],
    link: '#',
    github: 'https://github.com',
    images: [
      'https://loremflickr.com/800/600/permissions,roles',
      'https://loremflickr.com/800/600/permissions,ui',
      'https://loremflickr.com/800/600/permissions,admin',
    ],
  },
  {
    id: 4,
    pt: {
      title: 'Sistema de Gestão de Crédito',
      description:
        'Ferramenta Excel com VBA para gestão de crédito, controlo de pagamentos e geração automática de relatórios.',
      tools: [
        {
          name: 'Excel + VBA',
          use: 'Automação de processos de crédito, cálculos e fluxos de aprovação.',
        },
        {
          name: 'Power Query',
          use: 'Transformação e consolidação automática de dados de múltiplas fontes.',
        },
        {
          name: 'Tabelas Dinâmicas',
          use: 'Dashboards interactivos para análise de carteira e indicadores.',
        },
      ],
    },
    en: {
      title: 'Credit Management System',
      description:
        'Excel and VBA tool for credit management, payment tracking and automatic report generation.',
      tools: [
        {
          name: 'Excel + VBA',
          use: 'Automation of credit workflows, calculations and approval flows.',
        },
        {
          name: 'Power Query',
          use: 'Automatic transformation and consolidation of data from multiple sources.',
        },
        {
          name: 'Pivot Tables',
          use: 'Interactive dashboards for portfolio analysis and key indicators.',
        },
      ],
    },
    tech: ['Excel', 'VBA', 'Power Query', 'Tabelas Dinâmicas'],
    link: '#',
    github: '#',
    images: [
      'https://loremflickr.com/800/600/excel,dashboard',
      'https://loremflickr.com/800/600/excel,finance',
      'https://loremflickr.com/800/600/excel,charts',
    ],
  },
  {
    id: 5,
    pt: {
      title: 'Portfolio Pessoal',
      description:
        'Portfolio profissional desenvolvido com React, Vite e Tailwind CSS v4. Design moderno, animações fluidas e suporte a dark mode.',
      tools: [
        {
          name: 'React + Vite',
          use: 'SPA com arquitectura de componentes modular e build optimizado.',
        },
        {
          name: 'Tailwind CSS v4',
          use: 'Design system utilitário com tema customizado e dark mode.',
        },
        {
          name: 'Framer Motion',
          use: 'Animações declarativas, scroll-driven e transições de página.',
        },
        {
          name: 'TypeScript',
          use: 'Tipagem estática para componentes, dados e contextos.',
        },
      ],
    },
    en: {
      title: 'Personal Portfolio',
      description:
        'Professional portfolio built with React, Vite and Tailwind CSS v4. Modern design, fluid animations and dark mode support.',
      tools: [
        {
          name: 'React + Vite',
          use: 'SPA with modular component architecture and optimised build.',
        },
        {
          name: 'Tailwind CSS v4',
          use: 'Utility design system with custom theme and dark mode.',
        },
        {
          name: 'Framer Motion',
          use: 'Declarative animations, scroll-driven effects and page transitions.',
        },
        {
          name: 'TypeScript',
          use: 'Static typing for components, data structures and contexts.',
        },
      ],
    },
    tech: ['React', 'Vite', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion'],
    link: '#',
    github: 'https://github.com',
    images: [
      'https://loremflickr.com/800/600/portfolio,design',
      'https://loremflickr.com/800/600/portfolio,dark',
      'https://loremflickr.com/800/600/portfolio,mobile',
    ],
  },
];