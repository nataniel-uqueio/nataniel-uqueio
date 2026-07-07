export type FormationStatus = 'completed' | 'in-progress' | 'finalist';

export interface AcademicItem {
  id: number;
  pt: {
    degree: string;
    institution: string;
    field: string;
    description: string;
  };
  en: {
    degree: string;
    institution: string;
    field: string;
    description: string;
  };
  period: { start: string; end: string | null };
  status: FormationStatus;
  url?: string;
}

export interface CourseItem {
  id: number;
  icon: string;
  pt: { title: string; provider: string; description: string };
  en: { title: string; provider: string; description: string };
  status: FormationStatus;
  url?: string;
  tech: string[];
}

export const academics: AcademicItem[] = [
  {
    id: 1,
    pt: {
      degree: 'Licenciatura',
      institution: 'Universidade Mussa Bin Bique',
      field: 'Informática e Gestão',
      description:
        'Formação em sistemas de informação, desenvolvimento de software, bases de dados e gestão de projetos tecnológicos, com foco no mercado moçambicano.',
    },
    en: {
      degree: "Bachelor's Degree",
      institution: 'Mussa Bin Bique University',
      field: 'Computer Science & Management',
      description:
        'Training in information systems, software development, databases and technology project management, focused on the Mozambican market.',
    },
    period: { start: '2021-03', end: '2025-12' },
    status: 'finalist',
    url: 'https://umbb.ac.mz',
  },
];

export const courses: CourseItem[] = [
  {
    id: 1,
    icon:'./logos/1.png',
    pt: {
      title: 'React & Next.js — Completo',
      provider: 'Udemy',
      description: 'Desenvolvimento moderno com React 18, Next.js 14, TypeScript e Tailwind CSS.',
    },
    en: {
      title: 'React & Next.js — Complete',
      provider: 'Udemy',
      description: 'Modern development with React 18, Next.js 14, TypeScript and Tailwind CSS.',
    },
    status: 'completed',
    tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    url: 'https://udemy.com',
  },
  {
    id: 2,
    icon:'./logos/2.png',
    pt: {
      title: 'Node.js — Do Zero ao Avançado',
      provider: 'Udemy',
      description: 'APIs RESTful com Node.js, Express, autenticação JWT e integração com bases de dados.',
    },
    en: {
      title: 'Node.js — Zero to Advanced',
      provider: 'Udemy',
      description: 'RESTful APIs with Node.js, Express, JWT authentication and database integration.',
    },
    status: 'completed',
    tech: ['Node.js', 'Express', 'JWT', 'MySQL'],
    url: 'https://udemy.com',
  },
  {
    id: 3,
    icon:'./logos/1.png',
    pt: {
      title: 'Docker & Kubernetes',
      provider: 'Udemy',
      description: 'Containerização de aplicações, orquestração com Kubernetes e deploy em cloud.',
    },
    en: {
      title: 'Docker & Kubernetes',
      provider: 'Udemy',
      description: 'Application containerization, Kubernetes orchestration and cloud deployment.',
    },
    status: 'in-progress',
    tech: ['Docker', 'Kubernetes', 'GCP'],
    url: 'https://udemy.com',
  },
  {
    id: 4,
    icon:'./logos/1.png',
    pt: {
      title: 'Diploma em Gestão de Projectos',
      provider: 'UniAthena',
      description: 'Metodologias de gestão de projectos, planeamento, controlo e liderança de equipas.',
    },
    en: {
      title: 'Diploma in Project Management',
      provider: 'UniAthena',
      description: 'Project management methodologies, planning, control and team leadership.',
    },
    status: 'completed',
    tech: ['PMBOK', 'Agile', 'Scrum'],
    url: 'https://uniathena.com',
  },
  {
    id: 5,
    icon:'./logos/ujc.png',
    pt: {
      title: 'Diploma em Business Analytics',
      provider: 'UniAthena',
      description: 'Análise de dados empresariais, visualização e tomada de decisão baseada em dados.',
    },
    en: {
      title: 'Diploma in Business Analytics',
      provider: 'UniAthena',
      description: 'Business data analysis, visualization and data-driven decision making.',
    },
    status: 'in-progress',
    tech: ['Excel', 'Power Query', 'Analytics'],
    url: 'https://uniathena.com',
  },
];