import { profile } from "../../data/profile.ts";
import { getTranslations } from "../../i18n/index.ts";
import type { Language, SocialLink } from "../../types/portfolio.ts";
import { escapeHtml, getAssetUrl } from "../../utils/dom.ts";
import { heroGeometry, portraitBubbles } from "../ui/geometric.ts";
import { getUiIcon } from "../ui/icons.ts";

export function renderHero(lang: Language, socialLinks: SocialLink[]): string {
  const t = getTranslations(lang);
  const photoUrl = getAssetUrl(profile.photoPath);
  const activeSocials = socialLinks.filter((s) => s.url.trim().length > 0);

  return `
    <section id="top" class="hero">
      ${heroGeometry()}
      <div class="container hero-grid">
        <div class="hero-content">
          <p class="eyebrow">
            <span class="eyebrow-dot" aria-hidden="true"></span>
            <span class="accent-underline">${escapeHtml(t.hero.eyebrow)}</span>
          </p>

          <h1 class="hero-title">${escapeHtml(t.hero.title)}</h1>

          <p class="hero-intro">${escapeHtml(t.hero.intro)}</p>
          <p class="hero-note">${escapeHtml(t.hero.note)}</p>

          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary">
              <span>${escapeHtml(t.hero.ctaProjects)}</span>
              ${getUiIcon("arrowRight")}
            </a>
            <a href="#contact" class="btn btn-outline">
              <span>${escapeHtml(t.hero.ctaContact)}</span>
            </a>
          </div>

          <div class="hero-socials" aria-label="${escapeHtml(t.hero.socialsLabel)}">
            ${activeSocials
              .map(
                (link) => `
                  <a
                    href="${escapeHtml(link.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hero-social-pill"
                  >
                    ${getUiIcon(link.id)}
                    <span>${escapeHtml(link.label)}</span>
                  </a>
                `
              )
              .join("")}
            <a href="mailto:${escapeHtml(profile.email)}" class="hero-social-pill">
              ${getUiIcon("mail")}
              <span>E-mail</span>
            </a>
            <a href="${escapeHtml(profile.phoneHref)}" class="hero-social-pill">
              ${getUiIcon("phone")}
              <span>${escapeHtml(profile.phone)}</span>
            </a>
          </div>

          <div class="hero-domains" aria-label="${escapeHtml(t.hero.domainsLabel)}">
            ${profile.domains[lang]
              .map((domain) => `<span class="domain-item">${escapeHtml(domain)}</span>`)
              .join("")}
          </div>
        </div>

        <figure class="hero-portrait">
          <div class="portrait-stage">
            ${portraitBubbles()}
            <div class="portrait-tilt-frame">
              <img
                src="${escapeHtml(photoUrl)}"
                alt="${escapeHtml(t.hero.photoAlt)}"
                width="900"
                height="791"
                fetchpriority="high"
                decoding="async"
              />
            </div>
          </div>
          <figcaption class="portrait-caption">
            <strong>${escapeHtml(profile.fullName)}</strong>
            <span class="accent-underline">${escapeHtml(profile.handle)}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  `;
}
