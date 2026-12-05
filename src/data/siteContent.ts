export type ServiceIconKey = 'compass' | 'layers' | 'shield' | 'leaf';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  isCurrent?: boolean;
  isFuturePage?: boolean;
}

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
  note: string;
}

export interface AboutHighlight {
  id: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
  icon: ServiceIconKey;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  location: string;
  description: string;
  scopePlaceholder: string;
  image: string;
  imageAlt: string;
}

export interface WhyChoosePoint {
  id: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  designation: string;
  organization: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  sectorPlaceholder: string;
  markType: 'hex' | 'arch' | 'grid' | 'orbit' | 'pillar' | 'prism';
}

export interface InsightItem {
  id: string;
  category: string;
  datePlaceholder: string;
  readTimePlaceholder: string;
  title: string;
  excerpt: string;
  fullPlaceholderBody: string;
  visualVariant: 'elevation' | 'infrastructure' | 'sustainability';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * CENTRALIZED EDITABLE HOMEPAGE CONTENT
 * ---------------------------------------------------------------------------
 * Replace placeholder statistics, service definitions, project samples,
 * testimonials, partner logos, articles, and contact details below once
 * official company information is finalized.
 */
export const SITE_BRAND = {
  companyName: 'GLOBETECH CONSULTANTS LLP',
  logoSrc: '/assets/aistudio/edffe989-49de-4ea4-8202-8647023b69d3_fa35ea2e.jpg',
  logoAlt: 'GLOBETECH CONSULTANTS LLP official logo',
  copyright: '© 2026 GLOBETECH CONSULTANTS LLP. All Rights Reserved.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#hero', isCurrent: true },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'portfolio', label: 'Portfolio', href: '#projects' },
  { id: 'blog', label: 'Blog', href: '#insights' },
  { id: 'careers', label: 'Careers', href: '#careers', isFuturePage: true },
  { id: 'contact', label: 'Contact', href: '#contact-cta' },
];

export const HERO_CONTENT = {
  eyebrow: 'International Consulting Practice',
  headline: 'BUILDING A BETTER FUTURE.',
  subheadline:
    'Delivering professional consulting solutions through expertise, innovation and a commitment to sustainable growth.',
  primaryCta: 'EXPLORE OUR EXPERTISE',
  secondaryCta: 'CONTACT OUR TEAM',
  backgroundImage: '/src/assets/images/hero_infrastructure_architecture_1796456957285.jpg',
  backgroundAlt: 'Modern sustainable skyline and urban cable-stayed infrastructure bridge at twilight',
  metrics: [
    {
      id: 'metric-experience',
      value: '[XX]+',
      label: 'Years of Industry Experience',
      note: 'Editable company milestone placeholder',
    },
    {
      id: 'metric-projects',
      value: '[XXX]+',
      label: 'Projects Successfully Delivered',
      note: 'Editable portfolio count placeholder',
    },
    {
      id: 'metric-sectors',
      value: '[XX]+',
      label: 'Sectors & Regions Served',
      note: 'Editable geographic reach placeholder',
    },
  ] as HeroMetric[],
};

export const ABOUT_CONTENT = {
  eyebrow: 'WHO WE ARE',
  heading: 'Expertise That Drives Progress.',
  description:
    'GLOBETECH CONSULTANTS LLP is a professional consulting partnership dedicated to delivering reliable, forward-looking advisory and technical solutions. Update this introductory overview with your official founding story, core disciplines, and long-term vision for sustainable development.',
  image: '/src/assets/images/about_corporate_engineering_1796456957467.jpg',
  imageAlt: 'Consulting professionals reviewing structural plans and architectural models in a glass-walled conference studio',
  floatingCard: {
    value: '[XX]+',
    label: 'Years of Excellence',
    caption: 'Editable achievement highlight',
  },
  highlights: [
    {
      id: 'about-1',
      title: 'Structured Advisory Discipline',
      description: 'Methodical evaluation, transparent governance, and measurable outcomes across every engagement phase.',
    },
    {
      id: 'about-2',
      title: 'Innovation-Led Planning',
      description: 'Modern analytical frameworks and practical technical insight tailored to complex client mandates.',
    },
    {
      id: 'about-3',
      title: 'Commitment to Sustainable Growth',
      description: 'Responsible solutions designed for long-term resilience, efficiency, and environmental stewardship.',
    },
  ] as AboutHighlight[],
  ctaLabel: 'DISCOVER MORE',
};

