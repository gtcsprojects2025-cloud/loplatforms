const en = {
  hero: {
    badge: "Trusted by 250+ companies",
    titleLine1: "Build the",
    titleHighlight: "Future",
    titleLine2: "of Digital",
    description:
      "We engineer powerful digital platforms that transform ideas into impact. Your vision, our expertise — together we create something extraordinary.",
    startProject: "Start your project",
    watchDemo: "Watch demo",
    servicesCta: "Our services",
    stats: [
      { value: "250+", label: "Projects" },
      { value: "50+", label: "Team members" },
      { value: "98%", label: "Retention rate" },
    ],
  },
  stats: [
    { label: "Systems Deployed", value: "250+" },
    { label: "Uptime Guaranteed", value: "99.9%" },
    { label: "Users Reached", value: "1.2M" },
    { label: "Security Audits", value: "100%" },
  ],
  mission: {
    eyebrow: "Our Mission",
    titleLine: "Beyond Digital",
    titleHighlight: "Products.",
    description:
      "We work closely with our clients to translate vision and ideas into powerful digital experiences that serve real-world needs.",
    badges: [
      "Zero-downtime architecture",
      "Enterprise security",
      "Global scalability",
    ],
    quote:
      '"From concept to deployment, our team ensures every solution is aligned with your goals and built for long-term success."',
    quoteAuthor: "Leadership Team",
    quoteOrg: "LO Platforms",
  },
  services: {
    eyebrow: "What We Do",
    title: "Core Capabilities",
    subtitle: "Comprehensive digital solutions tailored to your needs.",
    exploreAll: "Explore All Services",
    items: [
      {
        title: "Website Design",
        short: "Attractive websites that perform and deliver results.",
        features: ["Responsive Design", "SEO Optimized", "Fast Loading"],
      },
      {
        title: "Web App Development",
        short: "Powerful systems that streamline productivity and growth.",
        features: ["Scalable Architecture", "API Integration", "Real-time Data"],
      },
      {
        title: "Mobile App Development",
        short: "Seamless user experiences across iOS and Android.",
        features: ["Cross-platform", "Push Notifications", "Offline Mode"],
      },
      {
        title: "Technical Infrastructure",
        short: "A reliable technical backbone for your organization.",
        features: ["Cloud Native", "High Security", "24/7 Monitoring"],
      },
    ],
  },
  portfolio: {
    eyebrow: "Case Studies",
    title: "Strategic Portfolio",
    viewAll: "View All Work",
    items: [
      {
        title: "Global Ministry Portal",
        category: "Web Infrastructure",
        desc: "A unified CMS and distribution platform serving content to 50+ countries with localized caching.",
      },
      {
        title: "SecureAuth Enterprise",
        category: "Cybersecurity",
        desc: "High-security biometric authentication bridge for financial and sensitive data environments.",
      },
      {
        title: "DataStream Analytics",
        category: "Web App Development",
        desc: "Real-time visualization engine for complex logistical networks and supply chain monitoring.",
      },
    ],
  },
  team: {
    eyebrow: "The Team",
    title: "Expert Minds. Focused Mission.",
    subtitle:
      "Our team brings together senior architects, security experts, and designers who share a single vision.",
    cta: "Meet the Team",
    roles: {
      coo: "Chief Operations Officer",
      cto: "Chief Technology Officer",
      ceo: "Chief Executive Officer",
    },
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "Client Impact",
    subtitle: "What our clients say about working with us",
    items: [
      {
        quote:
          "LO Platforms didn't just build a website; they engineered a foundational system that transformed how we interact with our global community.",
        author: "David Richardson",
        org: "Director, Global Reach Initiative",
      },
      {
        quote:
          "Their focus on scalability saved us months of rework when our user base doubled overnight. They build for the future, not just today.",
        author: "Sarah Jenkins",
        org: "CTO, NextStream Media",
      },
    ],
  },
  cta: {
    badge: "Let's Work Together",
    title: "Ready to transform your digital presence?",
    description:
      "Let's create something extraordinary together. Get in touch, and we'll start building the future.",
    primary: "Start a Conversation",
    secondary: "View Our Work",
  },
};

export type HomeCopy = typeof en;

