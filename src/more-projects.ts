const projects = [
  {
    title: "IMMOcool",
    description:
      "Plateforme immobilière avec recherche dynamique, filtres avancés et gestion d'annonces.",
    image: "/images/projects/immocool.jpg",
    technologies: ["Vue.js", "Express", "Tailwind CSS"],
    role: "Lead Developer",
    status: "En production",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/example/immocool",
  },
  {
    title: "Smart File Manager",
    description:
      "Extension VS Code pour la création rapide de fichiers et la gestion avancée de templates.",
    image: "", // Pas d'image -> le composant image ne s'affichera pas
    technologies: ["TypeScript", "VS Code API"],
    role: "Créateur & Mainteneur",
    status: "Version 1.0 disponible",
    demoUrl: "",
    repoUrl: "https://github.com/example/smart-file-manager",
  },
];

function renderProjects(projectList) {
  const container = document.getElementById("projects-container");
  const template = document.getElementById("project-card-template");

  container.innerHTML = "";

  projectList.forEach((project) => {
    // Clonage du contenu du template
    const clone = template.content.cloneNode(true);

    // Gestion conditionnelle de l'image
    const imageWrapper = clone.querySelector(".card-image-wrapper");
    const image = clone.querySelector(".card-image");

    if (project.image && project.image.trim() !== "") {
      image.src = project.image;
      image.alt = project.title;
    } else {
      imageWrapper.classList.add("is-hidden");
    }

    // Remplissage des textes
    clone.querySelector(".card-title").textContent = project.title;
    clone.querySelector(".card-description").textContent = project.description;
    clone.querySelector(".card-role").textContent = project.role;
    clone.querySelector(".card-status").textContent = project.status;

    // Ajout des tags / technologies
    const tagsContainer = clone.querySelector(".card-tags");
    project.technologies.forEach((tech) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = tech;
      tagsContainer.appendChild(tag);
    });

    // Gestion des liens
    const demoBtn = clone.querySelector(".card-link-demo");
    const repoBtn = clone.querySelector(".card-link-repo");

    if (project.demoUrl) {
      demoBtn.href = project.demoUrl;
    } else {
      demoBtn.style.display = "none";
    }

    if (project.repoUrl) {
      repoBtn.href = project.repoUrl;
    } else {
      repoBtn.style.display = "none";
    }

    // Injection dans le DOM
    container.appendChild(clone);
  });
}

// Initialisation au chargement de la page
document.addEventListener("DOMContentLoaded", () => {
  renderProjects(projects);
});
// Gérer l'affichage de l'image ou du placeholder
if (project.image && project.image.trim() !== "") {
  cardImage.src = project.image;
  cardImage.alt = project.title;
  cardImage.classList.remove("hidden");
  cardPlaceholder.classList.add("hidden");
} else {
  cardImage.classList.add("hidden");
  cardPlaceholder.classList.remove("hidden");
}

// Gérer la catégorie sur l'élément de la carte pour le filtre
cardElement.dataset.category = project.type; // 'hobby' | 'learning'

// Logique de sélection des onglets / filtres
const filterTabs = document.querySelectorAll(".filter-tab");
filterTabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    const target = e.currentTarget as HTMLElement;
    const filter = target.dataset.filter;

    // Mise à jour de l'onglet actif
    filterTabs.forEach((t) => t.classList.remove("tab-active"));
    target.classList.add("tab-active");

    // Filtrage des cartes
    const cards = document.querySelectorAll("#projects-container article");
    cards.forEach((card: Element) => {
      const htmlCard = card as HTMLElement;
      if (filter === "all" || htmlCard.dataset.category === filter) {
        htmlCard.classList.remove("hidden");
      } else {
        htmlCard.classList.add("hidden");
      }
    });
  });
});
