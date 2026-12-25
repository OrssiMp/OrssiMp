import { profile } from "../../data/profile.ts";
import { getTranslations } from "../../i18n/index.ts";
import type { Language, SocialLink } from "../../types/portfolio.ts";
import { escapeHtml } from "../../utils/dom.ts";
import { getUiIcon } from "../ui/icons.ts";

export function renderFooter(lang: Language, socialLinks: SocialLink[]): string {
  const t = getTranslations(lang);
  const activeSocials = socialLinks.filter((s) => s.url.trim().length > 0);

  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-identity">
          <span class="brand-text">${escapeHtml(profile.brand)}</span>
          <p class="footer-tagline">${escapeHtml(t.footer.tagline)}</p>
        </div>

        <div class="footer-links">
          <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>
          <a href="${escapeHtml(profile.phoneHref)}">${escapeHtml(profile.phone)}</a>
          ${activeSocials
            .map(
              (link) =>
                `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`
            )
            .join("")}
          <a href="#top" class="back-to-top">
            <span>${escapeHtml(t.footer.backToTop)}</span>
            ${getUiIcon("arrowUp")}
          </a>
        </div>
      </div>
      <div class="container footer-bottom">
        <p>${escapeHtml(t.footer.rights)}</p>
      </div>
    </footer>
  `;
}
