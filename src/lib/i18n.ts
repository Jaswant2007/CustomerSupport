import type { SupportedLanguage } from "@/lib/types";

export const LANGUAGE_LABELS: Record<SupportedLanguage, string> = {
  en: "English",
  es: "Spanish",
  fr: "French",
  de: "German",
};

export interface Dictionary {
  nav: {
    dashboard: string;
    inbox: string;
    customers: string;
    settings: string;
    myTickets: string;
    submitComplaint: string;
    profileSettings: string;
    signOut: string;
  };
  demoBanner: string;
  statuses: {
    submitted: string;
    received: string;
    assigned: string;
    waiting_for_customer: string;
    resolved: string;
  };
  portal: {
    title: string;
    subtitle: string;
    newTicketBtn: string;
    openRequests: string;
    inReview: string;
    resolved: string;
    searchPlaceholder: string;
    allStatus: string;
    emptyTitle: string;
    emptyBody: string;
    preferredLanguage: string;
    confirmationTitle: string;
    confirmationBody: string;
    addMoreInfo: string;
  };
  inbox: {
    title: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyBody: string;
    clearFilters: string;
    originalLabel: string;
    translatedLabel: string;
    detectedLanguage: string;
    needsReview: string;
    copilotTitle: string;
    suggestedReplyNote: string;
    generateBtn: string;
    regenerateBtn: string;
    useInReplyBtn: string;
  };
}

