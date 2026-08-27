// ============================================================
// Global Types for Portfolio Website
// ============================================================

export interface Profile {
  name: {
    vi: string;
    en: string;
    ja: string;
  };
  tagline: {
    vi: string;
    en: string;
    ja: string;
  };
  bio: {
    vi: string;
    en: string;
    ja: string;
  };
  role: string;
  avatar: string;
  location: string;
  yearsOfExperience: number;
  email: string;
  github: string;
  linkedin?: string;
  website?: string;
  cvUrl?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
  color?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  description: {
    vi: string;
    en: string;
    ja: string;
  };
  thumbnail?: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: number;
  stars?: number;
  forks?: number;
  language?: string;
}

export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  role: {
    vi: string;
    en: string;
    ja: string;
  };
  description: {
    vi: string[];
    en: string[];
    ja: string[];
  };
  startDate: string;
  endDate: string | 'present';
  location: string;
  type: 'full-time' | 'part-time' | 'freelance' | 'internship';
  technologies: string[];
}

export interface Education {
  id: string;
  school: string;
  schoolUrl?: string;
  degree: {
    vi: string;
    en: string;
    ja: string;
  };
  field: {
    vi: string;
    en: string;
    ja: string;
  };
  startDate: string;
  endDate: string;
  gpa?: string;
  achievements?: {
    vi: string[];
    en: string[];
    ja: string[];
  };
}

export type Locale = 'vi' | 'en' | 'ja';
export type Theme = 'light' | 'dark' | 'system';
