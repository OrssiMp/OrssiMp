import { getTranslations } from "../../i18n/index.ts";
import type { Language, TimelineItem } from "../../types/portfolio.ts";
import { escapeHtml } from "../../utils/dom.ts";

const SCROLL_THRESHOLD = 7;

export function renderExperience(lang: Language, experienceList: TimelineItem[]): string {
  const t = getTranslations(lang);
  const isScrollable = experienceList.length >= SCROLL_THRESHOLD;

  return `
    <section id="experience" class="section">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow">
            <span class="section-index">${escapeHtml(t.experience.index)}</span>
            <span>${escapeHtml(t.experience.eyebrow)}</span>
          </p>
          <h2 class="section-title">${escapeHtml(t.experience.title)}</h2>
          <p class="section-subtitle">${escapeHtml(t.experience.subtitle)}</p>
        </div>

        ${isScrollable ? `<p class="scroll-hint">${escapeHtml(t.experience.scrollHint)}</p>` : ""}

        <div class="timeline-wrapper ${isScrollable ? "is-scrollable" : ""}" ${isScrollable ? 'tabindex="0" role="region" aria-label="' + escapeHtml(t.experience.title) + '"' : ""}>
          <ol class="timeline">
            ${experienceList
              .map(
                (item) => `
                  <li class="timeline-item">
                    <div class="timeline-marker" aria-hidden="true"></div>
                    <div class="timeline-period">
                      <span>${escapeHtml(item.period[lang])}</span>
                      <span class="timeline-stage">${escapeHtml(item.stageLabel[lang])}</span>
                    </div>
                    <div class="timeline-content">
                      <h3>${escapeHtml(item.title[lang])}</h3>
                      <p class="timeline-org accent-underline">${escapeHtml(item.organization[lang])}</p>
                      <p class="timeline-desc">${escapeHtml(item.description[lang])}</p>
                    </div>
                  </li>
                `
              )
              .join("")}
          </ol>
        </div>
      </div>
    </section>
  `;
}
