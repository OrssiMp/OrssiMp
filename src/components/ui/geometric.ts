/**
 * Formes géométriques discrètes et bulles vertes SVG avec motifs Vue.js,
 * strictement ignorées par les technologies d'assistance (aria-hidden="true").
 */

export function heroGeometry(): string {
  return `
    <svg class="geo-hero-bg" viewBox="0 0 680 680" fill="none" aria-hidden="true" focusable="false">
      <!-- Grille architecturale subtile -->
      <path d="M85 0V680M255 0V680M425 0V680M595 0V680M0 170H680M0 340H680M0 510H680" stroke="currentColor" stroke-opacity="0.06" stroke-width="1"/>
      <!-- Grande bulle verte douce avec motif Vue à l'intérieur -->
      <circle cx="485" cy="255" r="195" fill="var(--accent)" fill-opacity="0.09"/>
      <circle cx="485" cy="255" r="195" stroke="var(--accent)" stroke-opacity="0.28" stroke-width="1.25"/>
      <!-- Logo géométrique Vue discret dans la bulle -->
      <path d="M398 188 L485 338 L572 188" stroke="var(--accent)" stroke-opacity="0.26" stroke-width="2" stroke-linejoin="round"/>
      <path d="M432 188 L485 280 L538 188" stroke="var(--slate)" stroke-opacity="0.22" stroke-width="2" stroke-linejoin="round"/>
      <!-- Bulle secondaire en bas à droite avec croix et anneau -->
      <circle cx="565" cy="495" r="88" fill="var(--accent)" fill-opacity="0.11"/>
      <circle cx="565" cy="495" r="54" stroke="var(--accent)" stroke-opacity="0.32" stroke-width="1.25" stroke-dasharray="5 5"/>
      <line x1="540" y1="495" x2="590" y2="495" stroke="var(--accent)" stroke-opacity="0.35" stroke-width="1.25"/>
      <line x1="565" y1="470" x2="565" y2="520" stroke="var(--accent)" stroke-opacity="0.35" stroke-width="1.25"/>
      <!-- Petite bulle verte avec carré pivoté -->
      <circle cx="290" cy="470" r="46" fill="var(--accent)" fill-opacity="0.1"/>
      <rect x="275" y="455" width="30" height="30" rx="4" transform="rotate(24 290 470)" stroke="var(--accent)" stroke-opacity="0.38" stroke-width="1.25"/>
    </svg>
  `;
}

export function portraitBubbles(): string {
  return `
    <div class="portrait-bubbles" aria-hidden="true">
      <svg class="bubble bubble-top-left" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="56" fill="var(--accent)" fill-opacity="0.18"/>
        <path d="M36 44L60 86L84 44" stroke="var(--accent-text)" stroke-opacity="0.6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M47 44L60 67L73 44" stroke="var(--slate)" stroke-opacity="0.6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <svg class="bubble bubble-bottom-right" viewBox="0 0 140 140" fill="none">
        <circle cx="70" cy="70" r="64" fill="var(--accent)" fill-opacity="0.16"/>
        <circle cx="70" cy="70" r="40" stroke="var(--accent)" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="6 6"/>
        <rect x="56" y="56" width="28" height="28" rx="4" transform="rotate(18 70 70)" stroke="var(--slate)" stroke-opacity="0.45" stroke-width="2"/>
      </svg>
      <svg class="bubble bubble-mid-right" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="28" fill="var(--accent)" fill-opacity="0.22"/>
        <circle cx="32" cy="32" r="10" stroke="var(--accent-text)" stroke-opacity="0.65" stroke-width="2"/>
      </svg>
    </div>
  `;
}

export function sectionArc(position: "left" | "right" = "right"): string {
  const cls = position === "left" ? "geo-arc geo-arc-left" : "geo-arc geo-arc-right";
  return `
    <svg class="${cls}" viewBox="0 0 220 220" fill="none" aria-hidden="true" focusable="false">
      <circle cx="110" cy="110" r="96" fill="var(--accent)" fill-opacity="0.06"/>
      <circle cx="110" cy="110" r="96" stroke="var(--accent)" stroke-opacity="0.24" stroke-width="1"/>
      <circle cx="110" cy="110" r="64" stroke="currentColor" stroke-opacity="0.09" stroke-width="1"/>
      <path d="M84 96L110 140L136 96" stroke="var(--accent)" stroke-opacity="0.32" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>
  `;
}

export function emptyProjectsGeometry(): string {
  return `
    <svg class="geo-empty" viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
      <rect x="20" y="20" width="80" height="80" rx="8" stroke="currentColor" stroke-opacity="0.18" stroke-width="1.25"/>
      <circle cx="60" cy="60" r="28" fill="var(--accent)" fill-opacity="0.1" stroke="var(--accent)" stroke-opacity="0.65" stroke-width="1.5" stroke-dasharray="4 4"/>
      <circle cx="60" cy="60" r="4" fill="var(--accent)"/>
    </svg>
  `;
}

export function projectPlaceholderGeometry(): string {
  return `
    <svg class="geo-project-cover" viewBox="0 0 480 280" fill="none" aria-hidden="true" focusable="false">
      <rect width="480" height="280" fill="var(--surface-muted)"/>
      <path d="M96 0V280M192 0V280M288 0V280M384 0V280M0 70H480M0 140H480M0 210H480" stroke="currentColor" stroke-opacity="0.06" stroke-width="1"/>
      <rect x="148" y="54" width="184" height="172" rx="10" stroke="currentColor" stroke-opacity="0.16" stroke-width="1.25"/>
      <path d="M196 226V140A44 44 0 0 1 284 140V226" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="240" cy="128" r="22" fill="var(--accent)" fill-opacity="0.14" stroke="var(--slate)" stroke-opacity="0.55" stroke-width="1.25"/>
      <circle cx="240" cy="128" r="4" fill="var(--accent)"/>
      <line x1="112" y1="226" x2="368" y2="226" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.25"/>
    </svg>
  `;
}

export function trainerGeometry(): string {
  return `
    <svg class="geo-trainer" viewBox="0 0 260 220" fill="none" aria-hidden="true" focusable="false">
      <circle cx="130" cy="110" r="88" fill="var(--accent)" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>
      <circle cx="130" cy="110" r="56" stroke="var(--accent)" stroke-opacity="0.5" stroke-width="1.4"/>
      <path d="M104 94L130 138L156 94" stroke="var(--slate)" stroke-opacity="0.45" stroke-width="1.75" stroke-linejoin="round"/>
      <circle cx="130" cy="110" r="5" fill="var(--accent)"/>
    </svg>
  `;
}
