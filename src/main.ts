import "./style.css";
import { initTheme } from "./theme";
import { initI18n } from "./i18n";
import { renderProjects } from "./projects";
import { initSkillsToggle } from "./skills";

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initI18n();
  renderProjects();
  initSkillsToggle();
});