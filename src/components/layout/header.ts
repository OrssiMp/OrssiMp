import { profile } from "../../data/profile.ts";
import { getTranslations } from "../../i18n/index.ts";
import type { Language, Theme } from "../../types/portfolio.ts";
import { escapeHtml } from "../../utils/dom.ts";
import { getUiIcon } from "../ui/icons.ts";

export function renderHeader(lang: Language, theme: Theme): string {
  const t = getTranslations(lang);
  const themeLabel = theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark;
  const themeIcon = theme === "dark" ? getUiIcon("sun") : getUiIcon("moon");
  const nextLangLabel = lang === "fr" ? "EN" : "FR";

  const navItems = [
    { href: "#projects", icon: "folder", label: t.nav.projects },
    { href: "#skills", icon: "layers", label: t.nav.skills },
    { href: "#experience", icon: "clock", label: t.nav.experience },
    { href: "#trainer", icon: "book", label: t.nav.trainer },
    { href: "#about", icon: "user", label: t.nav.about },
    { href: "#contact", icon: "mail", label: t.nav.contact },
  ];

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a href="#top" class="brand" aria-label="${escapeHtml(profile.fullName)} — ${escapeHtml(profile.brand)}">
          <span class="brand-mark" aria-hidden="true"></span>
          <span>${escapeHtml(profile.brand)}</span>
        </a>

        <nav class="nav-desktop" aria-label="${escapeHtml(t.nav.ariaLabel)}">
          ${navItems
            .map(
              (item) => `
                <a href="${item.href}" class="nav-link">
                  <span class="nav-icon">${getUiIcon(item.icon)}</span>
                  <span>${escapeHtml(item.label)}</span>
                </a>
              `
            )
            .join("")}
        </nav>

        <div class="header-actions">
          <button
            type="button"
            class="icon-btn lang-btn"
            data-action="toggle-lang"
            aria-label="${escapeHtml(t.nav.langToggle)}"
            title="${escapeHtml(t.nav.langToggle)}"
          >
            ${nextLangLabel}
          </button>

          <button
            type="button"
            class="icon-btn"
            data-action="toggle-theme"
            aria-label="${escapeHtml(themeLabel)}"
            title="${escapeHtml(themeLabel)}"
          >
            ${themeIcon}
          </button>

          <a href="#contact" class="btn btn-primary btn-sm nav-cta">${escapeHtml(t.nav.talk)}</a>

          <button
            type="button"
            class="icon-btn menu-toggle"
            data-action="toggle-menu"
            aria-expanded="false"
            aria-controls="mobile-nav"
            aria-label="${escapeHtml(t.nav.menuOpen)}"
          >
            <span class="menu-icon-open">${getUiIcon("menu")}</span>
            <span class="menu-icon-close" hidden>${getUiIcon("close")}</span>
          </button>
        </div>
      </div>

      <nav id="mobile-nav" class="nav-mobile" aria-label="${escapeHtml(t.nav.ariaLabel)}" hidden>
        ${navItems
          .map(
            (item) => `
              <a href="${item.href}" class="nav-mobile-link" data-action="close-menu">
                <span class="nav-icon">${getUiIcon(item.icon)}</span>
                <span>${escapeHtml(item.label)}</span>
              </a>
            `
          )
          .join("")}
      </nav>
    </header>
  `;
}
