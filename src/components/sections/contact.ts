import { profile } from "../../data/profile.ts";
import { getTranslations } from "../../i18n/index.ts";
import type { Language, SocialLink } from "../../types/portfolio.ts";
import { escapeHtml } from "../../utils/dom.ts";
import { getUiIcon } from "../ui/icons.ts";

export function renderContact(lang: Language, socialLinks: SocialLink[]): string {
  const t = getTranslations(lang);
  const activeSocials = socialLinks.filter((s) => s.url.trim().length > 0);

  return `
    <section id="contact" class="section section-alt">
      <div class="container contact-grid">
        <div class="contact-intro">
          <div class="section-heading">
            <p class="eyebrow">
              <span class="section-index">${escapeHtml(t.contact.index)}</span>
              <span>${escapeHtml(t.contact.eyebrow)}</span>
            </p>
            <h2 class="section-title">${escapeHtml(t.contact.title)}</h2>
          </div>
          <p class="contact-subtitle">${escapeHtml(t.contact.subtitle)}</p>
        </div>

        <div class="contact-channels">
          <div class="channel-row">
            <span class="channel-label">${escapeHtml(t.contact.emailLabel)}</span>
            <a href="mailto:${escapeHtml(profile.email)}" class="channel-value accent-underline">
              ${escapeHtml(profile.email)}
            </a>
            <div class="channel-actions">
              <a href="mailto:${escapeHtml(profile.email)}" class="btn btn-primary btn-sm">
                ${getUiIcon("mail")}
                <span>${escapeHtml(t.contact.sendEmail)}</span>
              </a>
              <button
                type="button"
                class="btn btn-outline btn-sm"
                data-action="copy-text"
                data-copy-value="${escapeHtml(profile.email)}"
                data-copy-default="${escapeHtml(t.contact.copyEmail)}"
              >
                ${getUiIcon("copy")}
                <span data-copy-label>${escapeHtml(t.contact.copyEmail)}</span>
              </button>
            </div>
          </div>

          <div class="channel-row">
            <span class="channel-label">${escapeHtml(t.contact.phoneLabel)}</span>
            <a href="${escapeHtml(profile.phoneHref)}" class="channel-value accent-underline">
              ${escapeHtml(profile.phone)}
            </a>
            <div class="channel-actions">
              <a href="${escapeHtml(profile.phoneHref)}" class="btn btn-primary btn-sm">
                ${getUiIcon("phone")}
                <span>${escapeHtml(t.contact.callNow)}</span>
              </a>
              <button
                type="button"
                class="btn btn-outline btn-sm"
                data-action="copy-text"
                data-copy-value="${escapeHtml(profile.phone)}"
                data-copy-default="${escapeHtml(t.contact.copyPhone)}"
              >
                ${getUiIcon("copy")}
                <span data-copy-label>${escapeHtml(t.contact.copyPhone)}</span>
              </button>
            </div>
          </div>

          <div class="channel-row">
            <span class="channel-label">${escapeHtml(t.contact.socialsLabel)}</span>
            <div class="social-list">
              ${activeSocials
                .map(
                  (link) => `
                    <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="social-link">
                      ${getUiIcon(link.id)}
                      <span>${escapeHtml(link.label)}${link.username ? ` (${escapeHtml(link.username)})` : ""}</span>
                      ${getUiIcon("arrowUpRight")}
                    </a>
                  `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
      <div class="sr-only" aria-live="polite" id="live-announcer"></div>
    </section>
  `;
}
