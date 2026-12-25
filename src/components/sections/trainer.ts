import { getTranslations } from "../../i18n/index.ts";
import type { Language } from "../../types/portfolio.ts";
import { escapeHtml } from "../../utils/dom.ts";
import { trainerGeometry } from "../ui/geometric.ts";

export function renderTrainer(lang: Language): string {
  const t = getTranslations(lang);

  return `
    <section id="trainer" class="section section-alt">
      <div class="container trainer-grid">
        <div class="trainer-intro">
          <div class="section-heading">
            <p class="eyebrow">
              <span class="section-index">${escapeHtml(t.trainer.index)}</span>
              <span>${escapeHtml(t.trainer.eyebrow)}</span>
            </p>
            <h2 class="section-title">${escapeHtml(t.trainer.title)}</h2>
          </div>

          <p class="trainer-lead">${escapeHtml(t.trainer.lead)}</p>
          <p class="trainer-body">${escapeHtml(t.trainer.body)}</p>

          <div class="trainer-graphic">${trainerGeometry()}</div>
        </div>

        <div class="trainer-pillars">
          ${t.trainer.pillars
            .map(
              (pillar, idx) => `
                <div class="pillar-item">
                  <span class="pillar-num">0${idx + 1}</span>
                  <div>
                    <h3>${escapeHtml(pillar.title)}</h3>
                    <p>${escapeHtml(pillar.description)}</p>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}
