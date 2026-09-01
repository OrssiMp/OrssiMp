export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'mobile' | 'tools';
  percentage: number;
  isSecondary?: boolean;
  iconClass?: string;
  svgIcon?: string; // Option SVG direct pour Prisma
  combinedIcons?: string[];
}

export const skillsList: Skill[] = [
  // Frontend Principaux
  { name: "Vue.js", category: "frontend", percentage: 68, iconClass: "devicon-vuejs-plain colored" },
  { name: "Nuxt.js", category: "frontend", percentage: 65, iconClass: "devicon-nuxtjs-plain colored" },
  { 
    name: "HTML5 / CSS3", 
    category: "frontend", 
    percentage: 88, 
    combinedIcons: ["devicon-html5-plain colored", "devicon-css3-plain colored"] 
  },
  { name: "JavaScript", category: "frontend", percentage: 85, iconClass: "devicon-javascript-plain colored" },
  { name: "TypeScript", category: "frontend", percentage: 68, iconClass: "devicon-typescript-plain colored" },

  // Frontend Secondaires
  { name: "React", category: "frontend", percentage: 60, isSecondary: true, iconClass: "devicon-react-original colored" },
  { name: "Next.js", category: "frontend", percentage: 55, isSecondary: true, iconClass: "devicon-nextjs-original" },
  { name: "Angular", category: "frontend", percentage: 50, isSecondary: true, iconClass: "devicon-angularjs-plain colored" },
  { name: "UI/UX Design", category: "frontend", percentage: 65, isSecondary: true, iconClass: "devicon-figma-plain colored" },
  { name: "Figma", category: "frontend", percentage: 25, isSecondary: true, iconClass: "devicon-figma-plain colored" },

  // Backend Principaux
  { name: "Laravel", category: "backend", percentage: 68, iconClass: "devicon-laravel-plain colored" },
  { name: "NestJS", category: "backend", percentage: 58, iconClass: "devicon-nestjs-plain colored" },
  { name: "Express", category: "backend", percentage: 65, iconClass: "devicon-express-original" },
  
  // Prisma avec SVG officiel inline pour garantir l'affichage
  { 
    name: "Prisma", 
    category: "backend", 
    percentage: 62, 
    svgIcon: `<svg class="w-6 h-6 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor"><path d="M20.25 18.084l-7.5-15.75a.75.75 0 00-1.35 0l-7.5 15.75a.75.75 0 00.273.953l7.5 4.5a.75.75 0 00.754 0l7.5-4.5a.75.75 0 00.323-.953zM12 21.082l-6.035-3.621 5.492-11.533 5.492 11.533L12 21.082z"/></svg>`
  },
  
  { name: "MySQL", category: "backend", percentage: 65, iconClass: "devicon-mysql-plain colored" },

  // Mobile Principaux
  { name: "Flutter", category: "mobile", percentage: 65, iconClass: "devicon-flutter-plain colored" },
  { name: "Dart", category: "mobile", percentage: 62, iconClass: "devicon-dart-plain colored" },

  // Outils & Versioning
  { name: "Git", category: "tools", percentage: 68, iconClass: "devicon-git-plain colored" },
  { name: "GitHub", category: "tools", percentage: 68, iconClass: "devicon-github-original" }
];

export function createSpinSVG(percentage: number): string {
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return `
    <div class="relative flex items-center justify-center w-9 h-9 shrink-0">
      <svg class="w-full h-full -rotate-90 transform overflow-visible" viewBox="0 0 36 36">
        <circle
          cx="18"
          cy="18"
          r="${radius}"
          class="text-base-300"
          stroke-width="3"
          stroke="currentColor"
          fill="transparent"
        />
        <circle
          cx="18"
          cy="18"
          r="${radius}"
          class="text-primary transition-all duration-1000 ease-out"
          stroke-width="3"
          stroke-dasharray="${circumference}"
          stroke-dashoffset="${strokeDashoffset}"
          stroke-linecap="round"
          stroke="currentColor"
          fill="transparent"
        />
      </svg>
      <span class="absolute text-[8.5px] font-bold text-base-content">${percentage}%</span>
    </div>
  `;
}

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

    const iconContainer = clone.querySelector('.skill-icon-container');
    const name = clone.querySelector('.skill-name');
    const type = clone.querySelector('.skill-type');
    const spinContainer = clone.querySelector('.skill-spin');

    if (iconContainer) {
      if (skill.combinedIcons && skill.combinedIcons.length > 1) {
        iconContainer.innerHTML = `
          <div class="relative w-7 h-7 flex items-center justify-center">
            <i class="${skill.combinedIcons[0]} text-xl absolute -left-1 -top-0.5 z-10 transition-transform group-hover:scale-110"></i>
            <i class="${skill.combinedIcons[1]} text-xl absolute left-1.5 top-1 z-0 opacity-80 transition-transform group-hover:scale-110"></i>
          </div>
        `;
      } else if (skill.svgIcon) {
        iconContainer.innerHTML = skill.svgIcon; // Rendu direct du SVG
      } else if (skill.iconClass) {
        iconContainer.innerHTML = `<i class="${skill.iconClass} text-2xl transition-transform group-hover:scale-110"></i>`;
      }
    }

    if (name) name.textContent = skill.name;
    if (type) type.textContent = skill.category.toUpperCase();
    if (spinContainer) spinContainer.innerHTML = createSpinSVG(skill.percentage);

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