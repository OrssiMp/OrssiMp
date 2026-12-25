export interface Translations {
  meta: {
    title: string;
    description: string;
    skipLink: string;
  };

  nav: {
    ariaLabel: string;
    projects: string;
    skills: string;
    experience: string;
    trainer: string;
    about: string;
    contact: string;
    talk: string;
    menuOpen: string;
    menuClose: string;
    themeToDark: string;
    themeToLight: string;
    langToggle: string;
  };

  hero: {
    eyebrow: string;
    title: string;
    intro: string;
    note: string;
    ctaProjects: string;
    ctaContact: string;
    photoAlt: string;
    domainsLabel: string;
    socialsLabel: string;
  };

  projects: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyBody: string;
    viewDetails: string;
    openDemo: string;
    openGithub: string;
    faviconCaption: string;

    status: {
      completed: string;
      "in-progress": string;
      archived: string;
    };

    modal: {
      close: string;
      context: string;
      features: string;
      technologies: string;
      techPending: string;
      challenges: string;
      solutions: string;
      githubPending: string;
      links: string;
    };
  };

  skills: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    primaryLabel: string;
    complementaryLabel: string;
    expandHint: string;
    countSingular: string;
    countPlural: string;
  };

  experience: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    scrollHint: string;
  };

  trainer: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    body: string;

    pillars: {
      title: string;
      description: string;
    }[];
  };

  about: {
    index: string;
    eyebrow: string;
    title: string;
    lead: string;
    p1: string;
    p2: string;
    p3: string;
    principlesTitle: string;
    principles: string[];
  };

  contact: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    copyEmail: string;
    copyPhone: string;
    copied: string;
    sendEmail: string;
    callNow: string;
    socialsLabel: string;
  };

  footer: {
    rights: string;
    tagline: string;
    backToTop: string;
  };
}