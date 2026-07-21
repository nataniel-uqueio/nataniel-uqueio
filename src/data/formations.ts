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
  icon: 'https://uniathena.com/lms/favicon.ico',
  pt: {
    title: 'Diploma Executivo em UI/UX Design',
    provider: 'UniAthena',
    description:
      'Princípios de design centrado no utilizador, wireframing, prototipagem, sistemas de design e usabilidade.',
  },
  en: {
    title: 'Executive Diploma in UI/UX Design',
    provider: 'UniAthena',
    description:
      'User-centred design principles, wireframing, prototyping, design systems and usability.',
  },
  status: 'in-progress',
  tech: ['Figma', 'Wireframing', 'Prototyping', 'UX Research', 'Design Systems'],
  url: 'https://uniathena.com',
},
{
  id: 4,
  icon: 'https://www.netacad.com/favicon.ico',
  pt: {
    title: 'CCNA: Introdução às Redes',
    provider: 'Cisco Networking Academy',
    description:
      'Fundamentos de redes, modelo OSI, protocolos TCP/IP, endereçamento IPv4/IPv6, switching e routing básico.',
  },
  en: {
    title: 'CCNA: Introduction to Networks',
    provider: 'Cisco Networking Academy',
    description:
      'Networking fundamentals, OSI model, TCP/IP protocols, IPv4/IPv6 addressing, basic switching and routing.',
  },
  status: 'in-progress',
  tech: ['TCP/IP', 'IPv4', 'IPv6', 'OSI Model', 'Switching', 'Routing'],
  url: 'https://www.netacad.com/courses/networking/ccna-introduction-networks',
},
];
