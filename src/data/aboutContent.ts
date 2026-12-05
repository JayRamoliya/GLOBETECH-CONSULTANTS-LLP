export type CompetencyIconKey = 'briefcase' | 'map' | 'droplets' | 'users';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  budgetHighlight?: string;
  isCurrent?: boolean;
  responsibilities: string[];
}

export interface CompetencyCategory {
  id: string;
  title: string;
  icon: CompetencyIconKey;
  accent: 'blue' | 'green';
  skills: string[];
}

export interface AchievementStat {
  id: string;
  value: string;
  label: string;
  accent: 'blue' | 'green';
}

export const ABOUT_HERO_DATA = {
  heading: 'Driving Sustainable Development Through Expertise.',
  subtitle:
    'Building resilient communities through strategic project management, water resource conservation and sustainable development.',
  backgroundImage: '/src/assets/images/about_watershed_hero_1796459826727.jpg',
  backgroundAlt:
    'Modern concrete watershed check dam and tranquil water storage reservoir surrounded by green terraced farmland',
};

export const PROFILE_DATA = {
  name: 'TEJAS SONI',
  initials: 'TS',
  designation: 'CSR & DEVELOPMENT PROFESSIONAL',
  specialization: 'WATER RESOURCES & WATERSHED MANAGEMENT',
  location: 'Rajkot, Gujarat, India',
  overviewHeading: 'Professional Overview',
  summary:
    'Development and project professional with over 6 years of experience in CSR project management, sustainable water resources management, natural resource management (NRM), and community-based infrastructure. Proven expertise in multi-crore project execution, stakeholder engagement, watershed mapping, budget management, vendor handling from tendering to completion, and cross-functional team leadership. Adept at driving measurable water-resource outcomes, including groundwater recharge, salinity mitigation, and enhanced irrigation efficiency.',
  contact: {
    phoneDisplay: '+91 86908 62075',
    phoneHref: 'tel:+918690862075',
    email: 'tejassoni48@gmail.com',
    emailHref: 'mailto:tejassoni48@gmail.com',
    linkedinDisplay: 'linkedin.com/in/tejas-soni-2931b7112',
    linkedinHref: 'https://www.linkedin.com/in/tejas-soni-2931b7112',
  },
};

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-akahi',
    role: 'Project Engineer',
    organization: 'Aga Khan Agency For Habitat India',
    period: 'August 2026 – Present',
    location: 'Anjar, Gujarat',
    budgetHighlight: 'Project Budget: ₹3 Crores',
    isCurrent: true,
    responsibilities: [
      'Leading implementation team on a consultancy basis for a CSR project funded by Hindustan Unilever Ltd. (HUL).',
      'Project Budget: ₹3 Crores.',
      'Directing sustainable water-resource and community infrastructure development initiatives.',
      'Coordinating local stakeholders and ensuring financial guidelines, quality benchmarks and milestone timelines.',
    ],
  },
  {
    id: 'exp-cspc',
    role: 'Project Officer',
    organization: 'Coastal Salinity Prevention Cell (CSPC), TATA Trusts',
    period: 'May 2023 – May 2026',
    location: 'Talaja & Ghogha, Bhavnagar, Gujarat',
    budgetHighlight: 'Total Project Budget: ₹27 Crores',
    responsibilities: [
      'Led technical and field implementation teams for corporate CSR water projects, including D-Mart-funded projects.',
      'Total Project Budget: ₹27 Crores.',
      'Managed a 3-year intervention covering 40 villages, 3,000 households and 8,000 hectares.',
      'Supervised 4 engineers, 2 supervisors and 4 community mobilizers.',
      'Coordinated 25 vendors from tendering to completion.',
      'Mapped 106 watershed and water-harvesting structures using Google Earth Pro.',
      'Created 30 McFt aggregate water storage and recharge potential.',
      'Achieved 30% groundwater table enhancement and 20% TDS reduction through coastal salinity mitigation initiatives.',
      'Improved irrigation efficiency and accelerated aquifer recharge.',
    ],
  },
  {
    id: 'exp-stemcon',
    role: 'Project Engineer',
    organization: 'Stemcon Ecoserve Pvt. Ltd.',
    period: 'December 2021 – October 2022',
    location: 'Rajkot, Gujarat',
    responsibilities: [
      'Managed infrastructure and industrial development project execution.',
      'Monitored procurement, equipment deployment and contractor performance.',
      'Ensured technical specifications, quality standards and timely project delivery.',
    ],
  },
  {
    id: 'exp-baif',
    role: 'Project Engineer',
    organization: 'BAIF Institute of Sustainable Livelihood and Development',
    period: 'August 2020 – December 2021',
    location: 'Khambhaliya, Gujarat',
    responsibilities: [
      'Led community-based rural development and natural resource management initiatives.',
      'Involved in design and execution of community infrastructure, including Vadaliya Sinhan check dam.',
      'Conducted field assessments, risk identification and stakeholder consultations.',
    ],
  },
  {
    id: 'exp-ndjoshi',
    role: 'Site Engineer',
    organization: 'N.D. Joshi Consultant',
    period: 'January 2019 – July 2020',
    location: 'Wankaner, Morbi, Gujarat',
    responsibilities: [
      'Supervised construction operations, quality assurance and site safety.',
      'Coordinated material procurement and technical design reviews.',
    ],
  },
  {
    id: 'exp-umiya',
    role: 'Site Engineer',
    organization: 'Umiya Developers',
    period: 'November 2016 – November 2018',
    location: 'Ahmedabad, Gujarat',
    responsibilities: [
      'Managed government-contractor and EPC projects.',
      'Completed judicial staff quarters (G+3), library (G+1) and Science City compound wall infrastructure.',
    ],
  },
];

