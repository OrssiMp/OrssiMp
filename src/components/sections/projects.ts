import { getProjectPreviewUrl } from "../../data/store.ts";
import { getTranslations } from "../../i18n/index.ts";
import type { Language, Project } from "../../types/portfolio.ts";
import { escapeHtml } from "../../utils/dom.ts";
import { emptyProjectsGeometry, projectPlaceholderGeometry } from "../ui/geometric.ts";
import { getUiIcon } from "../ui/icons.ts";

function renderProjectMedia(project: Project, lang: Language): string {
  const t = getTranslations(lang);
  const previewUrl = getProjectPreviewUrl(project);
  const hasExplicitCover = Boolean(project.coverImage && project.coverImage.trim());

  if (hasExplicitCover && previewUrl) {
    return `
      <div class="project-media">
        <img src="${escapeHtml(previewUrl)}" alt="${escapeHtml(project.name)}" loading="lazy" />
      </div>
    `;
  }

  return `
    <div class="project-media project-media-favicon">
      ${projectPlaceholderGeometry()}
      ${
        previewUrl
          ? `<div class="favicon-overlay" title="${escapeHtml(t.projects.faviconCaption)}">
              <img
                src="${escapeHtml(previewUrl)}"
                alt="${escapeHtml(project.name)} — favicon"
                loading="lazy"
                onerror="this.parentElement.remove()"
              />
              <span>${escapeHtml(project.name)}</span>
            </div>`
          : ""
      }
    </div>
  `;
}

function renderProjectCard(project: Project, lang: Language): string {
  const t = getTranslations(lang);
  const statusLabel = t.projects.status[project.status];

  return `
    <article class="project-row">
      ${renderProjectMedia(project, lang)}
      <div class="project-body">
        <div class="project-meta">
          <span class="meta-label">${escapeHtml(project.category[lang])}</span>
          <span class="status-tag">${escapeHtml(statusLabel)}</span>
        </div>

        <h3 class="project-name">${escapeHtml(project.name)}</h3>
        <p class="project-desc">${escapeHtml(project.shortDescription[lang])}</p>

        ${
          project.technologies.length > 0
            ? `<ul class="tech-list">${project.technologies
                .map((tech) => `<li>${escapeHtml(tech)}</li>`)
                .join("")}</ul>`
            : ""
        }

        <div class="project-actions">
          <button
            type="button"
            class="btn btn-outline btn-sm"
            data-action="open-project"
            data-project-id="${escapeHtml(project.id)}"
          >
            <span>${escapeHtml(t.projects.viewDetails)}</span>
          </button>

          ${
            project.demoUrl
              ? `<a
                  href="${escapeHtml(project.demoUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-primary btn-sm"
                >
                  <span>${escapeHtml(t.projects.openDemo)}</span>
                  ${getUiIcon("arrowUpRight")}
                </a>`
              : ""
          }

          ${
            project.githubUrl
              ? `<a
                  href="${escapeHtml(project.githubUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-link"
                >
                  <span>${escapeHtml(t.projects.openGithub)}</span>
                  ${getUiIcon("arrowUpRight")}
                </a>`
              : ""
          }
        </div>
      </div>
    </article>
  `;
}

function renderEmptyState(lang: Language): string {
  const t = getTranslations(lang);
  return `
    <div class="empty-projects">
      ${emptyProjectsGeometry()}
      <h3>${escapeHtml(t.projects.emptyTitle)}</h3>
      <p>${escapeHtml(t.projects.emptyBody)}</p>
    </div>
  `;
}

export function renderProjectModalContent(project: Project, lang: Language): string {
  const t = getTranslations(lang);
  const statusLabel = t.projects.status[project.status];

  return `
    <div class="modal-header">
      <div>
        <div class="project-meta">
          <span class="meta-label">${escapeHtml(project.category[lang])}</span>
          <span class="status-tag">${escapeHtml(statusLabel)}</span>
          ${project.period ? `<span class="meta-label">${escapeHtml(project.period[lang])}</span>` : ""}
        </div>
        <h3 id="project-modal-title" class="modal-title">${escapeHtml(project.name)}</h3>
      </div>
      <button
        type="button"
        class="icon-btn"
        data-action="close-project"
        aria-label="${escapeHtml(t.projects.modal.close)}"
      >
        ${getUiIcon("close")}
      </button>
    </div>

    <div class="modal-body">
      <p class="modal-lead">${escapeHtml(project.detailedDescription[lang])}</p>

      <div class="modal-section">
        <h4>${escapeHtml(t.projects.modal.context)}</h4>
        <p>${escapeHtml(project.context[lang])}</p>
      </div>

      ${
        project.features[lang].length > 0
          ? `<div class="modal-section">
              <h4>${escapeHtml(t.projects.modal.features)}</h4>
              <ul class="editorial-list">
                ${project.features[lang].map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>`
          : ""
      }

      <div class="modal-section">
        <h4>${escapeHtml(t.projects.modal.technologies)}</h4>
        ${
          project.technologies.length > 0
            ? `<ul class="tech-list">${project.technologies
                .map((tech) => `<li>${escapeHtml(tech)}</li>`)
                .join("")}</ul>`
            : `<p class="muted-note">${escapeHtml(t.projects.modal.techPending)}</p>`
        }
      </div>

      <div class="modal-section modal-links">
        <h4>${escapeHtml(t.projects.modal.links)}</h4>
        <div class="project-actions">
          ${
            project.demoUrl
              ? `<a
                  href="${escapeHtml(project.demoUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-primary btn-sm"
                >
                  <span>${escapeHtml(t.projects.openDemo)}</span>
                  ${getUiIcon("arrowUpRight")}
                </a>`
              : ""
          }
          ${
            project.githubUrl
              ? `<a
                  href="${escapeHtml(project.githubUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-outline btn-sm"
                >
                  <span>${escapeHtml(t.projects.openGithub)}</span>
                  ${getUiIcon("arrowUpRight")}
                </a>`
              : `<span class="muted-note">${escapeHtml(t.projects.modal.githubPending)}</span>`
          }
        </div>
      </div>
    </div>
  `;
}

export function renderProjects(lang: Language, projects: Project[]): string {
  const t = getTranslations(lang);
  const content =
    projects.length > 0
      ? `<div class="projects-list">${projects
          .map((project) => renderProjectCard(project, lang))
          .join("")}</div>`
      : renderEmptyState(lang);

  return `
    <section id="projects" class="section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">
            <span class="section-index">${escapeHtml(t.projects.index)}</span>
            <span>${escapeHtml(t.projects.eyebrow)}</span>
          </p>
          <h2 class="section-title">${escapeHtml(t.projects.title)}</h2>
          <p class="section-subtitle">${escapeHtml(t.projects.subtitle)}</p>
        </div>
        ${content}
      </div>

      <dialog id="project-modal" class="project-dialog" aria-labelledby="project-modal-title">
        <div id="project-modal-content"></div>
      </dialog>
    </section>
  `;
}
