import "./style.css";
import { initTheme } from "./theme";
import { initI18n } from "./i18n";
import { renderProjects } from "./projects";
import { initSkillsToggle } from "./skills";

const base = "/OrssiMp/";

const logoUrl = base + "orssimp.jpg";
const portraitID = "orssiProfil";

const imgProfils = document.querySelectorAll<HTMLImageElement>("[data-id]");

imgProfils?.forEach((img) => {
  if (img.dataset.id === portraitID) {
    img.src = logoUrl;
  }
});

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initI18n();
  renderProjects();
  initSkillsToggle();
});
