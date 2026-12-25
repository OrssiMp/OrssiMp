import "./styles/main.css";
import { renderFooter } from "./components/layout/footer.ts";
import { renderHeader } from "./components/layout/header.ts";
import {
  ADMIN_PASSCODE,
  isAdminRoute,
  isAdminUnlocked,
  renderAdminDashboard,
  renderAdminLogin,
  setAdminUnlocked,
} from "./components/pages/admin.ts";
import { renderAbout } from "./components/sections/about.ts";
import { renderContact } from "./components/sections/contact.ts";
import { renderExperience } from "./components/sections/experience.ts";
import { renderHero } from "./components/sections/hero.ts";
import { renderProjectModalContent, renderProjects } from "./components/sections/projects.ts";
import { renderSkills } from "./components/sections/skills.ts";
import { renderTrainer } from "./components/sections/trainer.ts";
import { loadPortfolioData, resetPortfolioData, savePortfolioData } from "./data/store.ts";
import {
  getCurrentLanguage,
  getInitialLanguage,
  getTranslations,
  setLanguage,
} from "./i18n/index.ts";
import type { PortfolioStoreData, SkillDomainId } from "./types/portfolio.ts";
import { getCurrentTheme, initTheme, toggleTheme } from "./utils/theme.ts";

let portfolioData: PortfolioStoreData = loadPortfolioData();
let activeSkillDomain: SkillDomainId | "all" = "all";
let lastFocusedElement: HTMLElement | null = null;
let adminNotice = "";
let adminLoginError = "";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || `item-${Date.now()}`;
}

function renderApp(): void {
  const root = document.getElementById("app");
  if (!root) return;

  if (isAdminRoute()) {
    root.innerHTML = isAdminUnlocked()
      ? renderAdminDashboard(portfolioData, adminNotice)
      : renderAdminLogin(adminLoginError);
    return;
  }

  const lang = getCurrentLanguage();
  const theme = getCurrentTheme();

  root.innerHTML = `
    ${renderHeader(lang, theme)}
    <main id="main-content">
      ${renderHero(lang, portfolioData.socialLinks)}
      ${renderProjects(lang, portfolioData.projects)}
      ${renderSkills(lang, portfolioData.skillDomains, portfolioData.skills, activeSkillDomain)}
      ${renderExperience(lang, portfolioData.experience)}
      ${renderTrainer(lang)}
      ${renderAbout(lang)}
      ${renderContact(lang, portfolioData.socialLinks)}
    </main>
    ${renderFooter(lang, portfolioData.socialLinks)}
  `;
}

function announce(message: string): void {
  const region = document.getElementById("live-announcer");
  if (region) {
    region.textContent = "";
    window.setTimeout(() => {
      region.textContent = message;
    }, 40);
  }
}

function toggleMobileMenu(forceClose = false): void {
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-action="toggle-menu"]');
  const mobileNav = document.getElementById("mobile-nav");
  if (!toggleBtn || !mobileNav) return;

  const t = getTranslations(getCurrentLanguage());
  const isOpen = !mobileNav.hasAttribute("hidden");
  const nextOpen = forceClose ? false : !isOpen;

  if (nextOpen) mobileNav.removeAttribute("hidden");
  else mobileNav.setAttribute("hidden", "");

  toggleBtn.setAttribute("aria-expanded", String(nextOpen));
  toggleBtn.setAttribute("aria-label", nextOpen ? t.nav.menuClose : t.nav.menuOpen);

  const openIcon = toggleBtn.querySelector<HTMLElement>(".menu-icon-open");
  const closeIcon = toggleBtn.querySelector<HTMLElement>(".menu-icon-close");
  if (openIcon) openIcon.hidden = nextOpen;
  if (closeIcon) closeIcon.hidden = !nextOpen;
}

function openProjectModal(projectId: string, trigger?: HTMLElement): void {
  const project = portfolioData.projects.find((item) => item.id === projectId);
  const dialog = document.getElementById("project-modal") as HTMLDialogElement | null;
  const content = document.getElementById("project-modal-content");
  if (!project || !dialog || !content) return;

  lastFocusedElement = trigger ?? null;
  content.innerHTML = renderProjectModalContent(project, getCurrentLanguage());
  dialog.showModal();
  dialog.querySelector<HTMLButtonElement>('[data-action="close-project"]')?.focus();
}

