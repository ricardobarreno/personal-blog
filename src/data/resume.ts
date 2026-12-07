export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  badges?: string[];
}

export interface Education {
  degree: string;
  field: string;
  school: string;
  start: string;
  end: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Certification {
  name: string;
  badge?: string;
  url?: string;
  comingSoon?: boolean;
}

/** Work history — newest first. Shown on /work */
export const experience: Experience[] = [
  {
    role: 'Arquitecto de Soluciones Senior',
    company: 'Inetum',
    companyUrl: 'https://www.linkedin.com/company/inetum/',
    location: 'Híbrido',
    start: 'Sep 2026',
    end: 'Actualidad',
    current: true,
    summary: '',
    bullets: [ ],
    badges: ['BIAN', 'TOGAF', 'Azure'],
  },
  {
    role: 'Arquitecto de Soluciones',
    company: 'Soaint',
    companyUrl: 'https://www.linkedin.com/company/soaint/',
    location: 'Híbrido',
    start: 'Abr 2024',
    end: 'Ago 2026',
    current: false,
    summary: '',
    bullets: [],
    badges: ['ACCORD', 'Azure', 'Dynatrace'],
  },
  {
    role: 'Solution Consultant',
    company: 'Arkano Software',
    companyUrl: 'https://www.linkedin.com/company/arkano-latam/',
    location: 'Híbrido',
    start: 'Jul 2022',
    end: 'Abr 2024',
    current: false,
    summary: '',
    bullets: [],
    badges: ['Azure', 'Power Platform'],
  },
  {
    role: 'Senior Software Developer',
    company: 'Arkano Software',
    companyUrl: 'https://www.linkedin.com/company/arkano-latam/',
    location: 'Presencial',
    start: 'Mar 2019',
    end: 'Jul 2022',
    current: false,
    summary: '',
    bullets: [],
    badges: ['Azure', 'VueJS', 'C#'],
  },
  {
    role: 'Analista Desarrollador Senior',
    company: 'IP Noticias',
    companyUrl: 'https://www.linkedin.com/company/ipnoticias/',
    location: 'Presencial',
    start: 'Sep 2018',
    end: 'Mar 2019',
    current: false,
    summary: '',
    bullets: [],
    badges: ['C#', 'SQL Server'],
  },
  {
    role: 'Analista Desarrollador Senior',
    company: 'Multi Top SAC',
    companyUrl: 'https://www.linkedin.com/company/multi-top-s-a-c/',
    location: 'Presencial',
    start: 'Jul 2029',
    end: 'Sep 2018',
    current: false,
    summary: '',
    bullets: [],
    badges: ['Power Builder', 'Angular', 'C#'],
  },
  {
    role: 'Analista Programador',
    company: 'Municipalidad de Villa María del Triunfo',
    companyUrl: 'https://www.linkedin.com/company/municipalidad-distrital-de-villa-maria-del-triunfo/',
    location: 'Presencial',
    start: 'Jun 207',
    end: 'Jul 2009',
    current: false,
    summary: '',
    bullets: [],
    badges: ['Power Builder', 'SQL Server'],
  },
  {
    role: 'Programador',
    company: 'Tecnología y Sistemas',
    companyUrl: '',
    location: 'Presencial',
    start: 'Mar 2007',
    end: 'Jun 2007',
    current: false,
    summary: '',
    bullets: [],
    badges: ['VB 6.0', '.NET'],
  },
];

/** Smaller/older roles — rendered as compact rows under the main timeline */
export const earlierRoles: { role: string; company: string; start: string; end: string }[] = [
];

export const education: Education[] = [
  {
    degree: 'Ingeniería de Sistemas',
    field: 'Ingeniería',
    school: 'UPC',
    start: '2011',
    end: '2015',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Arquitectura',
    skills: ['TOGAF', 'BIAN', 'ACCORD', 'Archimate', 'C4'],
  },
  {
    title: 'Herramientas',
    skills: ['Archi', 'Draw.io', 'Structurizr'],
  },
  {
    title: 'Azure',
    skills: ['API Management', 'Azure SQL', 'Azure Functions', 'Azure Redis'],
  },
];

export const certifications: Certification[] = [
  {
    name: 'Azure Administrator Associate',
    url: 'https://learn.microsoft.com/api/credentials/share/en-us/richibarreno/4E4FB28AE8828073?sharingId=E6B076ADE14E58E9'
  },
  {
    name: 'Azure Solutions Architect Expert',
    url: 'https://learn.microsoft.com/api/credentials/share/en-us/richibarreno/EE79213A1C9C2553?sharingId=E6B076ADE14E58E9',
  },
  {
    name: 'Azure DevOps Engineer Expert',
    url: 'https://learn.microsoft.com/api/credentials/share/en-us/richibarreno/802E76DB383F8272?sharingId=E6B076ADE14E58E9',
  },
  {
    name: 'TOGAF Enterprise Architecture Foundation',
    url: '/assets/certifications/togaf-enterprise-architecture-foundation.pdf',
  },
  {
    name: 'BIAN Foundation',
    comingSoon: true,
  }
];

/** Words typed out one character at a time in the hero */
export const typingRoles = [
  'solution architect',
  'enterprise architect',
  'cloud architect',
  'coffee enthusiast',
];
