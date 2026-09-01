export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'mobile' | 'tools';
  isSecondary?: boolean;
  iconClass: string;
}

export const skillsList: Skill[] = [
  // Frontend Principaux
  { name: "Vue.js", category: "frontend", iconClass: "devicon-vuejs-plain colored" },
  { name: "Nuxt.js", category: "frontend", iconClass: "devicon-nuxtjs-plain colored" },
  { name: "HTML5 / CSS3", category: "frontend", iconClass: "devicon-html5-plain colored" },
  { name: "JavaScript", category: "frontend", iconClass: "devicon-javascript-plain colored" },
  { name: "TypeScript", category: "frontend", iconClass: "devicon-typescript-plain colored" },

  // Frontend Secondaires
  { name: "React", category: "frontend", isSecondary: true, iconClass: "devicon-react-original colored" },
  { name: "Next.js", category: "frontend", isSecondary: true, iconClass: "devicon-nextjs-original" },
  { name: "Angular", category: "frontend", isSecondary: true, iconClass: "devicon-angularjs-plain colored" },

  // Backend Principaux
  { name: "Laravel", category: "backend", iconClass: "devicon-laravel-plain colored" },
  { name: "NestJS", category: "backend", iconClass: "devicon-nestjs-plain colored" },
  { name: "Express", category: "backend", iconClass: "devicon-express-original" },
  { name: "Prisma", category: "backend", iconClass: "devicon-prisma-original colored" },
  { name: "MySQL", category: "backend", iconClass: "devicon-mysql-plain colored" },

  // Mobile Principaux
  { name: "Flutter", category: "mobile", iconClass: "devicon-flutter-plain colored" },
  { name: "Dart", category: "mobile", iconClass: "devicon-dart-plain colored" },

  // Outils & Versioning (Affichés partout)
  { name: "Git", category: "tools", iconClass: "devicon-git-plain colored" },
  { name: "GitHub", category: "tools", iconClass: "devicon-github-original" }
];

export function renderSkills(activeCategory: 'frontend' | 'backend' | 'mobile' = 'frontend'): void {
  const primaryContainer = document.getElementById('primary-skills-container');
  const secondaryContainer = document.getElementById('secondary-skills-container');
  const template = document.getElementById('skill-card-template') as HTMLTemplateElement | null;

  if (!primaryContainer || !secondaryContainer || !template) return;

  primaryContainer.innerHTML = '';
  secondaryContainer.innerHTML = '';

  const filteredSkills = skillsList.filter(
    (s) => s.category === activeCategory || s.category === 'tools'
  );

  filteredSkills.forEach((skill) => {
    const clone = template.content.cloneNode(true) as HTMLElement;

    const icon = clone.querySelector('.skill-icon');
    const name = clone.querySelector('.skill-name');
    const type = clone.querySelector('.skill-type');

    if (icon) icon.className = `skill-icon ${skill.iconClass}`;
    if (name) name.textContent = skill.name;
    if (type) type.textContent = skill.category.toUpperCase();

    if (skill.isSecondary) {
      secondaryContainer.appendChild(clone);
    } else {
      primaryContainer.appendChild(clone);
    }
  });
}

export function initSkillsToggle(): void {
  const btnFrontend = document.getElementById('btn-frontend');
  const btnBackend = document.getElementById('btn-backend');
  const btnMobile = document.getElementById('btn-mobile');

  const activeClass = "px-3.5 py-1.5 rounded-sm font-semibold text-xs btn-sm transition-all bg-primary text-primary-content";
  const inactiveClass = "px-3.5 py-1.5 rounded-sm font-semibold text-xs btn-sm transition-all text-base-content/70 hover:text-base-content";

  btnFrontend?.addEventListener('click', () => {
    btnFrontend.className = activeClass;
    if (btnBackend) btnBackend.className = inactiveClass;
    if (btnMobile) btnMobile.className = inactiveClass;
    renderSkills('frontend');
  });

  btnBackend?.addEventListener('click', () => {
    btnBackend.className = activeClass;
    if (btnFrontend) btnFrontend.className = inactiveClass;
    if (btnMobile) btnMobile.className = inactiveClass;
    renderSkills('backend');
  });

  btnMobile?.addEventListener('click', () => {
    btnMobile.className = activeClass;
    if (btnFrontend) btnFrontend.className = inactiveClass;
    if (btnBackend) btnBackend.className = inactiveClass;
    renderSkills('mobile');
  });

  renderSkills('frontend');
}