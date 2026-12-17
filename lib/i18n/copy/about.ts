const en = {
  hero: {
    badge: "EST. 2020",
    titleLine1: "We don't just build websites.",
    titleLine2: "We engineer",
    titleHighlight: "digital futures.",
    subtitle:
      "LO Platforms is a strategic technology partner helping organizations and ministries thrive in the digital age.",
  },
  story: {
    eyebrow: "OUR STORY",
    titleLine1: "Building with purpose,",
    titleLine2: "delivering with excellence.",
    paragraphs: [
      "At LO Platforms, we believe technology should be more than functional — it should be transformative. We create digital systems that don't just work today but continue to deliver value for years to come.",
      "Our team combines deep technical expertise with strategic thinking and creative excellence to deliver solutions for forward-thinking organizations and ministries.",
    ],
  },
  stats: [
    { value: "50+", label: "Projects Delivered" },
    { value: "1.2M+", label: "Users Reached" },
    { value: "99.9%", label: "Uptime Average" },
    { value: "4", label: "Countries Served" },
  ],
  values: {
    eyebrow: "OUR PRINCIPLES",
    title: "What drives everything we do",
    items: [
      {
        title: "Purpose-Driven",
        desc: "Every solution is built with clear business and impact objectives.",
      },
      {
        title: "Excellence First",
        desc: "We maintain the highest standards in design, code, and delivery.",
      },
      {
        title: "Future-Focused",
        desc: "Building systems that scale and evolve with your growth.",
      },
      {
        title: "People-Centered",
        desc: "Technology should serve people, not the other way around.",
      },
    ],
  },
  leadership: {
    eyebrow: "LEADERSHIP",
    title: "The minds behind the mission",
    roles: {
      coo: "Chief Operations Officer",
      cto: "Chief Technology Officer",
      ceo: "Chief Executive Officer",
    },
    bios: {
      coo: "Strategic leader with more than 15 years of experience driving operational excellence.",
      cto: "Visionary engineer passionate about scalable and secure systems.",
      ceo: "Entrepreneurial leader focused on digital transformation.",
    },
  },
  cta: {
    title: "Let's build something meaningful together",
    description:
      "Whether you're a growing business or a large organization, we're ready to partner with you.",
    button: "Start a Project",
  },
};

export type AboutCopy = typeof en;

const fr: AboutCopy = {
  hero: {
    badge: "DEPUIS 2020",
    titleLine1: "Nous ne créons pas seulement des sites web.",
    titleLine2: "Nous bâtissons",
    titleHighlight: "l’avenir numérique.",
    subtitle:
      "LO Platforms est un partenaire technologique stratégique qui aide les organisations et les ministères à prospérer à l’ère du numérique.",
  },
  story: {
    eyebrow: "NOTRE HISTOIRE",
    titleLine1: "Bâtir avec intention,",
    titleLine2: "livrer avec excellence.",
    paragraphs: [
      "Chez LO Platforms, nous croyons que la technologie doit aller au-delà de la simple fonctionnalité — elle doit être transformatrice. Nous créons des systèmes numériques qui ne se contentent pas de fonctionner aujourd’hui, mais qui continuent de générer de la valeur pendant des années.",
      "Notre équipe allie une expertise technique approfondie à une réflexion stratégique et à une excellence créative pour livrer des solutions aux organisations et aux ministères avant-gardistes.",
    ],
  },
  stats: [
    { value: "50+", label: "Projets livrés" },
    { value: "1,2 M+", label: "Utilisateurs atteints" },
    { value: "99,9 %", label: "Disponibilité moyenne" },
    { value: "4", label: "Pays desservis" },
  ],
  values: {
    eyebrow: "NOS PRINCIPES",
    title: "Ce qui guide tout ce que nous faisons",
    items: [
      {
        title: "Guidés par un objectif",
        desc: "Chaque solution est conçue avec des objectifs d’affaires et d’impact clairs.",
      },
      {
        title: "L’excellence avant tout",
        desc: "Nous maintenons les plus hauts standards en design, en code et en livraison.",
      },
      {
        title: "Tournés vers l’avenir",
        desc: "Des systèmes qui évoluent et s’adaptent à votre croissance.",
      },
      {
        title: "Centrés sur les personnes",
        desc: "La technologie doit servir les personnes, et non l’inverse.",
      },
    ],
  },
  leadership: {
    eyebrow: "DIRECTION",
    title: "Les esprits derrière la mission",
    roles: {
      coo: "Directeur des opérations",
      cto: "Directeur de la technologie",
      ceo: "Chef de la direction",
    },
    bios: {
      coo: "Leader stratégique avec plus de 15 ans d’expérience en excellence opérationnelle.",
      cto: "Ingénieur visionnaire passionné par les systèmes évolutifs et sécurisés.",
      ceo: "Leader entrepreneurial axé sur la transformation numérique.",
    },
  },
  cta: {
    title: "Bâtissons ensemble quelque chose de significatif",
    description:
      "Que vous soyez une entreprise en croissance ou une grande organisation, nous sommes prêts à collaborer avec vous.",
    button: "Démarrer un projet",
  },
};

export const aboutCopy = { en, fr };
