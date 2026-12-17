const en = {
  hero: {
    badge: "Premium Digital Solutions",
    titleLine1: "We build digital experiences",
    titleLine2: "that actually matter",
    subtitle:
      "From pixel-perfect websites to complex enterprise systems — we deliver modern, scalable, and high-impact solutions.",
  },
  explore: "Explore this service",
  why: {
    title: "Why Organizations Choose LO Platforms",
    subtitle:
      "We don’t just deliver code — we deliver clarity, performance, and long-term value.",
    items: [
      {
        title: "Strategy First",
        desc: "Every project starts with a deep understanding of your goals and users.",
      },
      {
        title: "Built to Scale",
        desc: "Solutions designed to grow effortlessly as your organization expands.",
      },
      {
        title: "Obsessed with Quality",
        desc: "Pixel-perfect design and clean, maintainable code are our standard.",
      },
    ],
  },
  cta: {
    title: "Ready to bring your vision to life?",
    description: "Let’s create something exceptional together.",
    button: "Start Your Project",
  },
  items: [
    {
      title: "Website Design",
      short: "Stunning, high-converting websites",
      description:
        "We craft beautiful, fast, and user-friendly websites that strengthen your brand and drive results.",
    },
    {
      title: "Web App Development",
      short: "Powerful & scalable web applications",
      description:
        "Custom web platforms built for performance, security, and seamless user experience.",
    },
    {
      title: "Mobile App Development",
      short: "iOS & Android apps that users love",
      description:
        "Native and cross-platform mobile apps designed for engagement and business growth.",
    },
    {
      title: "Technical Infrastructure",
      short: "Reliable & secure foundations",
      description:
        "Cloud architecture, DevOps, and robust backend systems that scale with your vision.",
    },
  ],
};

export type ServicesCopy = typeof en;

const fr: ServicesCopy = {
  hero: {
    badge: "Solutions numériques haut de gamme",
    titleLine1: "Nous créons des expériences numériques",
    titleLine2: "qui comptent vraiment",
    subtitle:
      "Des sites impeccables aux systèmes d’entreprise complexes — nous livrons des solutions modernes, évolutives et à fort impact.",
  },
  explore: "Explorer ce service",
  why: {
    title: "Pourquoi les organisations choisissent LO Platforms",
    subtitle:
      "Nous ne livrons pas seulement du code — nous apportons clarté, performance et valeur à long terme.",
    items: [
      {
        title: "La stratégie d’abord",
        desc: "Chaque projet commence par une compréhension approfondie de vos objectifs et de vos utilisateurs.",
      },
      {
        title: "Conçu pour évoluer",
        desc: "Des solutions pensées pour croître sans effort à mesure que votre organisation se développe.",
      },
      {
        title: "Obsédés par la qualité",
        desc: "Un design impeccable et un code propre et maintenable sont notre norme.",
      },
    ],
  },
  cta: {
    title: "Prêt à donner vie à votre vision ?",
    description: "Créons ensemble quelque chose d’exceptionnel.",
    button: "Démarrer votre projet",
  },
  items: [
    {
      title: "Conception de sites web",
      short: "Des sites superbes à forte conversion",
      description:
        "Nous créons des sites beaux, rapides et conviviaux qui renforcent votre marque et génèrent des résultats.",
    },
    {
      title: "Développement d’applications web",
      short: "Des applications web puissantes et évolutives",
      description:
        "Des plateformes web sur mesure conçues pour la performance, la sécurité et une expérience utilisateur fluide.",
    },
    {
      title: "Développement d’applications mobiles",
      short: "Des applications iOS et Android que les utilisateurs adorent",
      description:
        "Des applications mobiles natives et multiplateformes conçues pour l’engagement et la croissance de l’entreprise.",
    },
    {
      title: "Infrastructure technique",
      short: "Des fondations fiables et sécurisées",
      description:
        "Architecture infonuagique, DevOps et systèmes dorsaux robustes qui évoluent avec votre vision.",
    },
  ],
};

export const servicesCopy = { en, fr };
