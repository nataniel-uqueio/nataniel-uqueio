import React, { type ReactElement } from 'react';
import { BiBrain, BiDesktop } from 'react-icons/bi';
import { FaPencilAlt } from 'react-icons/fa';
import {
  FiCode,
  FiLayers,
  FiBox,
  FiCloud,
  FiTool,
  FiBarChart2,
  FiDatabase,
  FiSettings,
} from 'react-icons/fi';

const iconClassName = 'h-5 w-5 text-blue-600 dark:text-teal-300';

const createIcon = (Icon: React.ElementType) =>
  React.createElement(Icon, { className: iconClassName });

export interface Skill {
  name: string;
  icon?: ReactElement | string;
  level?: number; 
}

export interface SkillCategory {
  pt: { label: string; description: string };
  en: { label: string; description: string };
  icon: string | ReactElement;
  skills: Skill[];
}

export const skillCategories: Record<string, SkillCategory> = {
  languages: {
    pt: { label: 'Linguagens', description: 'Fundação do meu stack' },
    en: { label: 'Languages', description: 'Foundation of my stack' },
    icon: createIcon(FiCode) as ReactElement,
    skills: [
      { name: 'TypeScript', level: 4 },
      { name: 'JavaScript', level: 5 },
      { name: 'PHP', level: 4 },
      { name: 'Java SE', level: 3},
      { name: 'HTML5', level: 5 },
      { name: 'CSS3', level: 5 },
      { name: 'SQL', level: 4 },
    ],
  },
  databases: {
    pt: {
      label: 'Bases de Dados',
      description: 'Armazenamento e gestão de dados',
    },
    en: { label: 'Databases', description: 'Data storage and management' },
    icon: createIcon(FiDatabase) as ReactElement,
    skills: [
      { name: 'MySQL', level: 4 },
      { name: 'PostgreSQL', level: 4 },
      { name: 'MongoDB', level: 3 },
      { name: 'Supabase DB', level: 3 },
    ],
  },
  frameworks: {
    pt: { label: 'Frameworks', description: 'Estruturas que uso no dia a dia' },
    en: { label: 'Frameworks', description: 'Structures I use daily' },
    icon: createIcon(FiLayers) as ReactElement,
    skills: [
      { name: 'React', level: 5 },
      { name: 'Next.js', level: 4 },
      { name: 'Express', level: 4},
      { name: 'Springboot', level: 3},
      { name: 'Tailwind CSS', level: 4 },
      { name: 'Bootstrap', level: 4 },
    ],
  },
  libraries: {
    pt: {
      label: 'Bibliotecas',
      description: 'Ferramentas que aceleram o desenvolvimento',
    },
    en: { label: 'Libraries', description: 'Tools that speed up development' },
    icon: createIcon(FiBox) as ReactElement,
    skills: [
      { name: 'Framer Motion', level: 4 },
      { name: 'Tiptap', level: 3 },
      { name: 'Supabase JS', level: 4 },
      { name: 'Resend', level: 3 },
      { name: 'Zod', level: 3 },
      { name: 'Joi', level: 4 },
      { name: 'React Hook Form', level: 4 },
      { name: 'clsx', level: 5 },
      { name: 'shadcn/ui', level: 4 },
    ],
  },
  build: {
    pt: {
      label: 'Build Tools',
      description: 'Empacotamento, transpilação e gestão de pacotes',
    },
    en: {
      label: 'Build Tools',
      description: 'Bundling, transpiling and package management',
    },
    icon: createIcon(FiSettings) as ReactElement,
    skills: [
      { name: 'Vite', level: 3 },
      { name: 'Webpack', level: 2 },
      { name: 'Babel', level: 2 },
      { name: 'npm', level: 4 },
    ],
  },
  devops: {
    pt: { label: 'DevOps & Cloud', description: 'Infraestrutura e deploys' },
    en: {
      label: 'DevOps & Cloud',
      description: 'Infrastructure and deployments',
    },
    icon: createIcon(FiCloud) as ReactElement,
    skills: [
      { name: 'Git', level: 4 },
      { name: 'GitHub', level: 4 },
      { name: 'GitActions', level: 3},
      { name: 'Docker', level: 3 },
      { name: 'Google Cloud Plataform', level: 2 },
      { name: 'Supabase', level: 4 },
    ],
  },
  infra: {
    pt: {
      label: 'Infra & Sistemas',
      description: 'Servidores e sistemas operativos',
    },
    en: {
      label: 'Infra & Systems',
      description: 'Servers and operating systems',
    },
    icon: createIcon(BiDesktop) as ReactElement,
    skills: [
      { name: 'Linux', level: 4 },
      { name: 'MacOS', level: 3 },
      { name: 'WSL', level: 3 },
      { name: 'Nginx', level: 3 },
     
    ],
  },

  practices: {
    pt: {
      label: 'Arquitetura & Práticas',
      description: 'Princípios e padrões de engenharia de software',
    },
    en: {
      label: 'Architecture & Practices',
      description: 'Software engineering principles and patterns',
    },
    icon: createIcon(BiBrain) as ReactElement,
    skills: [
      { name: 'Clean Code', level: 4 },
      { name: 'Design Patterns', level: 3 },
      { name: 'TDD', level: 3 },
      { name: 'REST & APIs RESTful', level: 5 },
      { name: 'BPMN', level: 3 },
    ],
  },
  design_modeling: {
    pt: {
      label: 'Design & Modelagem',
      description: 'Diagramação, prototipagem e documentação',
    },
    en: {
      label: 'Design & Modeling',
      description: 'Diagramming, prototyping and documentation',
    },
    icon: createIcon(FaPencilAlt) as ReactElement,
    skills: [
      { name: 'StarUML', level: 4 },
      { name: 'Swagger', level: 3 },
      { name: 'Canva', level: 4 },
    ],
  },
  tools: {
    pt: { label: 'Ferramentas', description: 'Ambiente, produtividade e observabilidade' },
    en: { label: 'Tools', description: 'Environment, productivity and observability' },
    icon: createIcon(FiTool) as ReactElement,
    skills: [
      { name: 'VS Code', level: 5 },
      { name: 'Figma', level: 3 },
      { name: 'Postman', level: 4 },
      { name: 'MySQL Workbench', level: 4 },
      { name: 'phpMyAdmin', level: 4 },
      { name: 'Google Analytics', level: 3 },
      { name: 'Loki', level: 2 },
    ],
  },
  office: {
    pt: { label: 'Excel & VBA', description: 'Automação e análise de dados' },
    en: { label: 'Excel & VBA', description: 'Automation and data analysis' },
    icon: createIcon(FiBarChart2) as ReactElement,
    skills: [
      { name: 'Excel Avançado', level: 5 },
      { name: 'VBA Macros', level: 4 },
      { name: 'Tabelas Dinâmicas', level: 5 },
      { name: 'Fórmulas Complexas', level: 5 },
    ],
  },
};
