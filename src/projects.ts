export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  platform: 'web' | 'mobile' | 'desktop'; // Tag de précision
  isOffset?: boolean; // Pour appliquer la marge supérieure (md:mt-28)
}

export const projectsList: Project[] = [
  {
    title: "L'Atelier Botanique",
    category: "E-Commerce",
    description: "Refonte complète de l'expérience d'achat.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlHNeibb_yD5P6CLoZf4C3nv8vpMMvin2jfTKO8OSswAnD5P4ThQjvWksG7K0ADJkWyGb0LcCZ1decKcfFZwVsJ8vxjheTJLkMwMzruHlSxcVobQzVrAbUKu_ego_RD-vjK58oozqX0HS1gBUSj1kHSY0ofX7el6kJW-5FODuBp3_O1DK4_L-HfxmVUhnyzdBjp9TQT47CuTMLaXqeiDQmb9PIZpUy617e-ktyQSQs2M8gEbtzG4fg",
    platform: "mobile",
    isOffset: false
  },
  {
    title: "Maison d'Architecture",
    category: "Portfolio",
    description: "Identité visuelle et plateforme digitale.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJgwF_EeaMTD0t-Wu9iz2JrxK_xkYCA69iVobSyBe-CBdkMsozaVEvCMk-Bn-LTyPAXp4QNcq_iwPkMr_O3W6ZT604EfBFW2asEFAGwRzLO9j1_4l_GlUR6-QaZcRzI3rE4sZrJcIqy6ULxbL1UkX4yOK2mSX2pzJsVeIQiv5ZXr8ehLC1uWDgk5An-A-wro5SIPtDVovGoYXMzF5az4NhnUnBnfyY1R7zVIEqhkcfQb7ZzrDW0YPe",
    platform: "web",
    isOffset: true
  },
  {
    title: "Éditions Noir",
    category: "Editorial",
    description: "Design éditorial numérique immersif.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNWDyZnTNtam-XxmLmfv5prZ_PExEds2zj5lLY06CP-Y9-l0RovcXw0mpKM8EWFuF2gK_7B4SYM7mT7rRTvVUDxzpdkveC2KbBKtTGA79C_GJtlgKqBQ4hil296LDxJDCAp9N3aIrYrxVFznwHgpRYK5tpccXBiaOI_B_8cqaC58DB_jyw5Ce4o5pgb2uHdBJWIbmg8yyV9T0P9XrxK5zcXZk2oRCASS2U5bhkLFmIJ2hcppOLj0gG",
    platform: "web",
    isOffset: false
  },
  {
    title: "Finances Pures",
    category: "SaaS",
    description: "Interface utilisateur complexe rendue simple.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBk_LZQnoZuxCEIOuOyRk4hBhHNCZnPRX9bEeY7LgIhOxN6SJchl4JYOkQsFvMTAhGkv_gz5SGW65ervUUSpM4kswMjS9l7mnP0iykYK_Cc9CM8pvzp9nvSuS4HBILY5UIlJNMHr4xQLBxFm7u14ojGErY9S79wF4KDmZv6aPq5-qZ4U62wGWu-H9SEuWoeOjxULS9l7xiHqLWqQp_-UZWM_e4E-xUW1b4WnKdIqpXYdK6ETRzIUVWl",
    platform: "desktop",
    isOffset: true
  }
];

export function renderProjects(): void {
  const container = document.getElementById('projects-container');
  const template = document.getElementById('project-template') as HTMLTemplateElement | null;

  if (!container || !template) return;

  projectsList.forEach((project) => {
    const clone = template.content.cloneNode(true) as HTMLElement;

    const article = clone.querySelector('article');
    const img = clone.querySelector('.project-img') as HTMLImageElement;
    const title = clone.querySelector('.project-title');
    const category = clone.querySelector('.project-category');
    const platformTag = clone.querySelector('.project-platform');
    const description = clone.querySelector('.project-description');

    if (article && project.isOffset) {
      article.classList.add('md:mt-28');
    }
    if (img) {
      img.src = project.image;
      img.alt = project.title;
    }
    if (title) title.textContent = project.title;
    if (category) category.textContent = project.category;
    
    if (platformTag) {
      platformTag.textContent = project.platform;
      
      // Styling dynamique des badges selon la plateforme
      if (project.platform === 'mobile') {
        platformTag.classList.add('badge-secondary');
      } else if (project.platform === 'desktop') {
        platformTag.classList.add('badge-accent');
      } else {
        platformTag.classList.add('badge-primary');
      }
    }

    if (description) description.textContent = project.description;

    container.appendChild(clone);
  });
}