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
        'Responsável pelo ciclo completo de desenvolvimento de produtos digitais da organização — desde o levantamento de requisitos à entrega — com o objectivo de digitalizar processos e substituir canais informais como grupos de WhatsApp.',
      achievements: [
        'Levantamento de requisitos, documentação técnica e apresentação de protótipos',
        'Liderança de equipa interna de desenvolvimento com metodologia Scrum',
        'Desenvolvimento do Devocional ACQS — plataforma full-stack com OTP, painel admin e gestão de assinantes, substituindo a distribuição manual via WhatsApp',
        'Optimização do blog institucional da ACQS em UI, performance e funcionalidades',
        'Análise contínua de feedback para propor melhorias alinhadas às regras de negócio',
      ],
    },
    en: {
      role: 'Systems Developer & Analyst',
      company: 'A Cruz Que Salva',
      type: 'Volunteer',
      description:
        "Responsible for the full development lifecycle of the organisation's digital products — from requirements gathering to delivery — with the goal of digitalising processes and replacing informal channels such as WhatsApp groups.",
      achievements: [
        'Requirements gathering, technical documentation and prototype presentations',
        'Led an internal development team using Scrum methodology',
        'Built the ACQS Devotional — a full-stack platform with OTP auth, admin panel and subscriber management, replacing manual WhatsApp distribution',
        'Optimised the ACQS institutional blog in UI, performance and features',
        'Continuous feedback analysis to propose improvements aligned with business rules',
      ],
    },
    period: { start: '2026-05', end: null },
    tech: [
      'Next.js',
      'Supabase',
      'Tiptap',
      'Resend',
      'Express',
      'MongoDB',
      'Docker',
      'GitHub',
      'Scrum',
    ],
    url: 'https://acruzquesalva.org',
  },
  {
    id: 3,
    pt: {
      role: 'Técnico de TI & Operações',
      company: 'PROSOL Microcrédito',
      type: 'Contrato Temporário',
      description:
        'Responsável pelo suporte técnico e pela digitalização de processos operacionais da instituição, com desenvolvimento de ferramentas internas em Excel/VBA e suporte tecnico de primeira linha.',
      achievements: [
        'Ferramenta Excel/VBA para gestão de crédito — redução de 90% no tempo de cálculo de taxas e simulações (de 10 para 1 minuto por operação)',
        'Automatização do registo de clientes e processamento de empréstimos — redução de ~83% por caso (de 30 para 5 minutos)',
        'Substituição de relatórios manuais por sistema automático em tempo real com gráficos e backups no Google Drive',
        'Geração automática de extractos de empréstimo em PDF para entrega física e digital aos clientes',
        'Formação de 4 colaboradores da área de contabilidade na utilização das novas ferramentas',
        'Manutenção periódica de sistemas e equipamentos de TI garantindo continuidade operacional',
      ],
    },
    en: {
      role: 'IT Technician & Operations',
      company: 'PROSOL Microcrédito',
      type: 'Fixed-Term Contract',
      description:
        'Responsible for technical support and the digitalisation of operational processes, developing internal Excel/VBAs and first-line technical support.',
      achievements: [
        'Excel/VBA credit management tool — 90% reduction in rate calculation and simulation time (from 10 to 1 minute per operation)',
        'Automated client registration and loan processing — ~83% reduction per case (from 30 to 5 minutes)',
        'Replaced manual reports with a real-time automated system with charts and Google Drive backups',
        'Automatic PDF loan statement generation for physical and digital client delivery',
        'Trained 4 accounting staff on the new internal tools',
        'Periodic maintenance of IT systems and equipment ensuring operational continuity',
      ],
    },
    period: { start: '2026-03', end: '2026-07' },
    tech: ['Excel', 'VBA', 'Google Drive', 'First-Line Support'],
  },
];
