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
    institution: 'Universidade Joaquim Chissano',
    field: 'Engenharia em Tecnologias & Sistemas de Informação',
    description:
      'Curso de quatro anos, especializado em Engenharia de Software. Currículo centrado em algoritmos e estruturas de dados, engenharia de requisitos, arquitectura de software, bases de dados relacionais e não-relacionais, redes de computadores, qualidade e testes de software, e gestão de projectos. Trabalho de conclusão de curso com foco em desenvolvimento web.',
  },
  en: {
    degree: "Bachelor's Degree",
    institution: 'Joaquim Chissano University',
    field: 'Engineering in Information Technologies & Systems',
    description:
      'Four-year degree, specialised in Software Engineering. Curriculum centred on algorithms and data structures, requirements engineering, software architecture, relational and non-relational databases, computer networks, software quality and testing, and project management. Final dissertation focused on web development.',
  },
  period: { start: '2022-02', end: null },
  status: 'finalist',
  url: 'https://ujc.ac.mz',
},
];

export const courses: CourseItem[] = [
  {
    id: 1,
    icon: './logos/1.png',
    pt: {
      title:
        'Javascript & TypeScript - Front-end e back-end (Full Stack) - Node, Express, noSQL, React, hooks, Redux, Design Patterns',
      provider: 'Udemy',
      description:
        'Desenvolvimento moderno com React 18, Next.js 14, TypeScript e Tailwind CSS.',
    },
    en: {
      title:
        'Javascript & TypeScript - Front-end and back-end (Full Stack) - Node, Express, noSQL, React, hooks, Redux, Design Patterns',
      provider: 'Udemy',
      description:
        'Modern development with React 18, Next.js 14, TypeScript and Tailwind CSS.',
    },
    status: 'completed',
    tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    url: 'https://udemy.com',
  },
  {
    id: 2,
    icon: './logos/2.png',
    pt: {
      title: 'Planeamento & Gestao de Projectos',
      provider: 'Udemy',
      description:
        'APIs RESTful com Node.js, Express, autenticação JWT e integração com bases de dados.',
    },
    en: {
      title: 'Projects Management & Planning',
      provider: 'Udemy',
      description:
        'RESTful APIs with Node.js, Express, JWT authentication and database integration.',
    },
    status: 'in-progress',
    tech: ['Node.js', 'Express', 'JWT', 'MySQL'],
    url: 'https://udemy.com',
  },
  {
    id: 3,
    icon: './logos/1.png',
    pt: {
      title: 'Diploma Executivo em UI/UX Design',
      provider: 'UniAthena',
      description:
        'Containerização de aplicações, orquestração com Kubernetes e deploy em cloud.',
    },
    en: {
      title: 'Executive Diploma in UI/UX Design',
      provider: 'UniAthena',
      description:
        'Application containerization, Kubernetes orchestration and cloud deployment.',
    },
    status: 'in-progress',
    tech: ['Docker', 'Kubernetes', 'GCP'],
    url: 'https://uniathena.com',
  },
  {
    id: 4,
    icon: './logos/1.png',
    pt: {
      title: 'CCNA: Introdução à Redes',
      provider: 'Cisco Networking Academy',
      description:
        'Containerização de aplicações, orquestração com Kubernetes e deploy em cloud.',
    },
    en: {
      title: 'CCNA: Introduction to Networks',
      provider: 'Cisco Networking Academy',
      description:
        'Application containerization, Kubernetes orchestration and cloud deployment.',
    },
    status: 'in-progress',
    tech: ['Docker', 'Kubernetes', 'GCP'],
    url: 'https://www.netacad.com/courses/networking/ccna-introduction-networks',
  },
];
