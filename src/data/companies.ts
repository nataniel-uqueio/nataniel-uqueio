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
    url: 'https://acruzquesalva.org',
    pt: { label: 'Associação ACQS' },
    en: { label: 'ACQS Association' },
  },
  {
    name: 'UJC',
    logo: '/logos/ujc.png',
    url: 'https://ujc.ac.mz',
    pt: { label: 'Universidade Joaquim Chissano' },
    en: { label: 'Joaquim Chissano University' },
  },
  {
    name: 'Tsibila',
    logo: '/logos/3.png',
    url: 'https://example.com',
    pt: { label: 'Tsibila Consultoria & Serviços' },
    en: { label: 'Tsibila Consultory & Services' },
  },
  {
    name: 'PROSOL',
    logo: '/logos/1.png',
    url: 'https://example.com',
    pt: { label: 'Prosol Microcrédito' },
    en: { label: 'Prosol Microcredit' },
  },
  {
    name: 'CEDV',
    logo: '/logos/1.png',
    url: 'https://example.com',
    pt: { label: 'Central dos Visionários' },
    en: { label: 'Visionaires Central' },
  },
];
