import React, { type ReactElement } from 'react';
import { FaArrowAltCircleDown } from 'react-icons/fa';
import {
  FiCode,
  FiLayers,
  FiBox,
  FiCloud,
  FiTool,
  FiBarChart2,
  FiDatabase,
} from 'react-icons/fi';

const iconClassName = 'h-5 w-5 text-blue-600 dark:text-teal-300';

const createIcon = (Icon: React.ElementType) =>
  React.createElement(Icon, { className: iconClassName });

export interface Skill {
  name: string;
  icon?: ReactElement | string;
  level?: number; // 1-5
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
      { name: 'MySQL', level: 5 },
      { name: 'PostgreSQL', level: 4 },
      { name: 'MongoDB', level: 3 },
      { name: 'Supabase DB', level: 4 },
    ],
  },
  frameworks: {
    pt: { label: 'Frameworks', description: 'Estruturas que uso no dia a dia' },
    en: { label: 'Frameworks', description: 'Structures I use daily' },
    icon: createIcon(FiLayers) as ReactElement,
    skills: [
      { name: 'React', level: 5 },
      { name: 'Next.js', level: 4 },
      { name: 'Tailwind CSS', level: 5 },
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
    icon: React.createElement(FiCloud, {
      className: 'h-5 w-5 text-blue-600 dark:text-teal-300',
    }) as ReactElement,
    skills: [
      { name: 'Vite', level: 5 },
      { name: 'Webpack', level: 3 },
      { name: 'Babel', level: 3 },
      { name: 'npm', level: 5 },
    ],
  },
  devops: {
    pt: { label: 'DevOps & Cloud', description: 'Infraestrutura e deploys' },
    en: {
      label: 'DevOps & Cloud',
      description: 'Infrastructure and deployments',
    },
    icon: React.createElement(FiCloud, {
      className: 'h-5 w-5 text-blue-600 dark:text-teal-300',
    }) as ReactElement,
    skills: [
      { name: 'Git', level: 5 },
      { name: 'GitHub', level: 5 },
      { name: 'Docker', level: 3 },
      { name: 'Railway', level: 3 },
      { name: 'Vercel', level: 4 },
      { name: 'Supabase', level: 4 },
    ],
  },
  infra: {
    pt: {
      label: 'Infra & Sistemas',
      description: 'Servidores, sistemas operativos e cloud',
    },
    en: {
      label: 'Infra & Systems',
      description: 'Servers, operating systems and cloud',
    },
    icon: React.createElement(FiCloud, {
      className: 'h-5 w-5 text-blue-600 dark:text-teal-300',
    }) as ReactElement,
    skills: [
      { name: 'Linux', level: 4 },
      { name: 'MacOS', level: 4 },
      { name: 'WSL', level: 3 },
      { name: 'Nginx', level: 3 },
      { name: 'GCP', level: 2 },
      { name: 'Google Analytics', level: 3 },
      { name: 'Loki', level: 2 },
    ],
  },

  // Nova categoria
  practices: {
    pt: {
      label: 'Arquitetura & Práticas',
      description: 'Princípios e padrões de engenharia de software',
    },
    en: {
      label: 'Architecture & Practices',
      description: 'Software engineering principles and patterns',
    },
    icon: createIcon(FaArrowAltCircleDown) as ReactElement,
    skills: [
      { name: 'Clean Code', level: 4 },
      { name: 'Design Patterns', level: 3 },
      { name: 'TDD', level: 3 },
      { name: 'API RESTful', level: 5 },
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
    icon: React.createElement(FiCloud, {
      className: 'h-5 w-5 text-blue-600 dark:text-teal-300',
    }) as ReactElement,
    skills: [
      { name: 'StarUML', level: 4 },
      { name: 'Swagger', level: 3 },
      { name: 'Canva', level: 4 },
    ],
  },
  tools: {
    pt: { label: 'Ferramentas', description: 'Ambiente e produtividade' },
    en: { label: 'Tools', description: 'Environment and productivity' },
    icon: createIcon(FiTool) as ReactElement,
    skills: [
      { name: 'VS Code', level: 5 },
      { name: 'Figma', level: 3 },
      { name: 'Postman', level: 4 },
      { name: 'DDEV', level: 3 },
      { name: 'MySQL Workbench', level: 4 },
      { name: 'phpMyAdmin', level: 4 },
    ],
  },
  office: {
    pt: { label: 'Excel & VBA', description: 'Automação e análise de dados' },
    en: { label: 'Excel & VBA', description: 'Automation and data analysis' },
    icon: createIcon(FiBarChart2) as ReactElement,
    skills: [
      { name: 'Excel Avançado', level: 5 },
      { name: 'VBA Macros', level: 4 },
      { name: 'Power Query', level: 3 },
      { name: 'Tabelas Dinâmicas', level: 5 },
      { name: 'Fórmulas Complexas', level: 5 },
    ],
  },
};
