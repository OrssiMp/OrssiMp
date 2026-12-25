import type { PortfolioStoreData, Project, SkillDomain, SkillItem, SocialLink, TimelineItem } from "../types/portfolio.ts";
import { experienceList } from "./experience.ts";
import { profile } from "./profile.ts";
import { projectsList } from "./projects.ts";
import { skillDomains, skillsList } from "./skills.ts";

const STORE_KEY = "orssimp-portfolio-data-v2";

function cloneDefaults(): PortfolioStoreData {
  return {
    socialLinks: JSON.parse(JSON.stringify(profile.socialLinks)) as SocialLink[],
    skillDomains: JSON.parse(JSON.stringify(skillDomains)) as SkillDomain[],
    skills: JSON.parse(JSON.stringify(skillsList)) as SkillItem[],
    experience: JSON.parse(JSON.stringify(experienceList)) as TimelineItem[],
    projects: JSON.parse(JSON.stringify(projectsList)) as Project[],
  };
}

export function loadPortfolioData(): PortfolioStoreData {
  const defaults = cloneDefaults();
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PortfolioStoreData>;
    return {
      socialLinks: Array.isArray(parsed.socialLinks) ? parsed.socialLinks : defaults.socialLinks,
      skillDomains: Array.isArray(parsed.skillDomains) ? parsed.skillDomains : defaults.skillDomains,
      skills: Array.isArray(parsed.skills) ? parsed.skills : defaults.skills,
      experience: Array.isArray(parsed.experience) ? parsed.experience : defaults.experience,
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
    };
  } catch {
    return defaults;
  }
}

export function savePortfolioData(data: PortfolioStoreData): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch {
    // Stockage local indisponible
  }
}

export function resetPortfolioData(): PortfolioStoreData {
  try {
    localStorage.removeItem(STORE_KEY);
  } catch {
    // Stockage local indisponible
  }
  return cloneDefaults();
}

export function getProjectPreviewUrl(project: Project): string | null {
  if (project.coverImage && project.coverImage.trim()) {
    return project.coverImage.trim();
  }
  if (project.faviconUrl && project.faviconUrl.trim()) {
    return project.faviconUrl.trim();
  }
  if (project.demoUrl && project.demoUrl.trim()) {
    try {
      const url = new URL(project.demoUrl.trim());
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(url.hostname)}&sz=128`;
    } catch {
      return null;
    }
  }
  return null;
}
