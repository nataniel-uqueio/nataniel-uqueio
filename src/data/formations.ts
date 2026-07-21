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
    icon: 'https://cdn.simpleicons.org/udemy/A435F0',
    pt: {
      title: 'JavaScript & TypeScript Full Stack',
      provider: 'Udemy',
      description:
        'Desenvolvimento full-stack com JS/TS moderno, React, Node.js, Express, Redux e padrões de projecto.',
    },
    en: {
      title: 'JavaScript & TypeScript Full Stack',
      provider: 'Udemy',
      description:
        'Full-stack development with modern JS/TS, React, Node.js, Express, Redux and design patterns.',
    },
    status: 'completed',
    tech: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'Redux', 'noSQL'],
    url: 'https://udemy.com',
  },
  {
    id: 2,
    icon: 'https://cdn.simpleicons.org/udemy/A435F0',
    pt: {
      title: 'Planeamento & Gestão de Projectos',
      provider: 'Udemy',
      description:
        'Metodologias de gestão de projectos, planeamento estratégico, controlo de riscos e liderança de equipas.',
    },
    en: {
      title: 'Project Management & Planning',
      provider: 'Udemy',
      description:
        'Project management methodologies, strategic planning, risk control and team leadership.',
    },
    status: 'in-progress',
    tech: ['PMBOK', 'Agile', 'Scrum', 'Risk Management',  'MS Project'],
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
