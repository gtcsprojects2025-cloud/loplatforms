const en = {
  header: { title: "Connect With Us", subtitle: "Start a Conversation" },
  intro: {
    titleLine1: "Let's create something",
    titleHighlight: "extraordinary",
    titleLine2: "together",
    subtitle:
      "Whether you have a project in mind or just want to explore possibilities, we're ready to listen.",
  },
  labels: {
    email: "Email",
    phone: "Phone",
    office: "Office",
    hours: "Business Hours",
    hoursValue: "Monday–Friday, 9:00 AM–6:00 PM",
  },
  success: {
    title: "Message Received!",
    description:
      "Thank you. Our team has been notified and will get back to you within 24 hours.",
    button: "Send Another Message",
  },
  form: {
    fullName: "Full Name *",
    organization: "Organization",
    emailAddress: "Email Address *",
    inquiry: "Nature of Inquiry",
    inquiryPlaceholder: "Select an option...",
    message: "Project Brief / Message *",
    sending: "Sending Message...",
    send: "Send Message",
    error: "Something went wrong. Please try again, or email us directly at",
    options: [
      { value: "Website Design", label: "Website Design" },
      { value: "Web App Development", label: "Web App Development" },
      { value: "Mobile App Development", label: "Mobile App Development" },
      { value: "Technical Infrastructure", label: "Technical Infrastructure" },
      { value: "Consultation", label: "General Consultation" },
      { value: "Other", label: "Other" },
    ],
  },
};

export type ContactCopy = typeof en;

const fr: ContactCopy = {
  header: { title: "Contactez-nous", subtitle: "Démarrer une conversation" },
  intro: {
    titleLine1: "Créons ensemble quelque chose",
    titleHighlight: "d’extraordinaire",
    titleLine2: "",
    subtitle:
      "Que vous ayez un projet en tête ou que vous souhaitiez simplement explorer les possibilités, nous sommes prêts à vous écouter.",
  },
  labels: {
    email: "Courriel",
    phone: "Téléphone",
    office: "Bureau",
    hours: "Heures d’ouverture",
    hoursValue: "Du lundi au vendredi, de 9 h à 18 h",
  },
  success: {
    title: "Message reçu !",
    description:
      "Merci. Notre équipe a été avisée et vous répondra dans les 24 heures.",
    button: "Envoyer un autre message",
  },
  form: {
    fullName: "Nom complet *",
    organization: "Organisation",
    emailAddress: "Adresse courriel *",
    inquiry: "Objet de la demande",
    inquiryPlaceholder: "Choisir une option...",
    message: "Résumé du projet / Message *",
    sending: "Envoi du message...",
    send: "Envoyer le message",
    error: "Une erreur est survenue. Veuillez réessayer ou nous écrire directement à",
    options: [
      { value: "Website Design", label: "Conception de sites web" },
      { value: "Web App Development", label: "Développement d’applications web" },
      {
        value: "Mobile App Development",
        label: "Développement d’applications mobiles",
      },
      { value: "Technical Infrastructure", label: "Infrastructure technique" },
      { value: "Consultation", label: "Consultation générale" },
      { value: "Other", label: "Autre" },
    ],
  },
};

export const contactCopy = { en, fr };
