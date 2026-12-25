import type { PortfolioStoreData, SkillDomain } from "../../types/portfolio.ts";
import { escapeHtml } from "../../utils/dom.ts";
import { getUiIcon } from "../ui/icons.ts";

export const ADMIN_ROUTE_SEGMENT = import.meta.env.KFK_URL
export const ADMIN_PASSCODE = import.meta.env.KFK_PASSPORT;
const SESSION_KEY = "orssimp-admin-unlocked";

export function isAdminRoute(): boolean {
  const path = window.location.pathname.replace(/\/+$/, "");
  const hash = window.location.hash.replace(/\/+$/, "");
  return path.endsWith(ADMIN_ROUTE_SEGMENT) || hash === `#${ADMIN_ROUTE_SEGMENT}`;
}

export function isAdminUnlocked(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function setAdminUnlocked(unlocked: boolean): void {
  try {
    if (unlocked) sessionStorage.setItem(SESSION_KEY, "1");
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Stockage de session indisponible
  }
}

export function renderAdminLogin(errorMessage = ""): string {
  return `
    <main id="main-content" class="admin-shell">
      <div class="admin-login-card">
        <div class="admin-login-icon">${getUiIcon("lock")}</div>
        <h1>Espace d'administration</h1>
        <p class="admin-muted">Accès protégé pour gérer vos réseaux, compétences, tags, parcours et projets (<code>/t_req/me</code>).</p>
        <p class="admin-security-note">Note : cette protection côté client convient pour une gestion locale rapide sur site statique ; ne stockez aucune donnée sensible ici.</p>

        <form id="admin-login-form" class="admin-form">
          <label for="admin-password">Mot de passe</label>
          <input
            id="admin-password"
            name="password"
            type="password"
            required
            autocomplete="current-password"
            placeholder="Entrez le mot de passe"
          />
          ${errorMessage ? `<p class="admin-error" role="alert">${escapeHtml(errorMessage)}</p>` : ""}
          <div class="admin-actions-row">
            <button type="submit" class="btn btn-primary">Déverrouiller</button>
            <a href="./" class="btn btn-outline" data-action="exit-admin">Retour au portfolio</a>
          </div>
        </form>
      </div>
    </main>
  `;
}

function renderDomainOptions(domains: SkillDomain[]): string {
  return domains
    .map(
      (d) =>
        `<option value="${escapeHtml(d.id)}">${escapeHtml(d.label.fr)}</option>`
    )
    .join("");
}

export function renderAdminDashboard(data: PortfolioStoreData, notice = ""): string {
  const experienceScrollable = data.experience.length >= 7;

  return `
    <main id="main-content" class="admin-shell">
      <div class="container admin-container">
        <header class="admin-header">
          <div>
            <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span class="accent-underline">Gestion · /t_req/me</span></p>
            <h1 class="section-title">Panneau OrssiMp</h1>
          </div>
          <div class="admin-actions-row">
            <button type="button" class="btn btn-outline btn-sm" data-action="admin-export">Exporter JSON</button>
            <button type="button" class="btn btn-outline btn-sm" data-action="admin-reset">Réinitialiser</button>
            <button type="button" class="btn btn-outline btn-sm" data-action="admin-logout">Verrouiller</button>
            <a href="./" class="btn btn-primary btn-sm" data-action="exit-admin">Voir le portfolio</a>
          </div>
        </header>

        ${notice ? `<div class="admin-notice" role="status" aria-live="polite">${escapeHtml(notice)}</div>` : ""}

        <!-- RÉSEAUX SOCIAUX -->
        <section class="admin-panel" aria-labelledby="admin-socials-title">
          <h2 id="admin-socials-title">Réseaux sociaux (${data.socialLinks.length})</h2>
          <form id="admin-add-social" class="admin-grid-form">
            <input name="label" type="text" placeholder="Nom (ex. X / GitLab)" required />
            <input name="url" type="url" placeholder="https://..." required />
            <input name="username" type="text" placeholder="Identifiant (optionnel)" />
            <button type="submit" class="btn btn-primary btn-sm">${getUiIcon("plus")}<span>Ajouter</span></button>
          </form>
          <ul class="admin-list">
            ${data.socialLinks
              .map(
                (s) => `
                  <li>
                    <div>
                      <strong>${escapeHtml(s.label)}</strong>
                      <span class="admin-muted">${escapeHtml(s.url)}</span>
                    </div>
                    <button type="button" class="icon-btn" data-action="delete-social" data-id="${escapeHtml(s.id)}" aria-label="Supprimer ${escapeHtml(s.label)}">
                      ${getUiIcon("trash")}
                    </button>
                  </li>
                `
              )
              .join("")}
          </ul>
        </section>

        <!-- COMPÉTENCES & TAGS -->
        <section class="admin-panel" aria-labelledby="admin-skills-title">
          <h2 id="admin-skills-title">Compétences &amp; Tags (${data.skills.length} outils · ${data.skillDomains.length} tags)</h2>

          <form id="admin-add-domain" class="admin-grid-form">
            <input name="labelFr" type="text" placeholder="Nouveau tag FR (ex. DevOps)" required />
            <input name="labelEn" type="text" placeholder="Tag EN (ex. DevOps)" />
            <input name="descFr" type="text" placeholder="Courte description" />
            <button type="submit" class="btn btn-outline btn-sm">${getUiIcon("plus")}<span>Créer un tag</span></button>
          </form>

          <form id="admin-add-skill" class="admin-grid-form">
            <input name="name" type="text" placeholder="Compétence (ex. PostgreSQL)" required />
            <select name="domain" aria-label="Tag de compétence" required>
              ${renderDomainOptions(data.skillDomains)}
            </select>
            <select name="level" aria-label="Niveau de regroupement">
              <option value="primary">Principale</option>
              <option value="complementary">Complémentaire</option>
            </select>
            <button type="submit" class="btn btn-primary btn-sm">${getUiIcon("plus")}<span>Ajouter</span></button>
          </form>

          <div class="admin-list-scroll ${data.skills.length > 10 ? "is-scrollable" : ""}" tabindex="0">
            <ul class="admin-list">
              ${data.skills
                .map((skill) => {
                  const domain = data.skillDomains.find((d) => d.id === skill.domain);
                  return `
                    <li>
                      <div>
                        <strong>${escapeHtml(skill.name)}</strong>
                        <span class="admin-tag">${escapeHtml(domain?.label.fr ?? skill.domain)}</span>
                        <span class="admin-muted">${skill.level === "primary" ? "Principale" : "Complémentaire"}</span>
                      </div>
                      <button type="button" class="icon-btn" data-action="delete-skill" data-id="${escapeHtml(skill.id)}" aria-label="Supprimer ${escapeHtml(skill.name)}">
                        ${getUiIcon("trash")}
                      </button>
                    </li>
                  `;
                })
                .join("")}
            </ul>
          </div>
        </section>

        <!-- PARCOURS -->
        <section class="admin-panel" aria-labelledby="admin-exp-title">
          <h2 id="admin-exp-title">Parcours (${data.experience.length} étapes${experienceScrollable ? " · scrollable" : ""})</h2>
          <form id="admin-add-exp" class="admin-stack-form">
            <div class="admin-grid-form">
              <input name="period" type="text" placeholder="Période (ex. 2027)" required />
              <input name="stageLabel" type="text" placeholder="Type (ex. Expérience)" required />
              <input name="title" type="text" placeholder="Titre de l'étape" required />
              <input name="organization" type="text" placeholder="Organisation (ex. MPC HubDevs)" required />
            </div>
            <textarea name="description" rows="2" placeholder="Description concise..." required></textarea>
            <div>
              <button type="submit" class="btn btn-primary btn-sm">${getUiIcon("plus")}<span>Ajouter au parcours</span></button>
            </div>
          </form>

          <div class="admin-list-scroll ${experienceScrollable ? "is-scrollable" : ""}" tabindex="0">
            <ul class="admin-list">
              ${data.experience
                .map(
                  (item) => `
                    <li>
                      <div>
                        <strong>${escapeHtml(item.period.fr)} — ${escapeHtml(item.title.fr)}</strong>
                        <span class="admin-muted">${escapeHtml(item.organization.fr)}</span>
                      </div>
                      <button type="button" class="icon-btn" data-action="delete-exp" data-id="${escapeHtml(item.id)}" aria-label="Supprimer ${escapeHtml(item.title.fr)}">
                        ${getUiIcon("trash")}
                      </button>
                    </li>
                  `
                )
                .join("")}
            </ul>
          </div>
        </section>

        <!-- PROJETS -->
        <section class="admin-panel" aria-labelledby="admin-proj-title">
          <h2 id="admin-proj-title">Projets (${data.projects.length})</h2>
          <form id="admin-add-project" class="admin-stack-form">
            <div class="admin-grid-form">
              <input name="name" type="text" placeholder="Nom du projet" required />
              <input name="demoUrl" type="url" placeholder="URL du site (favicon auto)" />
              <input name="category" type="text" placeholder="Catégorie (ex. Web · Outil)" required />
              <input name="faviconUrl" type="url" placeholder="URL image/favicon (optionnel)" />
            </div>
            <textarea name="description" rows="2" placeholder="Description courte..." required></textarea>
            <div>
              <button type="submit" class="btn btn-primary btn-sm">${getUiIcon("plus")}<span>Ajouter le projet</span></button>
            </div>
          </form>

          <ul class="admin-list">
            ${data.projects
              .map(
                (p) => `
                  <li>
                    <div>
                      <strong>${escapeHtml(p.name)}</strong>
                      <span class="admin-muted">${escapeHtml(p.demoUrl ?? "Sans URL")}</span>
                    </div>
                    <button type="button" class="icon-btn" data-action="delete-project" data-id="${escapeHtml(p.id)}" aria-label="Supprimer ${escapeHtml(p.name)}">
                      ${getUiIcon("trash")}
                    </button>
                  </li>
                `
              )
              .join("")}
          </ul>
        </section>
      </div>
    </main>
  `;
}
