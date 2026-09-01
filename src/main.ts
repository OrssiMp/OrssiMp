import { initSkillsToggle } from "./skills";
import "./style.css";
import "./style.css";
import { renderProjects } from "./projects";

// Dictionnaire de traductions embarqué pour éviter les erreurs de requêtes externes (fetch)
const dictionary: Record<string, Record<string, any>> = {
  fr: {
    brand: "Orssi Mp.",
    nav: { work: "Work", about: "About", contact: "Contact", talk: "Let's Talk" },
    hero: {
      title: "Concevoir des expériences numériques d'exception.",
      subtitle: "Direction artistique, design d'interface et expériences interactives conçues avec précision pour des marques ambitieuses cherchant l'élégance et la clarté.",
      cta: "Voir mon travail"
    },
    work: { title: "Projets Sélectionnés" },
    about: {
      title: "L'Art de la Clarté",
      p1: "Je suis un designer basé à Paris, spécialisé dans la création d'interfaces épurées et d'identités visuelles fortes. Mon approche repose sur le minimalisme stratégique : enlever l'inutile pour laisser l'essentiel respirer.",
      p2: "Avec plus de 10 ans d'expérience, j'accompagne des marques de luxe, des institutions culturelles et des startups innovantes pour traduire leur vision en expériences numériques mémorables et durables.",
      tags: ["Direction Artistique", "UI/UX Design", "Design System"]
    },
    contact: {
      title: "Travaillons ensemble.",
      subtitle: "Vous avez un projet ambitieux en tête ? Discutons de la manière dont nous pouvons collaborer pour créer quelque chose d'exceptionnel."
    },
    footer: { rights: "© 2026 Orssi Mp. Tous droits réservés." }
  },
  en: {
    brand: "Orssi Mp.",
    nav: { work: "Work", about: "About", contact: "Contact", talk: "Let's Talk" },
    hero: {
      title: "Crafting exceptional digital experiences.",
      subtitle: "Art direction, interface design, and interactive experiences engineered with precision for ambitious brands seeking elegance and clarity.",
      cta: "View My Work"
    },
    work: { title: "Selected Work" },
    about: {
      title: "The Art of Clarity",
      p1: "I am a Paris-based designer specializing in crafting clean interfaces and strong visual identities. My approach centers on strategic minimalism: removing the unnecessary to let the essential breathe.",
      p2: "With over 10 years of experience, I guide luxury brands, cultural institutions, and innovative startups to transform their vision into memorable digital experiences.",
      tags: ["Art Direction", "UI/UX Design", "Design System"]
    },
    contact: {
      title: "Let's work together.",
      subtitle: "Have an ambitious project in mind? Let's discuss how we can collaborate to create something extraordinary."
    },
    footer: { rights: "© 2026 Orssi Mp. All rights reserved." }
  }
};

let currentLang = 'fr';

function getValueByPath(obj: any, path: string): string | undefined {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

function updateLanguage(lang: string) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const t = dictionary[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      const val = getValueByPath(t, key);
      if (val) el.textContent = val;
    }
  });

  const tagsContainer = document.getElementById('about-tags');
  if (tagsContainer && t.about?.tags) {
    tagsContainer.innerHTML = t.about.tags
      .map((tag: string) => `<span class="p-2 rounded-none text-[10px] uppercase badge badge-neutral">${tag}</span>`)
      .join('');
  }
}

function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeIcon) {
    themeIcon.textContent = savedTheme === 'dark' ? 'light_mode' : 'dark_mode';
  }

  themeToggleBtn?.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    if (themeIcon) {
      themeIcon.textContent = newTheme === 'dark' ? 'light_mode' : 'dark_mode';
    }
  });
}

function initI18n() {
  const langToggleBtn = document.getElementById('lang-toggle');

  langToggleBtn?.addEventListener('click', () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    updateLanguage(newLang);
  });

  updateLanguage(currentLang);
}



// ... vos fonctions d'initialisation de thème et de langue existantes ...

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initI18n();
  renderProjects();
  initSkillsToggle(); // Initialisation des compétences
});