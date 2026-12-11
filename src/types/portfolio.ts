export type ProjectCategory = 'Mobile App' | 'Web Application' | 'Academic Project';

export interface Project {
  id: string;
  title: string;
  description: string;
  features: string[];
  techStack: string[];
  category: ProjectCategory;
  featured: boolean;
  thumbnailLabel: string;
  thumbnailIcon: 'shield' | 'newspaper' | 'home';
  imageUrl?: string;
  liveUrl?: string;
  repoUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  platform: 'github' | 'linkedin' | 'facebook' | 'tiktok' | 'email' | 'website';
}

export interface ProfileInfo {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  subheadline: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  degree: string;
  university: string;
  bio: string[];
  highlights: {
    label: string;
    value: string;
  }[];
  socials: SocialLink[];
}

export interface InterestItem {
  id: string;
  title: string;
  icon: 'code' | 'smartphone' | 'shield' | 'network' | 'radio';
}

export interface LanguageItem {
  name: string;
  proficiency?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  duration?: string;
  status?: string;
  title: string;
  organization: string;
  college?: string;
  faculty?: string;
  location: string;
  type: 'education' | 'experience';
  summary?: string;
  details: string[];
}
