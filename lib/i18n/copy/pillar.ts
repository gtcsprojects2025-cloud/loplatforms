export const pillarSectionIds = [
  "when-you-need-one",
  "website-vs-web-app",
  "what-we-build",
  "nigerian-market",
  "performance",
  "payments",
  "integrations",
  "why-projects-fail",
  "our-process",
  "security",
  "cost",
  "custom-vs-offtheshelf",
  "choosing-company",
  "what-to-expect",
  "faq",
] as const;

const en = {
  breadcrumbHome: "Home",
  breadcrumbCurrent: "Web Application Development",
  badge: "Pillar Guide",
  title: "Web Application Development Company in Nigeria",
  intro:
    "Web applications built around your business, your users, and the realities of operating in Nigeria. A good web application should do more than look professional on a phone — it should make your business easier to run.",
  cta: "Start a Project",
  readGuide: "Read the Guide",
  introParagraphs: [
    "Whether you need a customer portal, business dashboard, e-commerce platform, booking system, SaaS product, internal workflow application, marketplace, or another custom digital system, the work starts with understanding what the application needs to accomplish — not simply deciding which technology to use.",
    "This matters even more when building for Nigerian users. Your customers may access your application from mobile devices and variable network conditions. Your business may depend on local payment services, WhatsApp, SMS, accounting software, logistics providers, or other third-party systems. Your application may also handle customer information that needs to be managed responsibly.",
    "So web application development is not simply about writing code. It is about building a system that works in the environment where your business actually operates.",
  ],
  toc: [
    "When Does a Business Need One?",
    "Website vs Web Application",
    "What We Build",
    "Building for Nigeria",
    "Performance Is Part of the Product",
    "Payment Integration",
    "Fitting Into Your Business",
    "Why Projects Go Wrong",
    "Our Development Process",
    "Security & Data Protection",
    "Cost in Nigeria",
    "Custom vs Off-the-Shelf",
    "How to Choose a Company",
    "What to Expect",
    "FAQ",
  ],
  whenYouNeed: {
    eyebrow: "Section 01",
    title: "When Does a Business Need a Web Application?",
    intro:
      "You may not need a web application because you want to add another piece of technology to your business. You may need one because your current way of working has stopped being practical.",
    painPoints: [
      "Your staff repeatedly enter the same information into different systems.",
      "Customers have to call or message your team for information they should access themselves.",
      "Important business processes are managed through spreadsheets.",
      "Different departments work with disconnected tools.",
      "Payments, orders, or applications require manual reconciliation.",
      "Managers lack a reliable view of what is happening across the business.",
      "Your customers need accounts, dashboards, or personalised information.",
      "You need approvals, notifications, or automated workflows.",
      "Your existing software forces your business to work around it.",
      "You have an idea for a digital product that could become a SaaS platform or marketplace.",
    ],
    callout:
      "A web application can bring these processes into one system. Instead of moving information between spreadsheets, emails, WhatsApp messages, and separate applications, the right system can give users a structured way to perform their tasks and give the business a central source of information.",
    questionLead: "The important question is not simply “Do we need a website?” It is:",
    questionBold: "“What does our business need users and staff to be able to do?”",
    linkIdea: "Turning an idea into a web application",
    linkTimeline: "How long development takes",
  },
  websiteVsApp: {
    eyebrow: "Section 02",
    title: "Website vs Web Application: What's the Difference?",
    intro:
      "A website and a web application can look similar in a browser, but they serve very different purposes.",
    websiteLabel: "A conventional website",
    websiteDesc: "Primarily designed to provide information.",
    websiteItems: [
      "Company information",
      "Services",
      "Product information",
      "Blog articles",
      "Contact details",
      "Locations",
      "Portfolios",
      "Landing pages",
    ],
    appLabel: "A web application",
    appDesc: "Built around interaction, data, and business logic.",
    appItems: [
      "Create an account",
      "Log in",
      "Submit information",
      "Make payments",
      "Manage records",
      "Track orders",
      "Access personalised dashboards",
      "Complete workflows",
    ],
    highlightLead: "A website tells people about your business. A web application lets people",
    highlightEmphasis: "do something",
    highlightEnd: "with your business.",
    paragraph:
      "If customers need to log in, employees need different permissions, transactions need to be processed, records need to be created and updated, or business workflows need to be automated, you are likely dealing with a web application rather than a simple website. And the complexity can grow quickly: a customer portal with authentication and a few workflows is very different from a multi-vendor marketplace handling payments, inventory, delivery, notifications, reporting, and several categories of users.",
    noteLead: "For a full comparison, read",
    noteLinkOne: "what a web application is and how it differs from a website",
    noteMiddle: "and",
    noteLinkTwo: "web applications vs WordPress",
  },
  whatWeBuild: {
    eyebrow: "Section 03",
    title: "What We Can Build",
    intro:
      "Web applications can support almost any process that can be represented digitally. The right approach depends on your users, workflows, data, and business requirements.",
    items: [
      {
        title: "Customer & Client Portals",
        desc: "Give customers a secure place to interact with your business without having to contact your staff for every request.",
        items: [
          "Manage profiles",
          "Submit requests",
          "View account info",
          "Make payments",
          "Track progress",
          "Download documents",
        ],
      },
      {
        title: "Business Dashboards",
        desc: "Turn operational information into something managers and teams can actually use.",
        items: [
          "Sales info",
          "Customer records",
          "Inventory",
          "Financial data",
          "Operational metrics",
          "Reports",
        ],
      },
      {
        title: "Internal Business Applications",
        desc: "If your business relies heavily on manual processes, a custom application can bring them into one system.",
        items: [
          "Approvals",
          "Employee portals",
          "Inventory",
          "Document management",
          "Workflow automation",
          "Internal CRM",
        ],
      },
      {
        title: "SaaS Platforms",
        desc: "If you have an idea for software multiple customers could subscribe to, we can turn the concept into a product.",
        items: [
          "User accounts",
          "Subscriptions",
          "Permissions",
          "Billing",
          "Analytics",
          "Infrastructure",
        ],
      },
      {
        title: "E-commerce Applications",
        desc: "Modern e-commerce involves more than displaying products and accepting payments.",
        items: ["Customers", "Products", "Inventory", "Orders", "Delivery", "Refunds"],
      },
      {
        title: "Booking & Reservation Systems",
        desc: "For businesses that need customers to schedule services, appointments, or resources online.",
        items: [
          "Availability",
          "User accounts",
          "Booking flows",
          "Payments",
          "Notifications",
          "Admin",
        ],
      },
      {
        title: "Marketplaces",
        desc: "A marketplace may need different systems for buyers, sellers, admins, and sometimes logistics partners.",
        items: [
          "Accounts",
          "Listings",
          "Search",
          "Transactions",
          "Commissions",
          "Reviews",
        ],
      },
      {
        title: "Industry-Specific Platforms",
        desc: "Sometimes your process doesn't fit a category. That's where custom development becomes useful.",
        items: [
          "Designed around your workflow",
          "No forced process changes",
          "Built for how your team really works",
        ],
      },
    ],
  },
  nigerianMarket: {
    eyebrow: "Section 04",
    title: "Building Web Applications for the Nigerian Market",
    intro:
      "A web application can function correctly from a developer's perspective and still provide a poor experience for its users. This is particularly important in Nigeria.",
    gsmaLead:
      "GSMA research shows that although mobile network coverage has expanded substantially, a large proportion of Nigerians remain offline, while affordability, smartphone ownership, and other barriers continue to affect mobile internet adoption. That means",
    gsmaBold: "“mobile-friendly” is only the starting point.",
    cards: [
      {
        title: "The Devices People Use",
        content:
          "An application designed and tested only on powerful modern devices may behave very differently on lower-specification smartphones.",
      },
      {
        title: "Connectivity",
        content:
          "Users may experience slower or inconsistent connections. Performance can determine whether someone completes a form or abandons the application.",
      },
      {
        title: "Data Consumption",
        content:
          "Large images, unnecessary JavaScript, and inefficient API requests can make an application unnecessarily expensive or frustrating to use.",
      },
      {
        title: "Failure States",
        content:
          "What happens if the connection disappears mid-form? What if a payment request takes longer than expected? What if the user refreshes?",
      },
      {
        title: "Mobile-First Workflows",
        content:
          "The most important actions should remain easy to perform on smaller screens — thinking about the actual task, not just shrinking a desktop interface.",
      },
    ],
  },
  performance: {
    eyebrow: "Section 05",
    title: "Performance Is Part of the Product",
    intro:
      "A web application isn't fast because someone has added the word 'fast' to the requirements document. Performance is the result of decisions made throughout the application.",
    listLead: "Depending on the project, that can involve:",
    list: [
      "Efficient front-end code",
      "Optimised images and assets",
      "Caching",
      "Efficient database queries",
      "API optimisation",
      "Sensible loading strategies",
      "Minimising unnecessary network requests",
      "Appropriate infrastructure",
      "Performance monitoring",
    ],
    closingLead:
      "The goal is not to apply every optimisation technique to every project, but to understand",
    closingBold:
      "how your users access the application and where performance actually matters",
    closingEnd:
      ". For a Nigerian business, that may mean paying particular attention to mobile devices, bandwidth, and unreliable connections.",
  },

};