export const SERVICES_CONTENT = {
  eyebrow: 'OUR SERVICES',
  heading: 'Our Expertise.',
  subheading:
    'A disciplined, client-focused consulting approach tailored to complex project environments. Service titles and descriptions below are editable placeholders ready for your official practice areas.',
  items: [
    {
      id: 'service-01',
      number: '01',
      title: 'Consulting Service Area 01',
      summary:
        'Editable placeholder description for your primary consulting offering. Outline core advisory scope, sector alignment, and technical capabilities here.',
      details:
        'This placeholder preview demonstrates how detailed scope information for Service Area 01 will appear once your official service offerings are finalized. Replace this copy in siteContent.ts with your exact methodology and regulatory standards.',
      deliverables: [
        'Editable Deliverable Placeholder A',
        'Editable Deliverable Placeholder B',
        'Editable Deliverable Placeholder C',
      ],
      icon: 'compass',
    },
    {
      id: 'service-02',
      number: '02',
      title: 'Consulting Service Area 02',
      summary:
        'Editable placeholder description covering specialized planning, engineering review, or technical feasibility mandates for commercial and public clients.',
      details:
        'Use this section to describe your second core practice area, including assessment frameworks, design coordination, and implementation governance tailored to client goals.',
      deliverables: [
        'Editable Deliverable Placeholder A',
        'Editable Deliverable Placeholder B',
        'Editable Deliverable Placeholder C',
      ],
      icon: 'layers',
    },
    {
      id: 'service-03',
      number: '03',
      title: 'Consulting Service Area 03',
      summary:
        'Editable placeholder description focused on project oversight, quality assurance, schedule control, and risk management across the project lifecycle.',
      details:
        'Replace this placeholder text with your official project management, compliance auditing, or execution oversight services once finalized.',
      deliverables: [
        'Editable Deliverable Placeholder A',
        'Editable Deliverable Placeholder B',
        'Editable Deliverable Placeholder C',
      ],
      icon: 'shield',
    },
    {
      id: 'service-04',
      number: '04',
      title: 'Consulting Service Area 04',
      summary:
        'Editable placeholder description highlighting sustainability advisory, resource optimization, and future-ready infrastructure consulting solutions.',
      details:
        'Customize this block with your official environmental, energy-efficiency, or sustainable development advisory capabilities.',
      deliverables: [
        'Editable Deliverable Placeholder A',
        'Editable Deliverable Placeholder B',
        'Editable Deliverable Placeholder C',
      ],
      icon: 'leaf',
    },
  ] as ServiceItem[],
};

export const PROJECTS_CONTENT = {
  eyebrow: 'FEATURED PORTFOLIO',
  heading: 'Projects That Reflect Our Excellence.',
  subheading:
    'The featured case entries below use editable sample layouts and imagery. Replace them with verified GLOBETECH CONSULTANTS LLP project profiles when ready.',
  ctaLabel: 'VIEW ALL PROJECTS',
  items: [
    {
      id: 'project-01',
      name: 'Sample Commercial Development',
      category: 'Commercial Sector Placeholder',
      location: 'Location Placeholder 01',
      description:
        'Editable sample summary demonstrating how key project scope, advisory role, and outcomes will be presented for commercial developments.',
      scopePlaceholder: 'Editable Scope: Feasibility, Technical Advisory & Oversight',
      image: '/src/assets/images/project_commercial_tower_1796456958375.jpg',
      imageAlt: 'Contemporary glass commercial office tower with terraced greenery balconies',
    },
    {
      id: 'project-02',
      name: 'Sample Urban Infrastructure Corridor',
      category: 'Infrastructure Placeholder',
      location: 'Location Placeholder 02',
      description:
        'Editable sample summary showcasing how major public infrastructure, mobility, or civil consulting assignments will be structured in your portfolio.',
      scopePlaceholder: 'Editable Scope: Master Planning & Engineering Review',
      image: '/src/assets/images/project_urban_infrastructure_1796456959231.jpg',
      imageAlt: 'Cable-stayed urban transit bridge and landscaped waterfront infrastructure corridor',
    },
    {
      id: 'project-03',
      name: 'Sample Sustainable Industrial Campus',
      category: 'Sustainability Placeholder',
      location: 'Location Placeholder 03',
      description:
        'Editable sample summary illustrating sustainable facility advisory, solar integration planning, and modern industrial campus development.',
      scopePlaceholder: 'Editable Scope: Sustainable Development & Facility Advisory',
      image: '/src/assets/images/project_industrial_campus_1796456960105.jpg',
      imageAlt: 'Modern architectural concrete industrial campus with rooftop solar panels and green landscape',
    },
  ] as ProjectItem[],
};

