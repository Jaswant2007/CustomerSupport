import type {
  AuditEvent,
  Company,
  NotificationItem,
  Ticket,
  TrendPoint,
  User,
} from "@/lib/types";

export const INITIAL_COMPANIES: Company[] = [
  {
    id: "comp-acme",
    name: "Acme Cloud",
    defaultLanguage: "en",
    supportedLanguages: ["en", "es", "fr", "de"],
    glossaryTerms: [
      { term: "Acme Workspace", note: "Keep untranslated in all languages" },
      { term: "Annual Renewal Credit", note: "Use official billing term" },
      { term: "SAML SSO", note: "Do not translate acronym" },
    ],
    knowledgeDocs: [
      {
        id: "doc-1",
        title: "Billing & Refund Verification Policy",
        updatedAt: "2026-12-10",
      },
      {
        id: "doc-2",
        title: "API & Webhooks Delivery Troubleshooting",
        updatedAt: "2026-12-14",
      },
      {
        id: "doc-3",
        title: "Security Incident & SSO Escalation Guide",
        updatedAt: "2026-12-16",
      },
    ],
  },
  {
    id: "comp-vanguard",
    name: "VanguardPay",
    defaultLanguage: "en",
    supportedLanguages: ["en", "es", "de"],
    glossaryTerms: [
      { term: "VanguardPay Relay", note: "Product name — never translate" },
    ],
    knowledgeDocs: [
      {
        id: "doc-4",
        title: "API & Webhooks Relay Timeout Guide",
        updatedAt: "2026-12-12",
      },
    ],
  },
];

export const DEMO_USERS: Record<"admin" | "customer", User> = {
  admin: {
    id: "usr-admin-1",
    name: "Elena Rostova",
    email: "elena@acmecloud.example",
    role: "admin",
    companyId: "comp-acme",
    companyName: "Acme Cloud",
    preferredLanguage: "en",
    isDemoSession: true,
  },
  customer: {
    id: "cust-1",
    name: "Marcus Vance",
    email: "marcus@client-org.example",
    role: "customer",
    companyId: "comp-acme",
    companyName: "Acme Cloud",
    preferredLanguage: "en",
    isDemoSession: true,
  },
};

