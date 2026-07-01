export interface Company {
  name: string;
  logo: string;
  url: string;
  pt: { label: string };
  en: { label: string };
}

export const companies: Company[] = [
  {
    name: 'ACQS',
    logo: '/logos/1.png',
    url: 'https://acqs.org',
    pt: { label: 'Associação ACQS' },
    en: { label: 'ACQS Association' },
  },
  {
    name: 'UniBlog',
    logo: '/logos/2.png',
    url: 'https://uniblog.co.mz',
    pt: { label: 'UniBlog Moçambique' },
    en: { label: 'UniBlog Mozambique' },
  },
  {
    name: 'M4C',
    logo: '/logos/2.png',
    url: 'https://example.com',
    pt: { label: 'M4C' },
    en: { label: 'M4C' },
  },
  {
    name: 'Nexus',
    logo: '/logos/1.png',
    url: 'https://example.com',
    pt: { label: 'Nexus' },
    en: { label: 'Nexus' },
  },
  // Adicione mais conforme fizer upload dos logos
];
