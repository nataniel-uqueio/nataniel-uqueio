export interface Skill {
  name: string;
  icon?: string;
  level?: number; // 1-5
}

export interface SkillCategory {
  pt: { label: string; description: string };
  en: { label: string; description: string };
  icon: string;
  skills: Skill[];
}

export const skillCategories: Record<string, SkillCategory> = {
  languages: {
    pt: { label: 'Linguagens', description: 'Fundação do meu stack' },
    en: { label: 'Languages', description: 'Foundation of my stack' },
    icon: '{ }',
    skills: [
      { name: 'TypeScript', level: 4 },
      { name: 'JavaScript', level: 5 },
      { name: 'PHP', level: 4 },
      { name: 'HTML5', level: 5 },
      { name: 'CSS3', level: 5 },
      { name: 'SQL', level: 4 },
    ],
  },
  frameworks: {
    pt: { label: 'Frameworks', description: 'Estruturas que uso no dia a dia' },
    en: { label: 'Frameworks', description: 'Structures I use daily' },
    icon: '⚡',
    skills: [
      { name: 'React', level: 5 },
      { name: 'Next.js', level: 4 },
      { name: 'Tailwind CSS', level: 5 },
      { name: 'Bootstrap', level: 4 },
    ],
  },
  libraries: {
    pt: { label: 'Bibliotecas', description: 'Ferramentas que aceleram o desenvolvimento' },
    en: { label: 'Libraries', description: 'Tools that speed up development' },
    icon: '📦',
    skills: [
      { name: 'Framer Motion', level: 4 },
      { name: 'Tiptap', level: 3 },
      { name: 'Supabase JS', level: 4 },
      { name: 'Resend', level: 3 },
      { name: 'Zod', level: 3 },
      { name: 'React Hook Form', level: 4 },
      { name: 'clsx', level: 5 },
      { name: 'shadcn/ui', level: 4 },
    ],
  },
  devops: {
    pt: { label: 'DevOps & Cloud', description: 'Infraestrutura e deploys' },
    en: { label: 'DevOps & Cloud', description: 'Infrastructure and deployments' },
    icon: '☁️',
    skills: [
      { name: 'Git', level: 5 },
      { name: 'GitHub', level: 5 },
      { name: 'Docker', level: 3 },
      { name: 'Railway', level: 3 },
      { name: 'Vercel', level: 4 },
      { name: 'Supabase', level: 4 },
    ],
  },
  tools: {
    pt: { label: 'Ferramentas', description: 'Ambiente e produtividade' },
    en: { label: 'Tools', description: 'Environment and productivity' },
    icon: '🛠️',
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
    icon: '📊',
    skills: [
      { name: 'Excel Avançado', level: 5 },
      { name: 'VBA Macros', level: 4 },
      { name: 'Power Query', level: 3 },
      { name: 'Tabelas Dinâmicas', level: 5 },
      { name: 'Fórmulas Complexas', level: 5 },
    ],
  },
  databases: {
    pt: { label: 'Bases de Dados', description: 'Armazenamento e gestão de dados' },
    en: { label: 'Databases', description: 'Data storage and management' },
    icon: '🗄️',
    skills: [
      { name: 'MySQL', level: 5 },
      { name: 'PostgreSQL', level: 4 },
      { name: 'MongoDB', level: 3 },
      { name: 'Supabase DB', level: 4 },
    ],
  },
};