// ============================================================
// Portfolio Type Definitions
// ============================================================

/** Navigation link item */
export interface NavItem {
  label: string;
  href: string;
}

/** Social media link */
export interface SocialLink {
  name: string;
  url: string;
  icon: string; // Lucide icon name
}

/** Personal information */
export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  location: string;
  resumeUrl: string;
  profileImage: string;
  aboutImage: string;
  socials: SocialLink[];
}

/** Skill category */
export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Languages"
  | "Tools"
  | "Cloud";

/** Individual skill */
export interface Skill {
  name: string;
  icon: string;
  category: SkillCategory;
  proficiency: number; // 0-100
}

/** Technology badge for projects */
export interface TechBadge {
  name: string;
  color: string;
}

/** Project data */
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  challenges: string;
  image: string;
  techStack: TechBadge[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

/** Timeline item type */
export type TimelineType =
  | "internship"
  | "education"
  | "certification"
  | "goal";

/** Experience timeline item */
export interface TimelineItem {
  id: string;
  type: TimelineType;
  title: string;
  organization: string;
  date: string;
  description: string;
  icon: string;
  skills?: string[];
}

/** Achievement statistic */
export interface Achievement {
  id: string;
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

/** Specialty card (About section) */
export interface SpecialtyCard {
  title: string;
  description: string;
  icon: string;
  technologies: string[];
}

/** Contact form data */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Command palette action */
export interface CommandAction {
  id: string;
  label: string;
  icon: string;
  action: () => void;
  keywords?: string[];
  group: string;
}
