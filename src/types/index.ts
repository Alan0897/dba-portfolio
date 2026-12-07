export interface ProfileHighlight {
  icon: string;
  title: string;
  desc: string;
}

export interface ProfileMetric {
  label: string;
  value: string;
}

export interface ProfileStatusItem {
  color: 'green' | 'blue' | 'purple';
  text: string;
}

export interface Profile {
  name: string;
  title: string;
  description: string;
  avatar: string;
  email: string;
  location: string;
  availabilityBadge: string;
  social: SocialLink[];
  resumeUrl?: string;
  highlights: ProfileHighlight[];
  metrics: ProfileMetric[];
  statusItems: ProfileStatusItem[];
}

export interface SocialLink {
  platform: 'github' | 'linkedin' | 'twitter' | 'email' | 'website' | 'medium' | 'youtube';
  url: string;
  label?: string;
  handle?: string;
}

export type ProjectCategory =
  | 'ha-dr'
  | 'tuning'
  | 'migration'
  | 'automation'
  | 'cloud-db'
  | 'other';

export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  images?: string[];
  tags: string[];
  techStack: string[];
  category: ProjectCategory;
  status: 'completed' | 'in-progress' | 'archived';
  featured: boolean;
  links: ProjectLink[];
  startDate: string;
  endDate?: string;
  impact?: string;
}

export interface ProjectLink {
  type: 'github' | 'demo' | 'website' | 'doc' | 'notion' | 'other';
  url: string;
  label?: string;
}

export type SkillCategory =
  | 'rdbms'
  | 'nosql'
  | 'ha-dr'
  | 'monitoring'
  | 'cloud'
  | 'automation';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  icon?: string;
  yearsOfExperience?: number;
}

export interface Experience {
  id: string;
  type: 'work' | 'education' | 'project' | 'certification' | 'volunteer';
  title: string;
  company: string;
  location: string;
  description: string[];
  startDate: string;
  endDate?: string;
  current: boolean;
  skills: string[];
  links?: ProjectLink[];
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface ContactConfig {
  formAction: string;
  faqs: FAQItem[];
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SEOConfig {
  title: string;
  description: string;
  ogImage: string;
  url: string;
  type: 'website' | 'article';
}