export const WHY_CHOOSE_CONTENT = {
  eyebrow: 'OUR ADVANTAGE',
  heading: 'Why Choose Globetech Consultants LLP?',
  subheading:
    'We combine disciplined consulting standards with a practical, client-first mindset to guide projects from initial assessment through lasting operational value.',
  image: '/src/assets/images/why_choose_us_consulting_1796456960575.jpg',
  imageAlt: 'Sunlit modern corporate atrium with geometric glass and steel roof canopy and indoor botanical planting',
  points: [
    {
      id: 'why-1',
      title: 'Uncompromising Professionalism & Integrity',
      description:
        'Clear communication, ethical governance, and dependable accountability at every milestone of the consulting relationship.',
    },
    {
      id: 'why-2',
      title: 'Deep Multidisciplinary Expertise',
      description:
        'Structured technical knowledge and sector-aware perspectives aligned to solve complex operational and strategic challenges.',
    },
    {
      id: 'why-3',
      title: 'Quality Standards & Practical Innovation',
      description:
        'Rigorous review processes paired with modern analytical tools to deliver resilient, future-ready recommendations.',
    },
    {
      id: 'why-4',
      title: 'Client-Focused, Sustainable Solutions',
      description:
        'Every engagement is tailored to measurable client objectives while supporting responsible, long-term sustainable growth.',
    },
  ] as WhyChoosePoint[],
};

export const TESTIMONIALS_CONTENT = {
  eyebrow: 'CLIENT PERSPECTIVES',
  heading: 'What Our Clients Say.',
  subheading:
    'Verified client endorsements will appear here once approved. Current cards display editable placeholder structures only.',
  items: [
    {
      id: 'testimonial-1',
      quote:
        'Placeholder client testimonial text describing how GLOBETECH CONSULTANTS LLP supported project clarity, professional delivery, and reliable technical coordination throughout the engagement.',
      clientName: 'Client Name Placeholder 01',
      designation: 'Designation Placeholder',
      organization: 'Organization Name Placeholder',
    },
    {
      id: 'testimonial-2',
      quote:
        'Placeholder client testimonial text highlighting responsive advisory communication, structured quality assurance, and a strong commitment to sustainable long-term outcomes.',
      clientName: 'Client Name Placeholder 02',
      designation: 'Designation Placeholder',
      organization: 'Organization Name Placeholder',
    },
    {
      id: 'testimonial-3',
      quote:
        'Placeholder client testimonial text reflecting disciplined execution, innovative problem-solving, and transparent collaboration across multidisciplinary project stakeholders.',
      clientName: 'Client Name Placeholder 03',
      designation: 'Designation Placeholder',
      organization: 'Organization Name Placeholder',
    },
  ] as TestimonialItem[],
};

export const PARTNERS_CONTENT = {
  eyebrow: 'COLLABORATIONS',
  heading: 'Our Trusted Partners.',
  subheading: 'Placeholder slots reserved for official client, institutional, and strategic partner logos.',
  items: [
    { id: 'partner-1', name: 'Partner Logo 01', sectorPlaceholder: 'Client Placeholder', markType: 'hex' },
    { id: 'partner-2', name: 'Partner Logo 02', sectorPlaceholder: 'Client Placeholder', markType: 'arch' },
    { id: 'partner-3', name: 'Partner Logo 03', sectorPlaceholder: 'Client Placeholder', markType: 'grid' },
    { id: 'partner-4', name: 'Partner Logo 04', sectorPlaceholder: 'Client Placeholder', markType: 'orbit' },
    { id: 'partner-5', name: 'Partner Logo 05', sectorPlaceholder: 'Client Placeholder', markType: 'pillar' },
    { id: 'partner-6', name: 'Partner Logo 06', sectorPlaceholder: 'Client Placeholder', markType: 'prism' },
  ] as PartnerItem[],
};

