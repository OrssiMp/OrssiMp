export type Language = "fr" | "en";

export type Theme = "light" | "dark";

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface LocalizedList {
  fr: string[];
  en: string[];
}

export type SocialLinkId = string;

export interface SocialLink {
  id: SocialLinkId;
  label: string;
  url: string;
  username?: string;
}

export interface ProfileData {
  fullName: string;
  brand: string;
  handle: string;
  company: string;
  companyRole: LocalizedText;
  siteUrl: string;
  email: string;
  phone: string;
  phoneHref: string;
  photoPath: string;
  socialLinks: SocialLink[];
  role: LocalizedText;
  secondaryRole: LocalizedText;
  domains: LocalizedList;
}

export interface TimelineItem {
  id: string;
  period: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  stageLabel: LocalizedText;
  description: LocalizedText;
}

export type ProjectStatus = "completed" | "in-progress" | "archived";

export interface Project {
  id: string;
  slug: string;
  name: string;
  shortDescription: LocalizedText;
  detailedDescription: LocalizedText;
  coverImage?: string;
  faviconUrl?: string;
  images?: string[];
  technologies: string[];
  category: LocalizedText;
  period?: LocalizedText;
  status: ProjectStatus;
  demoUrl?: string;
  githubUrl?: string;
  features: LocalizedList;
  context: LocalizedText;
  challenges?: LocalizedText;
  solutions?: LocalizedText;
}

export type SkillDomainId = string;

export type SkillLevel = "primary" | "complementary";

export interface SkillItem {
  id: string;
  name: string;
  domain: SkillDomainId;
  level: SkillLevel;
  iconKey: string;
  note?: LocalizedText;
}

export interface SkillDomain {
  id: SkillDomainId;
  index: string;
  label: LocalizedText;
  description: LocalizedText;
}

export interface PortfolioStoreData {
  socialLinks: SocialLink[];
  skillDomains: SkillDomain[];
  skills: SkillItem[];
  experience: TimelineItem[];
  projects: Project[];
}