export const DICTIONARIES: Record<SupportedLanguage, Dictionary> = {
  en: {
    nav: {
      dashboard: "Dashboard",
      inbox: "Support Inbox",
      customers: "Customers",
      settings: "Company Settings",
      myTickets: "My Tickets",
      submitComplaint: "Submit a Ticket",
      profileSettings: "Profile & Language",
      signOut: "Auth & Demo Access",
    },
    demoBanner:
      "Demo workspace – sample data. Records shown here are illustrative and isolated per company.",
    statuses: {
      submitted: "Submitted",
      received: "Received",
      assigned: "Assigned",
      waiting_for_customer: "Waiting for customer",
      resolved: "Resolved",
    },
    portal: {
      title: "Customer Support Portal",
      subtitle:
        "Submit a request, track status updates, and reply in your preferred language.",
      newTicketBtn: "Submit a Ticket",
      openRequests: "Submitted / Received",
      inReview: "Assigned / Waiting",
      resolved: "Resolved",
      searchPlaceholder: "Search your tickets...",
      allStatus: "All statuses",
      emptyTitle: "No tickets found",
      emptyBody: "Submit a new request or clear your search filters.",
      preferredLanguage: "Interface & reply language",
      confirmationTitle: "Ticket received",
      confirmationBody:
        "Your request has been logged. A support team member will review it and reply in your preferred language.",
      addMoreInfo: "Add more information below",
    },
    inbox: {
      title: "Support Inbox",
      searchPlaceholder: "Search subject, reference, customer...",
      emptyTitle: "No matching tickets",
      emptyBody: "Clear your filters or switch company workspace.",
      clearFilters: "Clear filters",
      originalLabel: "Original message",
      translatedLabel: "Translated view",
      detectedLanguage: "Detected language",
      needsReview: "Flagged for human review",
      copilotTitle: "Reply Suggestions",
      suggestedReplyNote: "Suggested reply – review before sending",
      generateBtn: "Prepare suggestion",
      regenerateBtn: "Regenerate",
      useInReplyBtn: "Insert into reply",
    },
  },
  es: {
    nav: {
      dashboard: "Panel",
      inbox: "Bandeja de soporte",
      customers: "Clientes",
      settings: "Configuración",
      myTickets: "Mis solicitudes",
      submitComplaint: "Enviar solicitud",
      profileSettings: "Perfil e idioma",
      signOut: "Acceso y demo",
    },
    demoBanner:
      "Espacio de demostración – datos de ejemplo. Los registros son ilustrativos y están aislados por empresa.",
    statuses: {
      submitted: "Enviado",
      received: "Recibido",
      assigned: "Asignado",
      waiting_for_customer: "Esperando al cliente",
      resolved: "Resuelto",
    },
    portal: {
      title: "Portal de Soporte al Cliente",
      subtitle:
        "Envía una solicitud, consulta el estado y responde en tu idioma preferido.",
      newTicketBtn: "Enviar solicitud",
      openRequests: "Enviadas / Recibidas",
      inReview: "Asignadas / En espera",
      resolved: "Resueltas",
      searchPlaceholder: "Buscar tus solicitudes...",
      allStatus: "Todos los estados",
      emptyTitle: "No se encontraron solicitudes",
      emptyBody: "Envía una nueva solicitud o limpia los filtros.",
      preferredLanguage: "Idioma de interfaz y respuesta",
      confirmationTitle: "Solicitud recibida",
      confirmationBody:
        "Tu solicitud fue registrada. Un agente la revisará y responderá en tu idioma preferido.",
      addMoreInfo: "Agrega más información abajo",
    },
    inbox: {
      title: "Bandeja de soporte",
      searchPlaceholder: "Buscar asunto, referencia, cliente...",
      emptyTitle: "Sin solicitudes coincidentes",
      emptyBody: "Limpia los filtros o cambia de empresa.",
      clearFilters: "Limpiar filtros",
      originalLabel: "Mensaje original",
      translatedLabel: "Vista traducida",
      detectedLanguage: "Idioma detectado",
      needsReview: "Marcado para revisión humana",
      copilotTitle: "Sugerencias de respuesta",
      suggestedReplyNote: "Respuesta sugerida – revisar antes de enviar",
      generateBtn: "Preparar sugerencia",
      regenerateBtn: "Regenerar",
      useInReplyBtn: "Insertar en respuesta",
    },
  },
  fr: {
    nav: {
      dashboard: "Tableau de bord",
      inbox: "Boîte de support",
      customers: "Clients",
      settings: "Paramètres",
      myTickets: "Mes demandes",
      submitComplaint: "Nouvelle demande",
      profileSettings: "Profil et langue",
      signOut: "Connexion et démo",
    },
    demoBanner:
      "Espace de démonstration – données d'exemple. Les données sont isolées par entreprise.",
    statuses: {
      submitted: "Soumis",
      received: "Reçu",
      assigned: "Assigné",
      waiting_for_customer: "En attente du client",
      resolved: "Résolu",
    },
    portal: {
      title: "Portail Support Client",
      subtitle:
        "Soumettez une demande, suivez l'avancement et répondez dans votre langue.",
      newTicketBtn: "Nouvelle demande",
      openRequests: "Soumises / Reçues",
      inReview: "Assignées / En attente",
      resolved: "Résolues",
      searchPlaceholder: "Rechercher vos demandes...",
      allStatus: "Tous les statuts",
      emptyTitle: "Aucune demande trouvée",
      emptyBody: "Soumettez une demande ou effacez les filtres.",
      preferredLanguage: "Langue de l'interface et des réponses",
      confirmationTitle: "Demande reçue",
      confirmationBody:
        "Votre demande est enregistrée. Un membre de l'équipe vous répondra dans votre langue.",
      addMoreInfo: "Ajouter des précisions ci-dessous",
    },
    inbox: {
      title: "Boîte de support",
      searchPlaceholder: "Rechercher sujet, référence, client...",
      emptyTitle: "Aucune demande correspondante",
      emptyBody: "Effacez les filtres ou changez d'entreprise.",
      clearFilters: "Effacer les filtres",
      originalLabel: "Message d'origine",
      translatedLabel: "Vue traduite",
      detectedLanguage: "Langue détectée",
      needsReview: "Vérification humaine requise",
      copilotTitle: "Suggestions de réponse",
      suggestedReplyNote: "Réponse suggérée – vérifier avant envoi",
      generateBtn: "Préparer une suggestion",
      regenerateBtn: "Régénérer",
      useInReplyBtn: "Insérer dans la réponse",
    },
  },
  de: {
    nav: {
      dashboard: "Übersicht",
      inbox: "Support-Posteingang",
      customers: "Kunden",
      settings: "Unternehmenseinstellungen",
      myTickets: "Meine Anfragen",
      submitComplaint: "Anfrage senden",
      profileSettings: "Profil & Sprache",
      signOut: "Anmeldung & Demo",
    },
    demoBanner:
      "Demo-Arbeitsbereich – Beispieldaten. Alle Datensätze sind pro Unternehmen getrennt.",
    statuses: {
      submitted: "Eingereicht",
      received: "Empfangen",
      assigned: "Zugewiesen",
      waiting_for_customer: "Wartet auf Kunde",
      resolved: "Gelöst",
    },
    portal: {
      title: "Kunden-Support-Portal",
      subtitle:
        "Reichen Sie eine Anfrage ein, verfolgen Sie den Status und antworten Sie in Ihrer Sprache.",
      newTicketBtn: "Anfrage senden",
      openRequests: "Eingereicht / Empfangen",
      inReview: "Zugewiesen / Wartend",
      resolved: "Gelöst",
      searchPlaceholder: "Anfragen durchsuchen...",
      allStatus: "Alle Status",
      emptyTitle: "Keine Anfragen gefunden",
      emptyBody: "Senden Sie eine neue Anfrage oder setzen Sie Filter zurück.",
      preferredLanguage: "Sprache für Oberfläche & Antworten",
      confirmationTitle: "Anfrage eingegangen",
      confirmationBody:
        "Ihre Anfrage wurde erfasst. Ein Teammitglied wird sie prüfen und in Ihrer Sprache antworten.",
      addMoreInfo: "Weitere Informationen unten hinzufügen",
    },
    inbox: {
      title: "Support-Posteingang",
      searchPlaceholder: "Betreff, Referenz, Kunde suchen...",
      emptyTitle: "Keine passenden Anfragen",
      emptyBody: "Filter zurücksetzen oder Unternehmen wechseln.",
      clearFilters: "Filter zurücksetzen",
      originalLabel: "Originalnachricht",
      translatedLabel: "Übersetzte Ansicht",
      detectedLanguage: "Erkannte Sprache",
      needsReview: "Menschliche Prüfung erforderlich",
      copilotTitle: "Antwortvorschläge",
      suggestedReplyNote: "Antwortvorschlag – vor dem Senden prüfen",
      generateBtn: "Vorschlag erstellen",
      regenerateBtn: "Neu erstellen",
      useInReplyBtn: "In Antwort einfügen",
    },
  },
};
