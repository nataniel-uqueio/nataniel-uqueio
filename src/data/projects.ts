export const projects = [
  {
    id: 1,
    pt: {
      title: 'Devocional ACQS',
      description:
        'App de leitura devocional com autenticação OTP, painel admin protegido, e gestão de assinantes',
    },
    en: {
      title: 'ACQS Devotional',
      description:
        'Devotional reading app with OTP authentication, protected admin panel, and subscriber management',
    },
    tech: ['Next.js 15', 'Tailwind CSS v4', 'Supabase', 'Tiptap', 'Resend'],
    link: '#',
    github: 'https://github.com',
    images: [
      'https://loremflickr.com/800/600/devotional,app',
      'https://loremflickr.com/800/600/devotional,reading',
      'https://loremflickr.com/800/600/devotional,ui',
    ],
    tools: [
      {
        name: 'Next.js',
        use: 'Roteamento, SSR híbrido e páginas dinâmicas com performance.',
      },
      {
        name: 'Tailwind CSS',
        use: 'Design utilitário para componentes rápidos e consistentes.',
      },
      {
        name: 'Supabase',
        use: 'Autenticação e persistência leve para assinantes e conteúdos.',
      },
    ],
  },
  {
    id: 2,
    pt: {
      title: 'UniBlog Moçambique',
      description:
        'Blog coletivo para universidades moçambicanas com sistema MVC em PHP puro, sem framework',
    },
    en: {
      title: 'UniBlog Mozambique',
      description:
        'Collective blog for Mozambican universities with MVC system in pure PHP, no framework',
    },
    tech: ['PHP', 'MySQL', 'Bootstrap 5', 'MVC', 'PDO'],
    link: '#',
    github: 'https://github.com',
    images: [
      'https://loremflickr.com/800/600/uniblog,blog',
      'https://loremflickr.com/800/600/uniblog,editor',
      'https://loremflickr.com/800/600/uniblog,admin',
    ],
    tools: [
      {
        name: 'PHP',
        use: 'Backend server-side, controllers e lógica de negócio.',
      },
      {
        name: 'MySQL',
        use: 'Armazenamento de artigos, utilizadores e metadados.',
      },
      {
        name: 'Bootstrap',
        use: 'Grid e componentes para prototipagem rápida e responsiva.',
      },
    ],
  },
  {
    id: 3,
    pt: {
      title: 'Sistema de Permissões',
      description:
        'Painel de gestão de permissões e roles com interface expandível, MySQL e arquitetura procedural',
    },
    en: {
      title: 'Permissions System',
      description:
        'Permissions and roles management panel with expandable interface, MySQL and procedural architecture',
    },
    tech: ['PHP', 'MySQL', 'PDO', 'MVC'],
    link: '#',
    github: 'https://github.com',
    images: [
      'https://loremflickr.com/800/600/permissions,roles',
      'https://loremflickr.com/800/600/permissions,ui',
      'https://loremflickr.com/800/600/permissions,settings',
    ],
    tools: [
      {
        name: 'PHP',
        use: 'Lógica de autorização e endpoints administrativos.',
      },
      {
        name: 'MySQL',
        use: 'Modelo de dados para roles, permissões e atribuições.',
      },
      {
        name: 'PDO',
        use: 'Acesso seguro à base de dados com prepared statements.',
      },
    ],
  },
];