export type PillarCopy = typeof en;

const fr: PillarCopy = {
  breadcrumbHome: "Accueil",
  breadcrumbCurrent: "Développement d’applications web",
  badge: "Guide de référence",
  title: "Entreprise de développement d’applications web au Nigéria",
  intro:
    "Des applications web pensées autour de votre entreprise, de vos utilisateurs et des réalités du marché nigérian. Une bonne application web doit faire plus que paraître professionnelle sur un téléphone — elle doit rendre votre entreprise plus facile à gérer.",
  cta: "Démarrer un projet",
  readGuide: "Lire le guide",
  introParagraphs: [
    "Que vous ayez besoin d’un portail client, d’un tableau de bord d’entreprise, d’une plateforme de commerce en ligne, d’un système de réservation, d’un produit SaaS, d’une application de flux de travail interne, d’une place de marché ou de tout autre système numérique sur mesure, le travail commence par la compréhension de ce que l’application doit accomplir — et non par le simple choix de la technologie à utiliser.",
    "Cela compte encore davantage lorsqu’on conçoit pour des utilisateurs nigérians. Vos clients peuvent accéder à votre application depuis des appareils mobiles et dans des conditions de réseau variables. Votre entreprise peut dépendre de services de paiement locaux, de WhatsApp, de SMS, de logiciels comptables, de prestataires logistiques ou d’autres systèmes tiers. Votre application peut aussi traiter des informations clients qui doivent être gérées de manière responsable.",
    "Le développement d’applications web ne consiste donc pas simplement à écrire du code. Il s’agit de bâtir un système qui fonctionne dans l’environnement où votre entreprise opère réellement.",
  ],
  toc: [
    "Quand une entreprise en a-t-elle besoin ?",
    "Site web vs application web",
    "Ce que nous pouvons créer",
    "Concevoir pour le Nigéria",
    "La performance fait partie du produit",
    "Intégration des paiements",
    "S’intégrer à votre entreprise",
    "Pourquoi les projets échouent",
    "Notre processus de développement",
    "Sécurité et protection des données",
    "Les coûts au Nigéria",
    "Sur mesure vs solution prête à l’emploi",
    "Comment choisir une entreprise",
    "À quoi s’attendre",
    "FAQ",
  ],
  whenYouNeed: {
    eyebrow: "Section 01",
    title: "Quand une entreprise a-t-elle besoin d’une application web ?",
    intro:
      "Vous n’avez peut-être pas besoin d’une application web parce que vous souhaitez ajouter une technologie de plus à votre entreprise. Vous en avez peut-être besoin parce que votre façon actuelle de travailler n’est plus pratique.",
    painPoints: [
      "Vos employés saisissent plusieurs fois les mêmes informations dans différents systèmes.",
      "Les clients doivent appeler ou écrire à votre équipe pour obtenir des informations auxquelles ils devraient avoir accès eux-mêmes.",
      "Des processus d’affaires importants sont gérés dans des feuilles de calcul.",
      "Différents services travaillent avec des outils déconnectés.",
      "Les paiements, les commandes ou les demandes exigent un rapprochement manuel.",
      "Les gestionnaires n’ont pas une vue fiable de ce qui se passe dans l’entreprise.",
      "Vos clients ont besoin de comptes, de tableaux de bord ou d’informations personnalisées.",
      "Vous avez besoin d’approbations, de notifications ou de flux de travail automatisés.",
      "Votre logiciel actuel oblige votre entreprise à s’adapter à lui.",
      "Vous avez une idée de produit numérique qui pourrait devenir une plateforme SaaS ou une place de marché.",
    ],
    callout:
      "Une application web peut réunir ces processus dans un seul système. Au lieu de déplacer l’information entre des feuilles de calcul, des courriels, des messages WhatsApp et des applications distinctes, le bon système peut offrir aux utilisateurs une façon structurée d’accomplir leurs tâches et donner à l’entreprise une source centrale d’information.",
    questionLead:
      "La question importante n’est pas simplement « Avons-nous besoin d’un site web ? » Mais plutôt :",
    questionBold:
      "« De quoi nos utilisateurs et notre personnel ont-ils besoin pour agir ? »",
    linkIdea: "Transformer une idée en application web",
    linkTimeline: "Combien de temps prend le développement",
  },
  websiteVsApp: {
    eyebrow: "Section 02",
    title: "Site web vs application web : quelle différence ?",
    intro:
      "Un site web et une application web peuvent se ressembler dans un navigateur, mais ils servent des objectifs très différents.",
    websiteLabel: "Un site web classique",
    websiteDesc: "Conçu principalement pour fournir de l’information.",
    websiteItems: [
      "Informations sur l’entreprise",
      "Services",
      "Informations sur les produits",
      "Articles de blogue",
      "Coordonnées",
      "Emplacements",
      "Portfolios",
      "Pages d’atterrissage",
    ],
    appLabel: "Une application web",
    appDesc:
      "Construite autour de l’interaction, des données et de la logique métier.",
    appItems: [
      "Créer un compte",
      "Se connecter",
      "Soumettre des informations",
      "Effectuer des paiements",
      "Gérer des dossiers",
      "Suivre des commandes",
      "Accéder à des tableaux de bord personnalisés",
      "Compléter des flux de travail",
    ],
    highlightLead:
      "Un site web parle de votre entreprise aux gens. Une application web permet aux gens de",
    highlightEmphasis: "faire quelque chose",
    highlightEnd: "avec votre entreprise.",
    paragraph:
      "Si les clients doivent se connecter, si les employés ont besoin de permissions différentes, si des transactions doivent être traitées, si des dossiers doivent être créés et mis à jour, ou si des flux de travail doivent être automatisés, vous avez probablement affaire à une application web plutôt qu’à un simple site web. Et la complexité peut croître rapidement : un portail client avec authentification et quelques flux de travail est très différent d’une place de marché multi-vendeurs gérant les paiements, les stocks, la livraison, les notifications, les rapports et plusieurs catégories d’utilisateurs.",
    noteLead: "Pour une comparaison complète, lisez",
    noteLinkOne:
      "ce qu’est une application web et en quoi elle diffère d’un site web",
    noteMiddle: "et",
    noteLinkTwo: "applications web vs WordPress",
  },
  whatWeBuild: {
    eyebrow: "Section 03",
    title: "Ce que nous pouvons créer",
    intro:
      "Les applications web peuvent soutenir presque tout processus représentable numériquement. La bonne approche dépend de vos utilisateurs, de vos flux de travail, de vos données et de vos exigences d’affaires.",
    items: [
      {
        title: "Portails clients",
        desc: "Offrez aux clients un espace sécurisé pour interagir avec votre entreprise sans devoir contacter votre personnel pour chaque demande.",
        items: [
          "Gérer les profils",
          "Soumettre des demandes",
          "Consulter les informations du compte",
          "Effectuer des paiements",
          "Suivre l’avancement",
          "Télécharger des documents",
        ],
      },
      {
        title: "Tableaux de bord d’entreprise",
        desc: "Transformez l’information opérationnelle en données que les gestionnaires et les équipes peuvent réellement utiliser.",
        items: [
          "Informations sur les ventes",
          "Dossiers clients",
          "Stocks",
          "Données financières",
          "Indicateurs opérationnels",
          "Rapports",
        ],
      },
      {
        title: "Applications internes",
        desc: "Si votre entreprise dépend fortement de processus manuels, une application sur mesure peut les réunir dans un seul système.",
        items: [
          "Approbations",
          "Portails employés",
          "Stocks",
          "Gestion documentaire",
          "Automatisation des flux",
          "CRM interne",
        ],
      },
      {
        title: "Plateformes SaaS",
        desc: "Si vous avez une idée de logiciel auquel plusieurs clients pourraient s’abonner, nous pouvons transformer le concept en produit.",
        items: [
          "Comptes utilisateurs",
          "Abonnements",
          "Permissions",
          "Facturation",
          "Analyses",
          "Infrastructure",
        ],
      },
      {
        title: "Applications de commerce en ligne",
        desc: "Le commerce en ligne moderne va bien au-delà de l’affichage de produits et de l’acceptation des paiements.",
        items: ["Clients", "Produits", "Stocks", "Commandes", "Livraison", "Remboursements"],
      },
      {
        title: "Systèmes de réservation",
        desc: "Pour les entreprises dont les clients doivent réserver en ligne des services, des rendez-vous ou des ressources.",
        items: [
          "Disponibilités",
          "Comptes utilisateurs",
          "Parcours de réservation",
          "Paiements",
          "Notifications",
          "Administration",
        ],
      },
      {
        title: "Places de marché",
        desc: "Une place de marché peut nécessiter des systèmes différents pour les acheteurs, les vendeurs, les administrateurs et parfois les partenaires logistiques.",
        items: [
          "Comptes",
          "Annonces",
          "Recherche",
          "Transactions",
          "Commissions",
          "Avis",
        ],
      },
      {
        title: "Plateformes sectorielles",
        desc: "Parfois, votre processus n’entre dans aucune catégorie. C’est là que le développement sur mesure devient utile.",
        items: [
          "Conçu autour de votre flux de travail",
          "Aucun changement de processus imposé",
          "Bâti pour la façon dont votre équipe travaille vraiment",
        ],
      },
    ],
  },
  nigerianMarket: {
    eyebrow: "Section 04",
    title: "Concevoir des applications web pour le marché nigérian",
    intro:
      "Une application web peut fonctionner correctement du point de vue d’un développeur et offrir malgré tout une mauvaise expérience à ses utilisateurs. C’est particulièrement important au Nigéria.",
    gsmaLead:
      "Les recherches de la GSMA montrent que, bien que la couverture des réseaux mobiles se soit considérablement étendue, une grande partie des Nigérians reste hors ligne, tandis que l’accessibilité financière, la possession d’un téléphone intelligent et d’autres obstacles continuent de freiner l’adoption d’Internet mobile. Cela signifie que",
    gsmaBold: "« compatible mobile » n’est qu’un point de départ.",
    cards: [
      {
        title: "Les appareils utilisés",
        content:
          "Une application conçue et testée uniquement sur des appareils modernes puissants peut se comporter très différemment sur des téléphones de gamme inférieure.",
      },
      {
        title: "La connectivité",
        content:
          "Les utilisateurs peuvent connaître des connexions lentes ou instables. La performance peut déterminer si une personne termine un formulaire ou abandonne l’application.",
      },
      {
        title: "La consommation de données",
        content:
          "Des images volumineuses, du JavaScript inutile et des requêtes API inefficaces peuvent rendre une application inutilement coûteuse ou frustrante à utiliser.",
      },
      {
        title: "Les états d’échec",
        content:
          "Que se passe-t-il si la connexion disparaît en cours de formulaire ? Si une demande de paiement prend plus de temps que prévu ? Si l’utilisateur actualise la page ?",
      },
      {
        title: "Des parcours pensés mobile d’abord",
        content:
          "Les actions les plus importantes doivent rester faciles à réaliser sur petit écran — en pensant à la tâche réelle, et non en réduisant simplement une interface de bureau.",
      },
    ],
  },
  performance: {
    eyebrow: "Section 05",
    title: "La performance fait partie du produit",
    intro:
      "Une application web n’est pas rapide parce que quelqu’un a ajouté le mot « rapide » au document d’exigences. La performance est le résultat de décisions prises tout au long du projet.",
    listLead: "Selon le projet, cela peut impliquer :",
    list: [
      "Un code front-end efficace",
      "Des images et des ressources optimisées",
      "La mise en cache",
      "Des requêtes de base de données efficaces",
      "L’optimisation des API",
      "Des stratégies de chargement judicieuses",
      "La réduction des requêtes réseau inutiles",
      "Une infrastructure adaptée",
      "La surveillance des performances",
    ],
    closingLead:
      "L’objectif n’est pas d’appliquer toutes les techniques d’optimisation à chaque projet, mais de comprendre",
    closingBold:
      "comment vos utilisateurs accèdent à l’application et où la performance compte réellement",
    closingEnd:
      ". Pour une entreprise nigériane, cela peut signifier accorder une attention particulière aux appareils mobiles, à la bande passante et aux connexions instables.",
  },
};

export const pillarCopy = { en, fr };
