import type { SkillDomain, SkillItem } from "../types/portfolio.ts";

export const skillDomains: SkillDomain[] = [
  {
    id: "frontend",
    index: "01",
    label: {
      fr: "Développement Frontend",
      en: "Frontend Development",
    },
    description: {
      fr: "Interfaces web structurées, réactives et maintenables.",
      en: "Structured, responsive, and maintainable web interfaces.",
    },
  },
  {
    id: "backend",
    index: "02",
    label: {
      fr: "Développement Backend",
      en: "Backend Development",
    },
    description: {
      fr: "Logique métier, API et accès aux données.",
      en: "Business logic, APIs, and data access.",
    },
  },
  {
    id: "mobile",
    index: "03",
    label: {
      fr: "Développement Mobile",
      en: "Mobile Development",
    },
    description: {
      fr: "Applications mobiles multiplateformes.",
      en: "Cross-platform mobile applications.",
    },
  },
  {
    id: "databases",
    index: "04",
    label: {
      fr: "Bases de données",
      en: "Databases",
    },
    description: {
      fr: "Modélisation et gestion des données relationnelles.",
      en: "Relational data modeling and management.",
    },
  },
  {
    id: "tools",
    index: "05",
    label: {
      fr: "Outils et environnement",
      en: "Tools & Environment",
    },
    description: {
      fr: "Gestion de version et flux de travail quotidien.",
      en: "Version control and daily development workflow.",
    },
  },
  {
    id: "interface",
    index: "06",
    label: {
      fr: "Conception d'interfaces",
      en: "Interface Design",
    },
    description: {
      fr: "Discipline complémentaire en cours d'apprentissage pour améliorer la clarté des applications.",
      en: "Complementary discipline under active learning to improve application clarity.",
    },
  },
];

/**
 * Compétences strictement issues de l'existant du dépôt, sans ajout arbitraire,
 * sans pourcentages et sans jauges artificielles.
 */
export const skillsList: SkillItem[] = [
  // Frontend — Principales
  { id: "vue", name: "Vue.js", domain: "frontend", level: "primary", iconKey: "vue" },
  { id: "nuxt", name: "Nuxt.js", domain: "frontend", level: "primary", iconKey: "nuxt" },
  { id: "html-css", name: "HTML5 / CSS3", domain: "frontend", level: "primary", iconKey: "code" },
  { id: "javascript", name: "JavaScript", domain: "frontend", level: "primary", iconKey: "js" },
  { id: "typescript", name: "TypeScript", domain: "frontend", level: "primary", iconKey: "ts" },

  // Frontend — Complémentaires
  { id: "react", name: "React", domain: "frontend", level: "complementary", iconKey: "react" },
  { id: "nextjs", name: "Next.js", domain: "frontend", level: "complementary", iconKey: "nextjs" },
  { id: "angular", name: "Angular", domain: "frontend", level: "complementary", iconKey: "angular" },

  // Backend — Principales
  { id: "laravel", name: "Laravel", domain: "backend", level: "primary", iconKey: "laravel" },
  { id: "nestjs", name: "NestJS", domain: "backend", level: "primary", iconKey: "nestjs" },
  { id: "express", name: "Express", domain: "backend", level: "primary", iconKey: "express" },
  { id: "prisma", name: "Prisma", domain: "backend", level: "primary", iconKey: "prisma" },

  // Mobile — Principales
  { id: "flutter", name: "Flutter", domain: "mobile", level: "primary", iconKey: "flutter" },
  { id: "dart", name: "Dart", domain: "mobile", level: "primary", iconKey: "dart" },

  // Bases de données — Principales
  { id: "mysql", name: "MySQL", domain: "databases", level: "primary", iconKey: "database" },

  // Outils & environnement — Principaux
  { id: "git", name: "Git", domain: "tools", level: "primary", iconKey: "git" },
  { id: "github", name: "GitHub", domain: "tools", level: "primary", iconKey: "github" },

  // Conception d'interfaces — Complémentaires (en apprentissage)
  {
    id: "ui-ux",
    name: "UI/UX Design",
    domain: "interface",
    level: "complementary",
    iconKey: "layout",
    note: { fr: "En apprentissage", en: "In progress" },
  },
  {
    id: "figma",
    name: "Figma",
    domain: "interface",
    level: "complementary",
    iconKey: "figma",
    note: { fr: "En apprentissage", en: "In progress" },
  },
];
