type Translations = Record<string, any>;

let currentLang = 'fr';
let translations: Record<string, Translations> = {};

async function loadLanguage(lang: string): Promise<Translations> {
  if (!translations[lang]) {
    const res = await fetch(`/lang/${lang}.json`);
    translations[lang] = await res.json();
  }
  return translations[lang];
}

function getValueByPath(obj: any, path: string): string | undefined {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

async function updateLanguage(lang: string) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const t = await loadLanguage(lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      const val = getValueByPath(t, key);
      if (val) el.textContent = val;
    }
  });

  // Mettre à jour les tags de la section About si nécessaire
  const tagsContainer = document.getElementById('about-tags');
  if (tagsContainer && t.about?.tags) {
    tagsContainer.innerHTML = t.about.tags
      .map((tag: string) => `<span class="p-2.5 rounded-none text-[10px] uppercase badge badge-neutral">${tag}</span>`)
      .join('');
  }
}

export function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeIcon) {
    themeIcon.textContent = savedTheme === 'dark' ? 'light_mode' : 'dark_mode';
  }

  themeToggleBtn?.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    if (themeIcon) {
      themeIcon.textContent = newTheme === 'dark' ? 'light_mode' : 'dark_mode';
    }
  });
}

export function initI18n() {
  const langToggleBtn = document.getElementById('lang-toggle');
  
  langToggleBtn?.addEventListener('click', () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    updateLanguage(newLang);
  });

  updateLanguage(currentLang);
}