const now = new Date("2026-12-19T17:30:00.000Z").getTime();
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString();
const hoursAgo = (h: number) => new Date(now - h * 3_600_000).toISOString();
const daysAgo = (d: number) => new Date(now - d * 86_400_000).toISOString();

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: "tkt-101",
    companyId: "comp-acme",
    number: "RES-1042",
    subject: "Possible duplicate invoice charge on annual renewal",
    description:
      "Our finance team noticed two charges of $2,400 on our card this morning for our annual renewal. Please verify the transactions and help arrange a refund if duplicated.",
    status: "received",
    priority: "urgent",
    category: "Billing",
    customerId: "cust-1",
    customerName: "Marcus Vance",
    customerEmail: "marcus@client-org.example",
    customerCompany: "Northwind Logistics",
    customerLanguage: "en",
    detectedLanguage: "en",
    assigneeName: "Elena Rostova",
    createdAt: minsAgo(18),
    updatedAt: minsAgo(12),
    responseTimeMinutes: 14,
    messages: [
      {
        id: "msg-101-1",
        ticketId: "tkt-101",
        companyId: "comp-acme",
        senderId: "cust-1",
        senderName: "Marcus Vance",
        senderRole: "customer",
        originalContent:
          "Our finance team noticed two charges of $2,400 on our card this morning for our annual renewal. Please verify the transactions and help arrange a refund if duplicated.",
        originalLanguage: "en",
        createdAt: minsAgo(18),
      },
      {
        id: "msg-101-2",
        ticketId: "tkt-101",
        companyId: "comp-acme",
        senderId: "cust-1",
        senderName: "Marcus Vance",
        senderRole: "customer",
        originalContent:
          "Transaction references are #TXN-99281 and #TXN-99282. Both cleared at 08:14 UTC.",
        originalLanguage: "en",
        attachmentName: "invoice-march-renewal.pdf (142 KB)",
        createdAt: minsAgo(12),
      },
    ],
    aiAnalysis: {
      summary:
        "Customer reported two $2,400 charges (#TXN-99281 and #TXN-99282) on their annual renewal and requested transaction verification and a refund.",
      sentiment: "Frustrated",
      predictedCategory: "Billing",
      suggestedPriority: "urgent",
      recommendedAction:
        "Human verification required: verify #TXN-99281 and #TXN-99282 in the billing system before approving any refund.",
      draftResponse:
        "Hi Marcus,\n\nThank you for flagging this billing question on RES-1042. I can help prepare this request. A team member must verify both transaction references (#TXN-99281 and #TXN-99282) in our billing ledger and approve any refund.\n\nWe will follow up here as soon as our finance check is complete.\n\nBest regards,\nAcme Cloud Support",
      replyLanguage: "en",
      knowledgeSourceTitle: "Billing & Refund Verification Policy",
      requiresHumanReview: true,
      reviewReason: "Refund requests require team member verification",
    },
  },
  {
    id: "tkt-102",
    companyId: "comp-acme",
    number: "RES-1041",
    subject: "Error 502 al recibir webhooks en nuestra cuenta",
    description:
      "Desde las 06:00 UTC nuestro servidor no recibe los eventos de ticket.updated. Los registros muestran errores 502.",
    status: "assigned",
    priority: "high",
    category: "API & Webhooks",
    customerId: "cust-2",
    customerName: "Lucia Fernández",
    customerEmail: "lucia@solaris-tech.example",
    customerCompany: "Solaris Tech",
    customerLanguage: "es",
    detectedLanguage: "es",
    assigneeName: "Devon Brooks",
    createdAt: minsAgo(45),
    updatedAt: minsAgo(30),
    responseTimeMinutes: 22,
    messages: [
      {
        id: "msg-102-1",
        ticketId: "tkt-102",
        companyId: "comp-acme",
        senderId: "cust-2",
        senderName: "Lucia Fernández",
        senderRole: "customer",
        originalContent:
          "Desde las 06:00 UTC nuestro servidor no recibe los eventos de ticket.updated. Los registros muestran errores 502.",
        originalLanguage: "es",
        translatedContent:
          "Since 06:00 UTC our server is not receiving ticket.updated events. The logs show 502 errors.",
        translatedLanguage: "en",
        translationProvider: "Workspace Translation Adapter",
        translationStatus: "verified",
        createdAt: minsAgo(45),
      },
    ],
    aiAnalysis: {
      summary:
        "Solaris Tech reported 502 errors on ticket.updated webhook deliveries starting at 06:00 UTC (originally written in Spanish).",
      sentiment: "Urgent",
      predictedCategory: "API & Webhooks",
      suggestedPriority: "high",
      recommendedAction:
        "Inspect EU-West webhook delivery logs and confirm endpoint status before replaying queued events.",
      draftResponse:
        "Hola Lucia,\n\nGracias por avisarnos sobre los errores 502 en RES-1041. Un miembro de nuestro equipo técnico está revisando los registros de entrega de webhooks para verificar qué ocurrió desde las 06:00 UTC.\n\nTe confirmaremos por aquí en cuanto completemos la revisión.\n\nSaludos,\nSoporte de Acme Cloud",
      replyLanguage: "es",
      knowledgeSourceTitle: "API & Webhooks Delivery Troubleshooting",
      requiresHumanReview: false,
    },
  },
  {
    id: "tkt-103",
    companyId: "comp-acme",
    number: "RES-1040",
    subject: "Unrecognized SSO sign-in alert from Frankfurt",
    description:
      "We received a security alert about an SSO sign-in attempt from Frankfurt. None of our admins are in Germany. Can you review the session logs?",
    status: "waiting_for_customer",
    priority: "urgent",
    category: "Security",
    customerId: "cust-3",
    customerName: "Liam O'Connor",
    customerEmail: "liam@northstar.example",
    customerCompany: "Northstar Health",
    customerLanguage: "en",
    detectedLanguage: "en",
    assigneeName: "Elena Rostova",
    createdAt: hoursAgo(2),
    updatedAt: hoursAgo(1),
    responseTimeMinutes: 9,
    messages: [
      {
        id: "msg-103-1",
        ticketId: "tkt-103",
        companyId: "comp-acme",
        senderId: "cust-3",
        senderName: "Liam O'Connor",
        senderRole: "customer",
        originalContent:
          "We received a security alert about an SSO sign-in attempt from Frankfurt. None of our admins are in Germany. Can you review the session logs?",
        originalLanguage: "en",
        createdAt: hoursAgo(2),
      },
      {
        id: "msg-103-2",
        ticketId: "tkt-103",
        companyId: "comp-acme",
        senderId: "usr-admin-1",
        senderName: "Elena Rostova",
        senderRole: "agent",
        originalContent:
          "Hi Liam, I have flagged this for our security team to review the SAML assertion logs. Could you confirm your approved office IP ranges so we can check them together?",
        originalLanguage: "en",
        createdAt: hoursAgo(1),
      },
    ],
    aiAnalysis: {
      summary:
        "Northstar Health reported an unrecognized SSO sign-in alert from Frankfurt; awaiting customer confirmation of approved IP ranges.",
      sentiment: "Urgent",
      predictedCategory: "Security",
      suggestedPriority: "urgent",
      recommendedAction:
        "Human verification required: review SAML audit logs and confirm customer authorization before locking sessions.",
      draftResponse:
        "Hi Liam,\n\nFollowing up on RES-1040: once your team confirms your approved IP ranges, a security engineer will verify the session logs and assist with any required access changes.\n\nBest,\nAcme Cloud Security Support",
      replyLanguage: "en",
      knowledgeSourceTitle: "Security Incident & SSO Escalation Guide",
      requiresHumanReview: true,
      reviewReason: "Security incident — requires human verification",
    },
  },
  {
    id: "tkt-104",
    companyId: "comp-acme",
    number: "RES-1039",
    subject: "Problème d'exportation CSV au-delà de 50 000 lignes",
    description:
      "Lorsque nous essayons d'exporter notre rapport trimestriel en CSV, la requête expire après 30 secondes.",
    status: "submitted",
    priority: "medium",
    category: "Technical",
    customerId: "cust-1",
    customerName: "Marcus Vance",
    customerEmail: "marcus@client-org.example",
    customerCompany: "Northwind Logistics",
    customerLanguage: "fr",
    detectedLanguage: "fr",
    assigneeName: "Devon Brooks",
    createdAt: hoursAgo(5),
    updatedAt: hoursAgo(4),
    responseTimeMinutes: 28,
    messages: [
      {
        id: "msg-104-1",
        ticketId: "tkt-104",
        companyId: "comp-acme",
        senderId: "cust-1",
        senderName: "Marcus Vance",
        senderRole: "customer",
        originalContent:
          "Lorsque nous essayons d'exporter notre rapport trimestriel en CSV, la requête expire après 30 secondes.",
        originalLanguage: "fr",
        translatedContent:
          "When we try to export our quarterly report to CSV, the request times out after 30 seconds.",
        translatedLanguage: "en",
        translationProvider: "Workspace Translation Adapter",
        translationStatus: "needs_review",
        createdAt: hoursAgo(5),
      },
    ],
  },
  {
    id: "tkt-105",
    companyId: "comp-acme",
    number: "RES-1038",
    subject: "Sitzplatz-Synchronisierung nach Upgrade",
    description:
      "Nach dem Upgrade sehen neue Teammitglieder weiterhin die Meldung, dass das Limit erreicht ist.",
    status: "resolved",
    priority: "medium",
    category: "Account",
    customerId: "cust-6",
    customerName: "Hannah Weber",
    customerEmail: "hannah@kinetic.example",
    customerCompany: "Kinetic Labs",
    customerLanguage: "de",
    detectedLanguage: "de",
    assigneeName: "Elena Rostova",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
    responseTimeMinutes: 16,
    messages: [
      {
        id: "msg-105-1",
        ticketId: "tkt-105",
        companyId: "comp-acme",
        senderId: "cust-6",
        senderName: "Hannah Weber",
        senderRole: "customer",
        originalContent:
          "Nach dem Upgrade sehen neue Teammitglieder weiterhin die Meldung, dass das Limit erreicht ist.",
        originalLanguage: "de",
        translatedContent:
          "After the upgrade, new team members still see the message that the seat limit has been reached.",
        translatedLanguage: "en",
        translationProvider: "Workspace Translation Adapter",
        translationStatus: "verified",
        createdAt: daysAgo(2),
      },
      {
        id: "msg-105-2",
        ticketId: "tkt-105",
        companyId: "comp-acme",
        senderId: "usr-admin-1",
        senderName: "Elena Rostova",
        senderRole: "agent",
        originalContent:
          "Hallo Hannah, wir haben die Berechtigungen aktualisiert. Die neuen Teammitglieder können ihre Einladungen jetzt annehmen.",
        originalLanguage: "de",
        translatedContent:
          "Hi Hannah, we refreshed the entitlements. New team members can now accept their invitations.",
        translatedLanguage: "en",
        translationProvider: "Workspace Translation Adapter",
        translationStatus: "verified",
        createdAt: daysAgo(1),
      },
    ],
  },
  // Separate tenant (VanguardPay) to demonstrate strict company-level isolation
  {
    id: "tkt-201",
    companyId: "comp-vanguard",
    number: "VAN-201",
    subject: "Webhook signature verification failing on staging",
    description:
      "Our staging listener rejects the HMAC signature header after upgrading middleware.",
    status: "assigned",
    priority: "high",
    category: "API & Webhooks",
    customerId: "cust-9",
    customerName: "Jonas Lindqvist",
    customerEmail: "jonas@nordicpay.example",
    customerCompany: "NordicPay",
    customerLanguage: "en",
    detectedLanguage: "en",
    assigneeName: "Devon Brooks",
    createdAt: hoursAgo(3),
    updatedAt: hoursAgo(2),
    responseTimeMinutes: 19,
    messages: [
      {
        id: "msg-201-1",
        ticketId: "tkt-201",
        companyId: "comp-vanguard",
        senderId: "cust-9",
        senderName: "Jonas Lindqvist",
        senderRole: "customer",
        originalContent:
          "Our staging listener rejects the HMAC signature header after upgrading middleware.",
        originalLanguage: "en",
        createdAt: hoursAgo(3),
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    companyId: "comp-acme",
    title: "Billing verification needed: RES-1042",
    description: "Northwind Logistics requested verification of two renewal charges.",
    createdAt: minsAgo(12),
    read: false,
    ticketId: "tkt-101",
    type: "ticket",
  },
  {
    id: "notif-2",
    companyId: "comp-acme",
    title: "Reply suggestion ready for review",
    description: "Spanish reply draft prepared for RES-1041 (Solaris Tech).",
    createdAt: minsAgo(25),
    read: false,
    ticketId: "tkt-102",
    type: "ai",
  },
  {
    id: "notif-3",
    companyId: "comp-vanguard",
    title: "New API ticket: VAN-201",
    description: "NordicPay reported staging HMAC verification errors.",
    createdAt: hoursAgo(2),
    read: false,
    ticketId: "tkt-201",
    type: "ticket",
  },
];

export const INITIAL_AUDIT_EVENTS: AuditEvent[] = [
  {
    id: "aud-1",
    companyId: "comp-acme",
    companyName: "Acme Cloud",
    actor: "Reply Suggestion Engine",
    action: "prepared draft (flagged for human review) on",
    target: "RES-1042",
    outcome: "Pending Review",
    ticketId: "tkt-101",
    createdAt: minsAgo(10),
  },
  {
    id: "aud-2",
    companyId: "comp-acme",
    companyName: "Acme Cloud",
    actor: "Elena Rostova",
    action: "replied and set status to Waiting for customer on",
    target: "RES-1040",
    outcome: "Success",
    ticketId: "tkt-103",
    createdAt: hoursAgo(1),
  },
  {
    id: "aud-3",
    companyId: "comp-acme",
    companyName: "Acme Cloud",
    actor: "Elena Rostova",
    action: "resolved ticket",
    target: "RES-1038",
    outcome: "Success",
    ticketId: "tkt-105",
    createdAt: daysAgo(1),
  },
  {
    id: "aud-4",
    companyId: "comp-vanguard",
    companyName: "VanguardPay",
    actor: "Devon Brooks",
    action: "assigned ticket",
    target: "VAN-201",
    outcome: "Success",
    ticketId: "tkt-201",
    createdAt: hoursAgo(2),
  },
];

export const TICKET_TRENDS_BY_COMPANY: Record<string, TrendPoint[]> = {
  "comp-acme": [
    { date: "Mon", opened: 4, resolved: 3 },
    { date: "Tue", opened: 6, resolved: 5 },
    { date: "Wed", opened: 3, resolved: 4 },
    { date: "Thu", opened: 7, resolved: 6 },
    { date: "Fri", opened: 5, resolved: 5 },
    { date: "Sat", opened: 2, resolved: 2 },
    { date: "Sun", opened: 3, resolved: 3 },
  ],
  "comp-vanguard": [
    { date: "Mon", opened: 1, resolved: 1 },
    { date: "Tue", opened: 2, resolved: 2 },
    { date: "Wed", opened: 1, resolved: 1 },
    { date: "Thu", opened: 3, resolved: 2 },
    { date: "Fri", opened: 2, resolved: 2 },
    { date: "Sat", opened: 0, resolved: 1 },
    { date: "Sun", opened: 1, resolved: 0 },
  ],
};
