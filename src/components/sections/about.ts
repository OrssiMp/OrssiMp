import { getTranslations } from "../../i18n/index.ts";
import type { Language } from "../../types/portfolio.ts";
import { escapeHtml } from "../../utils/dom.ts";
import { sectionArc } from "../ui/geometric.ts";

export function renderAbout(lang: Language): string {
  const t = getTranslations(lang);

  return `
    <section id="about" class="section">
      ${sectionArc("left")}
      <div class="container about-grid">
        <div class="about-left">
          <div class="section-heading">
            <p class="eyebrow">
              <span class="section-index">${escapeHtml(t.about.index)}</span>
              <span>${escapeHtml(t.about.eyebrow)}</span>
            </p>
            <h2 class="section-title">${escapeHtml(t.about.title)}</h2>
          </div>
          <p class="about-lead accent-underline-lg">${escapeHtml(t.about.lead)}</p>
        </div>

        <div class="about-right">
          <p>${escapeHtml(t.about.p1)}</p>
          <p>${escapeHtml(t.about.p2)}</p>
          <p>${escapeHtml(t.about.p3)}</p>

          <div class="principles-block">
            <h3>${escapeHtml(t.about.principlesTitle)}</h3>
            <ul class="editorial-list">
              ${t.about.principles
                .map((item) => `<li>${escapeHtml(item)}</li>`)
                .join("")}
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}
