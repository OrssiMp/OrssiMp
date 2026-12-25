import type { Project } from "../types/portfolio.ts";

/**
 * Source de données centralisée des projets.
 * - Tous les projets fictifs ont été supprimés.
 * - Pour ajouter un projet, ajoutez simplement un objet conforme à `Project`.
 * - Les champs `coverImage`, `images`, `period`, `demoUrl`, `githubUrl`,
 *   `challenges` et `solutions` sont facultatifs.
 * - Si ce tableau est vide, la section affiche automatiquement un état vide éditorial.
 */
export const projectsList: Project[] = [
  {
    id: "museum",
    slug: "museum",
    name: "Museum",
    shortDescription: {
      fr: "Plateforme numérique consacrée à la découverte, à l'exploration et au partage de l'art.",
      en: "Digital platform dedicated to discovering, exploring, and sharing art.",
    },
    detailedDescription: {
      fr: "Museum est un projet personnel de développement conçu pour offrir un espace numérique structuré autour des œuvres artistiques et de la découverte culturelle. L'application rassemble la consultation de fiches d'œuvres, l'organisation en collections, la gestion de favoris et des interactions communautaires autour de profils utilisateurs.",
      en: "Museum is a personal development project built to offer a structured digital space for artworks and cultural discovery. The application brings together artwork detail pages, curated collections, favorites management, and community interactions around user profiles.",
    },
    // Stack volontairement laissée vide tant que les technologies exactes ne sont pas confirmées
    // depuis le dépôt source de Museum : ajoutez-les ici dès qu'elles sont vérifiées.
    technologies: [],
    category: {
      fr: "Plateforme culturelle · Web",
      en: "Cultural Platform · Web",
    },
    status: "completed",
    demoUrl: "https://ronaldornathan.github.io/museum/#/",
    // githubUrl: "https://github.com/...", // À ajouter ultérieurement
    features: {
      fr: [
        "Découverte d'œuvres artistiques",
        "Consultation de fiches d'œuvres",
        "Organisation en collections",
        "Gestion des favoris",
        "Interactions communautaires",
        "Profils utilisateurs",
        "Parcours de découverte culturelle",
      ],
      en: [
        "Artwork discovery",
        "Detailed artwork sheets",
        "Collections browsing & organization",
        "Favorites management",
        "Community interactions",
        "User profiles",
        "Cultural discovery flow",
      ],
    },
    context: {
      fr: "Projet personnel de développement visant à concevoir une expérience de consultation culturelle claire et structurée, centrée sur la mise en valeur des œuvres et la navigation entre collections.",
      en: "Personal development project focused on building a clear, structured cultural browsing experience centered on showcasing artworks and navigating collections.",
    },
  },
];
