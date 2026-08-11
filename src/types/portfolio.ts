export interface SocialLink {
  platform: string;
  url: string;
  iconName: 'Github' | 'Linkedin' | 'Mail' | 'Twitter' | 'FileText';
  label: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  bio: string[];
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  availabilityStatus: string;
  capabilities: {
    title: string;
    description: string;
    technologies: string[];
  }[];
}

export type SkillCategory =
  'backend' | 'databases' | 'messaging' | 'auth' | 'cloud' | 'devops' | 'tools';

export interface Skill {
  name: string;
  category: SkillCategory;
  highlighted?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyType?: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Contract' | 'Part-time' | 'Internship';
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface SelectedWork {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  impact: string;
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  category:
    | 'Microservices'
    | 'Distributed Systems'
    | 'Database / Cache'
    | 'API Gateway'
    | 'DevOps / Tooling';
  featured: boolean;
  architectureHighlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  metrics?: string;
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
  gpaOrHonors?: string;
  coursesOrHighlights: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  verifyUrl?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
