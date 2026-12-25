import type { ProfileData } from "../types/portfolio.ts";

export const profile: ProfileData = {
  fullName: "MPIERE Orssi Delviniche",
  brand: "Orssi Mp.",
  handle: "OrssiMp",
  company: "MPC HubDevs",
  companyRole: {
    fr: "Développeur à MPC HubDevs",
    en: "Developer at MPC HubDevs",
  },
  siteUrl: "https://orssimp.github.io/OrssiMp/",
  email: "orssimpiere5@gmail.com",
  phone: "067627016",
  phoneHref: "tel:+242067627016",
  photoPath: "orssimp.jpg",
  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/OrssiMp",
      username: "@OrssiMp",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://cg.linkedin.com/in/orssi-mpiere",
      username: "orssi-mpiere",
    },
  ],
  role: {
    fr: "Développeur Web Junior Full-Stack et Mobile",
    en: "Junior Full-Stack Web & Mobile Developer",
  },
  secondaryRole: {
    fr: "Formateur en informatique",
    en: "IT Trainer",
  },
  domains: {
    fr: ["Développement Web", "Applications mobiles", "MPC HubDevs", "Formation en informatique"],
    en: ["Web Development", "Mobile Applications", "MPC HubDevs", "IT Training"],
  },
};