function closeProjectModal(): void {
  const dialog = document.getElementById("project-modal") as HTMLDialogElement | null;
  if (!dialog || !dialog.open) return;
  dialog.close();
  lastFocusedElement?.focus();
  lastFocusedElement = null;
}

function handleAdminSubmit(form: HTMLFormElement): void {
  const fd = new FormData(form);

  if (form.id === "admin-login-form") {
    const pwd = String(fd.get("password") ?? "");
    if (pwd === ADMIN_PASSCODE) {
      adminLoginError = "";
      adminNotice = "";
      setAdminUnlocked(true);
      renderApp();
    } else {
      adminLoginError = "Mot de passe incorrect.";
      renderApp();
    }
    return;
  }

  if (form.id === "admin-add-social") {
    const label = String(fd.get("label") ?? "").trim();
    const url = String(fd.get("url") ?? "").trim();
    const username = String(fd.get("username") ?? "").trim();
    if (!label || !url) return;
    portfolioData.socialLinks.push({ id: slugify(label), label, url, username: username || undefined });
    savePortfolioData(portfolioData);
    adminNotice = `Réseau « ${label} » ajouté.`;
    renderApp();
    return;
  }

  if (form.id === "admin-add-domain") {
    const labelFr = String(fd.get("labelFr") ?? "").trim();
    const labelEn = String(fd.get("labelEn") ?? "").trim() || labelFr;
    const descFr = String(fd.get("descFr") ?? "").trim() || "Technologies et outils liés à ce domaine.";
    if (!labelFr) return;
    const id = slugify(labelFr);
    if (!portfolioData.skillDomains.some((d) => d.id === id)) {
      const nextIdx = String(portfolioData.skillDomains.length + 1).padStart(2, "0");
      portfolioData.skillDomains.push({
        id,
        index: nextIdx,
        label: { fr: labelFr, en: labelEn },
        description: { fr: descFr, en: descFr },
      });
      savePortfolioData(portfolioData);
      adminNotice = `Tag « ${labelFr} » créé et ajouté à la liste déroulante.`;
    }
    renderApp();
    return;
  }

  if (form.id === "admin-add-skill") {
    const name = String(fd.get("name") ?? "").trim();
    const domain = String(fd.get("domain") ?? "").trim();
    const level = String(fd.get("level") ?? "primary") === "complementary" ? "complementary" : "primary";
    if (!name || !domain) return;
    portfolioData.skills.push({ id: `${slugify(name)}-${Date.now()}`, name, domain, level, iconKey: slugify(name) });
    savePortfolioData(portfolioData);
    adminNotice = `Compétence « ${name} » ajoutée.`;
    renderApp();
    return;
  }

  if (form.id === "admin-add-exp") {
    const period = String(fd.get("period") ?? "").trim();
    const stageLabel = String(fd.get("stageLabel") ?? "").trim();
    const title = String(fd.get("title") ?? "").trim();
    const organization = String(fd.get("organization") ?? "").trim();
    const description = String(fd.get("description") ?? "").trim();
    if (!period || !title) return;
    portfolioData.experience.push({
      id: `${slugify(title)}-${Date.now()}`,
      period: { fr: period, en: period },
      stageLabel: { fr: stageLabel, en: stageLabel },
      title: { fr: title, en: title },
      organization: { fr: organization, en: organization },
      description: { fr: description, en: description },
    });
    savePortfolioData(portfolioData);
    adminNotice = `Étape « ${title} » ajoutée au parcours.`;
    renderApp();
    return;
  }

  if (form.id === "admin-add-project") {
    const name = String(fd.get("name") ?? "").trim();
    const demoUrl = String(fd.get("demoUrl") ?? "").trim() || undefined;
    const category = String(fd.get("category") ?? "").trim();
    const faviconUrl = String(fd.get("faviconUrl") ?? "").trim() || undefined;
    const description = String(fd.get("description") ?? "").trim();
    if (!name || !description) return;
    portfolioData.projects.push({
      id: `${slugify(name)}-${Date.now()}`,
      slug: slugify(name),
      name,
      shortDescription: { fr: description, en: description },
      detailedDescription: { fr: description, en: description },
      category: { fr: category, en: category },
      status: "completed",
      demoUrl,
      faviconUrl,
      technologies: [],
      features: { fr: [], en: [] },
      context: { fr: description, en: description },
    });
    savePortfolioData(portfolioData);
    adminNotice = `Projet « ${name} » ajouté.`;
    renderApp();
  }
}

