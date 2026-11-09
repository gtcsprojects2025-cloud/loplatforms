export type BlogPostCopy = {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
};

const en = {
  ui: {
    badge: "OUR BLOG",
    title: "Insights & Strategies",
    subtitle:
      "Practical guides on web application development, custom software, and digital growth for Lagos businesses",
    latest: "Latest Articles",
    readArticle: "Read Full Article",
    recommended: "Recommended Reads",
    categories: "Categories",
    newsletterTitle: "Never Miss an Insight",
    newsletterDescription:
      "Weekly guides on web apps, custom software & digital growth.",
    newsletterPlaceholder: "Your email",
    subscribe: "Subscribe",
  },
  postPage: {
    back: "Back to All Articles",
    writtenBy: "Written By",
    authorRole: "Web Application & Digital Strategy Team",
    recommended: "Recommended Reads",
    moreComing: "More articles coming soon...",
    stayUpdated: "Stay Updated",
    newsletterDescription:
      "Get the latest web application and digital strategy insights.",
    emailPlaceholder: "Your email",
    subscribe: "Subscribe Now",
    contentUnavailable: "Content not available yet.",
    notFound: "Post not found",
  },
  posts: {
    "how-to-turn-an-idea-into-a-web-application-lagos-entrepreneurs": {
      title:
        "How to Turn an Idea Into a Web Application: A Practical Guide for Lagos Entrepreneurs",
      excerpt:
        "A practical roadmap for founders, students, and small business owners in Lagos—from validating an idea to launching a web application and getting paid in naira.",
      category: "Web Development",
      readTime: "12 min read",
      date: "June 2, 2026",
    },
    "web-applications-vs-wordpress-lagos-nigeria": {
      title:
        "Web Applications vs WordPress: Which Is Best for Your Business in Lagos, Nigeria?",
      excerpt:
        "Should you build your platform with WordPress or invest in a custom web application? Understanding the difference can help Lagos businesses make a smarter investment.",
      category: "Web Development",
      readTime: "11 min read",
      date: "June 4, 2026",
    },
    "why-do-ottawa-publishers-reject-manuscripts": {
      title: "Why Do Ottawa Publishers Reject Manuscripts?",
      excerpt:
        "Rejection is a normal part of publishing. Here are the most common reasons Ottawa publishers reject manuscripts—and how authors can respond strategically.",
      category: "Publishing",
      readTime: "13 min read",
      date: "June 6, 2026",
    },
    "what-is-a-web-application-different-from-a-website": {
      title: "What Is a Web Application and How Is It Different from a Website?",
      excerpt:
        "A website mainly helps people find information. A web application helps people do something. Understanding the difference can save you money and stress.",
      category: "Web Development",
      readTime: "8 min read",
      date: "June 10, 2026",
    },
    "how-long-does-it-take-to-develop-a-web-application": {
      title: "How Long Does It Take to Develop a Web Application?",
      excerpt:
        "A simple web application could take 4 to 8 weeks, while complex platforms can take 4 to 9 months or longer. The timeline depends largely on what you want to build.",
      category: "Web Development",
      readTime: "10 min read",
      date: "June 12, 2026",
    },
    "when-should-a-business-build-a-custom-web-application": {
      title: "When Should a Business Build a Custom Web Application?",
      excerpt:
        "Most advice on custom software gives you a checklist. This goes deeper — the three symptoms that show you're already past the tipping point, and what waiting too long actually costs.",
      category: "Web Development",
      readTime: "9 min read",
      date: "June 14, 2026",
    },
  } as Record<string, BlogPostCopy>,
};

export type BlogCopy = typeof en;

