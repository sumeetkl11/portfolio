export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  techStack: string[];
  metrics: { label: string; value: string }[];
  highlights?: string[];
  liveUrl?: string;
  repoUrl?: string;
  defaultBranch?: string;
  iframeAllowed?: boolean;
  imageFallback?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  highlights?: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
  coursework?: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface CoreCompetency {
  title: string;
  description: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: string;
  credentialId?: string;
  verificationUrl?: string;
  pdfUrl?: string;
  badgeUrl?: string;
}

export interface Profile {
  name: string;
  tagline: string;
  location: string;
  phone?: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
}

export interface KatanaSkill {
  id: string;
  name: string;
  color: string;
}

export type Skill = KatanaSkill;