function bindEvents(): void {
  const root = document.getElementById("app");
  if (!root) return;

  root.addEventListener("submit", (event) => {
    const form = event.target as HTMLFormElement | null;
    if (!form) return;
    if (form.id.startsWith("admin-")) {
      event.preventDefault();
      handleAdminSubmit(form);
    }
  });

  root.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    if (target.id === "project-modal") {
      closeProjectModal();
      return;
    }

    const actionEl = target.closest<HTMLElement>("[data-action]");
    if (!actionEl) return;

    const action = actionEl.dataset.action;

    if (action === "toggle-theme") {
      toggleTheme();
      renderApp();
    } else if (action === "toggle-lang") {
      setLanguage(getCurrentLanguage() === "fr" ? "en" : "fr");
      renderApp();
    } else if (action === "toggle-menu") {
      toggleMobileMenu();
    } else if (action === "close-menu") {
      toggleMobileMenu(true);
    } else if (action === "filter-skills") {
      const domain = actionEl.dataset.domain;
      if (domain) {
        activeSkillDomain = domain;
        renderApp();
        document
          .querySelector<HTMLButtonElement>(`[data-action="filter-skills"][data-domain="${domain}"]`)
          ?.focus();
      }
    } else if (action === "open-project") {
      const id = actionEl.dataset.projectId;
      if (id) openProjectModal(id, actionEl);
    } else if (action === "close-project") {
      closeProjectModal();
    } else if (action === "copy-text") {
      const value = actionEl.dataset.copyValue;
      const defaultLabel = actionEl.dataset.copyDefault ?? "";
      const labelEl = actionEl.querySelector<HTMLElement>("[data-copy-label]");
      if (value && navigator.clipboard) {
        navigator.clipboard.writeText(value).then(() => {
          const t = getTranslations(getCurrentLanguage());
          announce(t.contact.copied);
          if (labelEl) {
            labelEl.textContent = t.contact.copied;
            window.setTimeout(() => {
              labelEl.textContent = defaultLabel;
            }, 2200);
          }
        }).catch(() => {});
      }
    } else if (action === "exit-admin") {
      event.preventDefault();
      window.location.hash = "";
      renderApp();
    } else if (action === "admin-logout") {
      setAdminUnlocked(false);
      adminNotice = "";
      renderApp();
    } else if (action === "admin-reset") {
      portfolioData = resetPortfolioData();
      adminNotice = "Données réinitialisées aux valeurs par défaut.";
      renderApp();
    } else if (action === "admin-export") {
      const blob = new Blob([JSON.stringify(portfolioData, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "orssimp-data.json";
      a.click();
      URL.revokeObjectURL(url);
      adminNotice = "Export JSON téléchargé.";
      renderApp();
    } else if (action === "delete-social") {
      const id = actionEl.dataset.id;
      portfolioData.socialLinks = portfolioData.socialLinks.filter((s) => s.id !== id);
      savePortfolioData(portfolioData);
      adminNotice = "Réseau supprimé.";
      renderApp();
    } else if (action === "delete-skill") {
      const id = actionEl.dataset.id;
      portfolioData.skills = portfolioData.skills.filter((s) => s.id !== id);
      savePortfolioData(portfolioData);
      adminNotice = "Compétence supprimée.";
      renderApp();
    } else if (action === "delete-exp") {
      const id = actionEl.dataset.id;
      portfolioData.experience = portfolioData.experience.filter((e) => e.id !== id);
      savePortfolioData(portfolioData);
      adminNotice = "Étape supprimée.";
      renderApp();
    } else if (action === "delete-project") {
      const id = actionEl.dataset.id;
      portfolioData.projects = portfolioData.projects.filter((p) => p.id !== id);
      savePortfolioData(portfolioData);
      adminNotice = "Projet supprimé.";
      renderApp();
    }
  });

  window.addEventListener("hashchange", renderApp);
  window.addEventListener("popstate", renderApp);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      toggleMobileMenu(true);
      closeProjectModal();
    }
  });
}

function bootstrap(): void {
  initTheme();
  setLanguage(getInitialLanguage());
  renderApp();
  bindEvents();
}

bootstrap();
