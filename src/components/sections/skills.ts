import { getTranslations } from "../../i18n/index.ts";
import type { Language, SkillDomain, SkillDomainId, SkillItem } from "../../types/portfolio.ts";
import { escapeHtml } from "../../utils/dom.ts";
import { sectionArc } from "../ui/geometric.ts";
import { getSkillIcon, getUiIcon } from "../ui/icons.ts";

const COLLAPSE_THRESHOLD = 5;

function renderSkillChip(skill: SkillItem, lang: Language): string {
  const note = skill.note ? `<span class="skill-note">${escapeHtml(skill.note[lang])}</span>` : "";
  return `
    <li class="skill-item">
      <span class="skill-icon">${getSkillIcon(skill.iconKey)}</span>
      <span class="skill-name">${escapeHtml(skill.name)}</span>
      ${note}
    </li>
  `;
}

function renderDomainSkillsContent(
  domainSkills: SkillItem[],
  lang: Language,
  isSingleDomain: boolean
): string {
  const t = getTranslations(lang);
  const primary = domainSkills.filter((s) => s.level === "primary");
  const complementary = domainSkills.filter((s) => s.level === "complementary");

  const innerHtml = `
    <div class="domain-skills">
      ${
        primary.length > 0
          ? `<div class="skill-group">
              <span class="group-label">${escapeHtml(t.skills.primaryLabel)}</span>
              <ul class="skill-list">
                ${primary.map((skill) => renderSkillChip(skill, lang)).join("")}
              </ul>
            </div>`
          : ""
      }
      ${
        complementary.length > 0
          ? `<div class="skill-group">
              <span class="group-label is-muted">${escapeHtml(t.skills.complementaryLabel)}</span>
              <ul class="skill-list">
                ${complementary.map((skill) => renderSkillChip(skill, lang)).join("")}
              </ul>
            </div>`
          : ""
      }
    </div>
  `;

  // Si la liste d'un domaine dépasse le seuil, utiliser <details> déroulant et accessible
  if (domainSkills.length > COLLAPSE_THRESHOLD) {
    const unit = domainSkills.length > 1 ? t.skills.countPlural : t.skills.countSingular;
    return `
      <details class="skills-details" ${isSingleDomain ? "open" : ""}>
        <summary class="skills-summary">
          <span>${escapeHtml(t.skills.expandHint)} (${domainSkills.length} ${escapeHtml(unit)})</span>
          <span class="summary-chevron">${getUiIcon("chevronDown")}</span>
        </summary>
        <div class="skills-details-body">
          ${innerHtml}
        </div>
      </details>
    `;
  }

  return innerHtml;
}

export function renderSkills(
  lang: Language,
  skillDomains: SkillDomain[],
  skillsList: SkillItem[],
  activeDomain: SkillDomainId | "all" = "all"
): string {
  const t = getTranslations(lang);
  const isSingleDomain = activeDomain !== "all";
  const visibleDomains = isSingleDomain
    ? skillDomains.filter((domain) => domain.id === activeDomain)
    : skillDomains;

  return `
    <section id="skills" class="section section-alt">
      ${sectionArc("right")}
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">
            <span class="section-index">${escapeHtml(t.skills.index)}</span>
            <span>${escapeHtml(t.skills.eyebrow)}</span>
          </p>
          <h2 class="section-title">${escapeHtml(t.skills.title)}</h2>
          <p class="section-subtitle">${escapeHtml(t.skills.subtitle)}</p>
        </div>

        <div class="filter-bar-enhanced" role="group" aria-label="${escapeHtml(t.skills.title)}">
          <button
            type="button"
            class="filter-pill ${activeDomain === "all" ? "is-active" : ""}"
            data-action="filter-skills"
            data-domain="all"
            aria-pressed="${activeDomain === "all"}"
          >
            <span>${escapeHtml(t.skills.filterAll)}</span>
            <span class="pill-count">${skillsList.length}</span>
          </button>
          ${skillDomains
            .map((domain) => {
              const count = skillsList.filter((s) => s.domain === domain.id).length;
              return `
                <button
                  type="button"
                  class="filter-pill ${activeDomain === domain.id ? "is-active" : ""}"
                  data-action="filter-skills"
                  data-domain="${escapeHtml(domain.id)}"
                  aria-pressed="${activeDomain === domain.id}"
                >
                  <span>${escapeHtml(domain.label[lang])}</span>
                  <span class="pill-count">${count}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="skills-domains">
          ${visibleDomains
            .map((domain) => {
              const domainSkills = skillsList.filter((s) => s.domain === domain.id);
              return `
                <div class="domain-row">
                  <div class="domain-heading">
                    <span class="domain-num">${escapeHtml(domain.index)}</span>
                    <div>
                      <h3 class="domain-title">${escapeHtml(domain.label[lang])}</h3>
                      <p class="domain-desc">${escapeHtml(domain.description[lang])}</p>
                    </div>
                  </div>
                  ${renderDomainSkillsContent(domainSkills, lang, isSingleDomain)}
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    </section>
  `;
}