const fr: HomeCopy = {
  hero: {
    badge: "La confiance de plus de 250 entreprises",
    // "l’" must stay attached to its noun — the hero puts a line break after titleLine1
    titleLine1: "Bâtissez",
    titleHighlight: "l’avenir",
    titleLine2: "du numérique",
    description:
      "Nous concevons des plateformes numériques puissantes qui transforment les idées en résultats concrets. Votre vision, notre expertise — ensemble, nous créons quelque chose d’exceptionnel.",
    startProject: "Démarrer votre projet",
    watchDemo: "Voir la démo",
    servicesCta: "Nos services",
    stats: [
      { value: "250+", label: "Projets" },
      { value: "50+", label: "Membres d’équipe" },
      { value: "98%", label: "Taux de fidélisation" },
    ],
  },
  stats: [
    { label: "Systèmes déployés", value: "250+" },
    { label: "Disponibilité garantie", value: "99,9 %" },
    { label: "Utilisateurs atteints", value: "1,2 M" },
    { label: "Audits de sécurité", value: "100 %" },
  ],
  mission: {
    eyebrow: "Notre mission",
    titleLine: "Au-delà des produits",
    titleHighlight: "numériques.",
    description:
      "Nous travaillons en étroite collaboration avec nos clients pour traduire leur vision et leurs idées en expériences numériques puissantes qui répondent à des besoins concrets.",
    badges: [
      "Architecture sans interruption",
      "Sécurité d’entreprise",
      "Évolutivité mondiale",
    ],
    quote:
      "« De la conception au déploiement, notre équipe veille à ce que chaque solution soit alignée sur vos objectifs et conçue pour réussir à long terme. »",
    quoteAuthor: "L’équipe de direction",
    quoteOrg: "LO Platforms",
  },
  services: {
    eyebrow: "Ce que nous faisons",
    title: "Nos compétences clés",
    subtitle: "Des solutions numériques complètes, adaptées à vos besoins.",
    exploreAll: "Explorer tous les services",
    items: [
      {
        title: "Conception de sites web",
        short: "Des sites attrayants, performants et porteurs de résultats.",
        features: ["Design réactif", "Optimisé pour le SEO", "Chargement rapide"],
      },
      {
        title: "Développement d’applications web",
        short:
          "Des systèmes puissants qui optimisent la productivité et la croissance.",
        features: [
          "Architecture évolutive",
          "Intégration d’API",
          "Données en temps réel",
        ],
      },
      {
        title: "Développement d’applications mobiles",
        short: "Des expériences fluides sur iOS et Android.",
        features: ["Multiplateforme", "Notifications push", "Mode hors ligne"],
      },
      {
        title: "Infrastructure technique",
        short: "Une base technique fiable pour les organisations.",
        features: ["Natif cloud", "Haute sécurité", "Surveillance 24/7"],
      },
    ],
  },
  portfolio: {
    eyebrow: "Études de cas",
    title: "Portefeuille stratégique",
    viewAll: "Voir toutes nos réalisations",
    items: [
      {
        title: "Portail ministériel mondial",
        category: "Infrastructure web",
        desc: "Une plateforme unifiée de gestion de contenu et de diffusion servant du contenu à plus de 50 pays avec une mise en cache localisée.",
      },
      {
        title: "SecureAuth Enterprise",
        category: "Cybersécurité",
        desc: "Une passerelle d’authentification biométrique hautement sécurisée pour les environnements financiers et les données sensibles.",
      },
      {
        title: "DataStream Analytics",
        category: "Développement d’applications web",
        desc: "Un moteur de visualisation en temps réel pour les réseaux logistiques complexes et le suivi des chaînes d’approvisionnement.",
      },
    ],
  },
  team: {
    eyebrow: "L’équipe",
    title: "Des esprits experts. Une mission commune.",
    subtitle:
      "Notre équipe réunit des architectes chevronnés, des experts en sécurité et des designers qui partagent une même vision.",
    cta: "Rencontrer l’équipe",
    roles: {
      coo: "Directeur des opérations",
      cto: "Directeur de la technologie",
      ceo: "Chef de la direction",
    },
  },
  testimonials: {
    eyebrow: "Témoignages",
    title: "L’impact pour nos clients",
    subtitle: "Ce que nos clients disent de leur collaboration avec nous",
    items: [
      {
        quote:
          "LO Platforms n’a pas simplement créé un site web ; l’équipe a conçu un système fondamental qui a transformé notre façon d’interagir avec notre communauté mondiale.",
        author: "David Richardson",
        org: "Directeur, Global Reach Initiative",
      },
      {
        quote:
          "Leur souci de l’évolutivité nous a évité des mois de reprise lorsque notre base d’utilisateurs a doublé du jour au lendemain. Ils construisent pour l’avenir, pas seulement pour aujourd’hui.",
        author: "Sarah Jenkins",
        org: "Directrice technique, NextStream Media",
      },
    ],
  },
  cta: {
    badge: "Travaillons ensemble",
    title: "Prêt à transformer votre présence numérique ?",
    description:
      "Créons ensemble quelque chose d’exceptionnel. Contactez-nous et commençons à bâtir l’avenir.",
    primary: "Démarrer une conversation",
    secondary: "Voir nos réalisations",
  },

};

export const homeCopy = { en, fr };

