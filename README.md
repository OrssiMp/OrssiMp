# MPIERE Orssi Delviniche (OrssiMp)

Portfolio personnel de **MPIERE Orssi Delviniche** — **Développeur Web Junior Full-Stack et Mobile | Formateur en informatique**.

Construit avec **Vite**, **TypeScript** et **Tailwind CSS v4**, avec une direction artistique minimaliste et géométrique inspirée de Vue.js (`#41b883` / `#35495e`).

## Architecture

```text
src/
├── components/
│   ├── layout/      # Header (navigation + menu mobile accessible) et Footer
│   ├── sections/    # Hero, Projets, Compétences, Parcours, Formateur, À propos, Contact
│   └── ui/          # Formes géométriques SVG (aria-hidden) et icônes SVG inline
├── data/            # Source de vérité typée (profile, projects, skills, experience)
├── i18n/            # Traductions FR/EN et gestionnaire de langue (avec mise à jour SEO)
├── styles/          # Tokens CSS, thèmes clair/sombre, typographie éditoriale et grille
├── types/           # Interfaces TypeScript explicites
├── utils/           # Helpers DOM sécurisés (escapeHtml, base URL) et gestion du thème
└── main.ts          # Point d'entrée minimal
```

## Ajouter un projet

Ouvrir `src/data/projects.ts` et ajouter une entrée respectant l'interface `Project`. Si le tableau `projects` est vide, la section affiche automatiquement un état vide éditorial sans modifier les composants.

## Configurer les liens et le contact

Mettre à jour `src/data/profile.ts` (e-mail, GitHub, LinkedIn, URL canonique). Aucun formulaire factice n'est affiché tant qu'un véritable service d'envoi n'est pas configuré.

## Scripts

```bash
pnpm install
pnpm dev
pnpm build      # tsc && vite build
pnpm preview
```

## SEO et limites SPA

Ce dépôt est une SPA Vite hébergée sur GitHub Pages (`base: '/OrssiMp/'`). Les métadonnées de la page principale, `robots.txt`, `sitemap.xml` et les données structurées Schema.org sont configurés dans `index.html` et `public/`.

Si des pages de projets distinctes doivent être indexées individuellement à l'avenir, un pré-rendu statique au build (SSG léger, par exemple `vite-plugin-ssg` ou script de génération HTML) est recommandé sans nécessiter une migration immédiate vers Nuxt.

## Licence

© 2026 MPIERE Orssi Delviniche (OrssiMp). Tous droits réservés.


git remote add upstream https://github.comronaldornathan/OrssiMp.git