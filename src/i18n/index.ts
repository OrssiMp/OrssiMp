import type { Language } from "../types/portfolio.ts";
import { en } from "./en.ts";
import { type Translations } from "./types";
import { fr } from "./fr.ts";

const LANG_STORAGE_KEY = "orssimp-lang";

const dictionaries: Record<Language, Translations> = {
  fr,
  en,
};

let currentLang: Language = "fr";

export function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "fr" || saved === "en") return saved;
  } catch {
    // Stockage local indisponible
  }
  return "fr";
}

export function getCurrentLanguage(): Language {
  return currentLang;
}

export function getTranslations(lang: Language = currentLang): Translations {
  return dictionaries[lang];
}

export function updateDocumentMeta(lang: Language): void {
  const t = dictionaries[lang];
  document.documentElement.lang = lang;
  document.title = t.meta.title;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute("content", t.meta.description);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", t.meta.title);

  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute("content", t.meta.description);

  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale) ogLocale.setAttribute("content", lang === "fr" ? "fr_FR" : "en_US");

  const skipLink = document.querySelector(".skip-link");
  if (skipLink) skipLink.textContent = t.meta.skipLink;
}

export function setLanguage(lang: Language): void {
  currentLang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Stockage local indisponible
  }
  updateDocumentMeta(lang);
}