const fr: BlogCopy = {
  ui: {
    badge: "NOTRE BLOGUE",
    title: "Idées et stratégies",
    subtitle:
      "Des guides pratiques sur le développement d’applications web, les logiciels sur mesure et la croissance numérique pour les entreprises de Lagos",
    latest: "Derniers articles",
    readArticle: "Lire l’article complet",
    recommended: "Lectures recommandées",
    categories: "Catégories",
    newsletterTitle: "Ne manquez aucune information",
    newsletterDescription:
      "Des guides hebdomadaires sur les applications web, les logiciels sur mesure et la croissance numérique.",
    newsletterPlaceholder: "Votre courriel",
    subscribe: "S’abonner",
  },
  postPage: {
    back: "Retour à tous les articles",
    writtenBy: "Rédigé par",
    authorRole: "Équipe applications web et stratégie numérique",
    recommended: "Lectures recommandées",
    moreComing: "D’autres articles arrivent bientôt...",
    stayUpdated: "Restez informé",
    newsletterDescription:
      "Recevez les dernières idées sur les applications web et la stratégie numérique.",
    emailPlaceholder: "Votre courriel",
    subscribe: "S’abonner maintenant",
    contentUnavailable: "Contenu bientôt disponible.",
    notFound: "Article introuvable",
  },
  posts: {
    "how-to-turn-an-idea-into-a-web-application-lagos-entrepreneurs": {
      title:
        "Comment transformer une idée en application web : guide pratique pour les entrepreneurs de Lagos",
      excerpt:
        "Une feuille de route pratique pour les fondateurs, les étudiants et les petits entrepreneurs de Lagos — de la validation d’une idée au lancement d’une application web et au paiement en nairas.",
      category: "Développement web",
      readTime: "12 min de lecture",
      date: "2 juin 2026",
    },
    "web-applications-vs-wordpress-lagos-nigeria": {
      title:
        "Applications web vs WordPress : quelle est la meilleure option pour votre entreprise à Lagos, au Nigéria ?",
      excerpt:
        "Faut-il bâtir votre plateforme avec WordPress ou investir dans une application web sur mesure ? Comprendre la différence peut aider les entreprises de Lagos à faire un investissement plus judicieux.",
      category: "Développement web",
      readTime: "11 min de lecture",
      date: "4 juin 2026",
    },
    "why-do-ottawa-publishers-reject-manuscripts": {
      title: "Pourquoi les éditeurs d’Ottawa rejettent-ils les manuscrits ?",
      excerpt:
        "Le rejet fait partie du processus d’édition. Voici les raisons les plus fréquentes pour lesquelles les éditeurs d’Ottawa rejettent des manuscrits — et comment les auteurs peuvent réagir stratégiquement.",
      category: "Édition",
      readTime: "13 min de lecture",
      date: "6 juin 2026",
    },
    "what-is-a-web-application-different-from-a-website": {
      title:
        "Qu’est-ce qu’une application web et en quoi diffère-t-elle d’un site web ?",
      excerpt:
        "Un site web aide surtout les gens à trouver de l’information. Une application web aide les gens à faire quelque chose. Comprendre la différence peut vous faire économiser temps et argent.",
      category: "Développement web",
      readTime: "8 min de lecture",
      date: "10 juin 2026",
    },
    "how-long-does-it-take-to-develop-a-web-application": {
      title: "Combien de temps faut-il pour développer une application web ?",
      excerpt:
        "Une application web simple peut prendre de 4 à 8 semaines, tandis que les plateformes complexes peuvent nécessiter de 4 à 9 mois ou plus. Le délai dépend largement de ce que vous voulez construire.",
      category: "Développement web",
      readTime: "10 min de lecture",
      date: "12 juin 2026",
    },
    "when-should-a-business-build-a-custom-web-application": {
      title:
        "Quand une entreprise devrait-elle créer une application web sur mesure ?",
      excerpt:
        "La plupart des conseils sur les logiciels sur mesure se limitent à une liste de vérification. Cet article va plus loin : les trois symptômes qui montrent que vous avez déjà dépassé le point de bascule, et ce que coûte réellement trop d’attente.",
      category: "Développement web",
      readTime: "9 min de lecture",
      date: "14 juin 2026",
    },
  },
};

export const blogCopy = { en, fr };