export const INSIGHTS_CONTENT = {
  eyebrow: 'KNOWLEDGE HUB',
  heading: 'Latest Insights & Updates.',
  subheading:
    'Thought leadership articles, industry briefings, and company announcements. Replace these editable sample entries with published insights.',
  ctaLabel: 'VIEW ALL ARTICLES',
  items: [
    {
      id: 'insight-01',
      category: 'Industry Perspective',
      datePlaceholder: 'Date Placeholder',
      readTimePlaceholder: 'Editable Read Time',
      title: 'Sample Insight Article 01: Planning Resilient Infrastructure for Future Growth',
      excerpt:
        'Editable article excerpt introducing key principles for structured project feasibility, lifecycle resilience, and sustainable consulting frameworks.',
      fullPlaceholderBody:
        'This modal previews how individual insight articles will display on the upcoming Blog page. Replace this editable placeholder text with your published thought leadership article, author attribution, and key takeaways.',
      visualVariant: 'elevation',
    },
    {
      id: 'insight-02',
      category: 'Advisory Briefing',
      datePlaceholder: 'Date Placeholder',
      readTimePlaceholder: 'Editable Read Time',
      title: 'Sample Insight Article 02: Balancing Quality, Compliance, and Delivery Timelines',
      excerpt:
        'Editable article excerpt examining disciplined governance, stakeholder alignment, and risk mitigation across modern consulting engagements.',
      fullPlaceholderBody:
        'This modal previews how advisory briefings will appear once your editorial content is ready. Update titles, categories, dates, and full copy directly inside src/data/siteContent.ts.',
      visualVariant: 'infrastructure',
    },
    {
      id: 'insight-03',
      category: 'Sustainability',
      datePlaceholder: 'Date Placeholder',
      readTimePlaceholder: 'Editable Read Time',
      title: 'Sample Insight Article 03: Embedding Sustainable Practices into Project Strategy',
      excerpt:
        'Editable article excerpt discussing practical approaches to resource efficiency, environmental responsibility, and measurable value creation.',
      fullPlaceholderBody:
        'Replace this editable placeholder article with verified insights from GLOBETECH CONSULTANTS LLP specialists on sustainable development and long-term operational stewardship.',
      visualVariant: 'sustainability',
    },
  ] as InsightItem[],
};

export const FAQ_CONTENT = {
  eyebrow: 'COMMON QUESTIONS',
  heading: 'Frequently Asked Questions.',
  subheading:
    'Clear answers to common inquiries about engaging GLOBETECH CONSULTANTS LLP. Update these questions and answers as needed.',
  items: [
    {
      id: 'faq-1',
      question: 'What types of consulting services does GLOBETECH CONSULTANTS LLP provide?',
      answer:
        'Editable placeholder answer: Outline your core consulting practice areas, advisory disciplines, and technical specialties here once your official service catalogue is finalized.',
    },
    {
      id: 'faq-2',
      question: 'Which industries and project sectors do you support?',
      answer:
        'Editable placeholder answer: List the commercial, infrastructure, industrial, or institutional sectors served by GLOBETECH CONSULTANTS LLP along with any regional focus areas.',
    },
    {
      id: 'faq-3',
      question: 'How does the initial consultation and engagement process work?',
      answer:
        'Editable placeholder answer: Describe your onboarding workflow—such as initial discovery discussion, scope definition, proposal review, and project kickoff milestones.',
    },
    {
      id: 'faq-4',
      question: 'How do you incorporate sustainability and quality standards into projects?',
      answer:
        'Editable placeholder answer: Explain your quality assurance framework, applicable industry standards, and how sustainable development principles guide your recommendations.',
    },
    {
      id: 'faq-5',
      question: 'Can GLOBETECH CONSULTANTS LLP support both short-term advisory and end-to-end projects?',
      answer:
        'Editable placeholder answer: Clarify your engagement models, whether focused technical assessments, periodic oversight, or comprehensive lifecycle consulting support.',
    },
    {
      id: 'faq-6',
      question: 'How can prospective clients or partners get in touch with your team?',
      answer:
        'Editable placeholder answer: Visitors can use the Get In Touch button on this page to submit project requirements, or reach your office directly via the official phone and email details in the footer.',
    },
  ] as FaqItem[],
};

export const CONTACT_CTA_CONTENT = {
  heading: "Let's Build Something Great Together.",
  subheading:
    'Have a project, requirement, or strategic initiative you would like to discuss? Connect with the GLOBETECH CONSULTANTS LLP team to explore how we can support your goals.',
  buttonLabel: 'GET IN TOUCH',
};

export const FOOTER_CONTENT = {
  intro:
    'Delivering professional consulting solutions through expertise, innovation and a commitment to sustainable growth. Update this brief footer summary with your official corporate statement.',
  contactPlaceholders: {
    address: 'Office Address Placeholder, City, Country',
    phone: '+XX (XXX) XXX-XXXX (Placeholder)',
    email: 'info@globetechconsultants.example',
    hours: 'Mon – Fri: 09:00 – 18:00 (Placeholder)',
  },
};