export const COMPETENCIES_DATA: CompetencyCategory[] = [
  {
    id: 'comp-pm',
    title: 'Project Management',
    icon: 'briefcase',
    accent: 'blue',
    skills: [
      'Budget Management',
      'Tendering & Vendor Management',
      'Risk Mitigation',
      'P&L Compliance',
    ],
  },
  {
    id: 'comp-tech',
    title: 'Technical & Mapping',
    icon: 'map',
    accent: 'green',
    skills: [
      'Google Earth Pro Engine',
      'GIS / Spatial Mapping',
      'CAD',
      'Site Inspection & Survey',
    ],
  },
  {
    id: 'comp-water',
    title: 'Water & Watershed',
    icon: 'droplets',
    accent: 'blue',
    skills: [
      'Natural Resource Management',
      'Water Storage & Recharge',
      'Salinity Mitigation',
      'Soil & Water Conservation',
    ],
  },
  {
    id: 'comp-field',
    title: 'Field & Stakeholder Management',
    icon: 'users',
    accent: 'green',
    skills: [
      'Community Mobilization',
      'Cross-functional Leadership',
      'Participatory Rural Appraisal',
    ],
  },
];

export const ACHIEVEMENTS_DATA = {
  eyebrow: 'MEASURABLE IMPACT',
  heading: 'Key Project Achievements',
  impactSummary:
    'Delivered across a 3-year coastal CSR water intervention spanning 3,000 households and 8,000 hectares—driving a 30% groundwater table enhancement, a 20% TDS reduction through coastal salinity mitigation, accelerated aquifer recharge, and improved irrigation efficiency.',
  stats: [
    {
      id: 'stat-budget',
      value: '₹27 Crores',
      label: 'CSR Project Budget',
      accent: 'blue',
    },
    {
      id: 'stat-villages',
      value: '40',
      label: 'Villages Covered',
      accent: 'green',
    },
    {
      id: 'stat-structures',
      value: '106',
      label: 'Watershed Structures Mapped',
      accent: 'blue',
    },
    {
      id: 'stat-storage',
      value: '30 McFt',
      label: 'Water Storage & Recharge Potential',
      accent: 'green',
    },
  ] as AchievementStat[],
};

export const EDUCATION_DATA = {
  eyebrow: 'ACADEMIC FOUNDATION',
  heading: 'Education',
  degree: 'Bachelor of Engineering (B.E.) – Civil Engineering',
  institution: 'Marwadi Education Foundation Group of Institutions, Rajkot',
  graduationYear: '2016',
  percentage: '65.5%',
  image: '/src/assets/images/about_water_conservation_1796459824638.jpg',
  imageAlt:
    'Sustainable water harvesting canal and stepped stone check-dam recharge basin beside agricultural fields',
};

export const LANGUAGES_AND_INTERESTS = {
  languages: ['English', 'Hindi', 'Gujarati'],
  interests: ['Reading', 'Travelling', 'Community Development'],
};

export const ABOUT_CONNECT_DATA = {
  heading: "Let's Connect for Sustainable Development.",
  subtitle:
    'Connect directly with Tejas Soni to discuss CSR project execution, watershed conservation, salinity mitigation, and community-based water infrastructure.',
};
