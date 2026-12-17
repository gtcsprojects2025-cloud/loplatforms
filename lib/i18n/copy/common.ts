const en = {
  nav: {
    home: "Home",
    about: "About",
    aboutUs: "About Us",
    services: "Services",
    blog: "Blog",
    faq: "FAQ",
    contact: "Contact",
    startProject: "Start a Project",
    toggleMenu: "Toggle menu",
    language: "Language",
    serviceAll: "All Services",
    serviceWebsiteDesign: "Website Design",
    serviceWebApp: "Web App Development",
    serviceMobileApp: "Mobile App Development",
    serviceInfrastructure: "Technical Infrastructure",
    serviceGuide: "Web Application Guide",
  },
  footer: {
    tagline:
      "Engineering scalable systems that power growth, efficiency, and transformation for forward-thinking organizations.",
    company: "Company",
    aboutUs: "About Us",
    services: "Services",
    portfolio: "Portfolio",
    faq: "FAQ",
    getInTouch: "Get in Touch",
    email: "Email",
    phone: "Phone",
    office: "Office",
    rights: "All Rights Reserved.",
    builtWith: "Built with precision • Designed for impact",
  },
  // Blog newsletter sign-up feedback (see app/components/newsletterForm.tsx)
  newsletter: {
    emailLabel: "Email address",
    sending: "Subscribing...",
    success: "Thanks! You're on the list.",
    error: "Something went wrong. Please try again.",
  },
};

export type CommonCopy = typeof en;

const fr: CommonCopy = {
  nav: {
    home: "Accueil",
    about: "À propos",
    aboutUs: "À propos",
    services: "Services",
    blog: "Blogue",
    faq: "FAQ",
    contact: "Contact",
    startProject: "Démarrer un projet",
    toggleMenu: "Ouvrir le menu",
    language: "Langue",
    serviceAll: "Tous les services",
    serviceWebsiteDesign: "Conception de sites web",
    serviceWebApp: "Développement d’applications web",
    serviceMobileApp: "Développement d’applications mobiles",
    serviceInfrastructure: "Infrastructure technique",
    serviceGuide: "Guide des applications web",
  },
  footer: {
    tagline:
      "Nous concevons des systèmes évolutifs qui stimulent la croissance, l’efficacité et la transformation des organisations avant-gardistes.",
    company: "Entreprise",
    aboutUs: "À propos",
    services: "Services",
    portfolio: "Réalisations",
    faq: "FAQ",
    getInTouch: "Nous joindre",
    email: "Courriel",
    phone: "Téléphone",
    office: "Bureau",
    rights: "Tous droits réservés.",
    builtWith: "Conçu avec précision • Pensé pour l’impact",
  },
  newsletter: {
    emailLabel: "Adresse courriel",
    sending: "Inscription...",
    success: "Merci ! Vous êtes inscrit.",
    error: "Une erreur est survenue. Veuillez réessayer.",
  },
};

export const commonCopy = { en, fr };
