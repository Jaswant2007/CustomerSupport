import type {
  ActivityItem,
  NotificationItem,
  Ticket,
  TrendPoint,
  User,
} from "@/lib/types";

export const DEMO_USERS: Record<"admin" | "customer", User> = {
  admin: {
    id: "usr-admin-1",
    name: "Elena Rostova",
    email: "elena@resolveai.io",
    role: "admin",
    company: "ResolveAI HQ",
  },
  customer: {
    id: "cust-1",
    name: "Marcus Vance",
    email: "marcus@acmecloud.io",
    role: "customer",
    company: "Acme Cloud",
    plan: "Enterprise",
  },
};

const now = new Date("2026-12-19T17:30:00.000Z").getTime();
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString();
const hoursAgo = (h: number) => new Date(now - h * 3_600_000).toISOString();
const daysAgo = (d: number) => new Date(now - d * 86_400_000).toISOString();

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: "tkt-101",
    number: "RES-1042",
    subject: "Duplicate invoice charge on Enterprise annual renewal",
    description:
      "Our finance team noticed two identical charges of $2,400 on our corporate card this morning for our Enterprise renewal. Please refund the duplicate transaction immediately and send an updated receipt.",
    status: "open",
    priority: "urgent",
    category: "Billing",
    customerId: "cust-1",
    customerName: "Marcus Vance",
    customerEmail: "marcus@acmecloud.io",
    customerCompany: "Acme Cloud",
    customerPlan: "Enterprise",
    assigneeName: "Elena Rostova",
    createdAt: minsAgo(18),
    updatedAt: minsAgo(12),
    responseTimeMinutes: 14,
    messages: [
      {
        id: "msg-101-1",
        ticketId: "tkt-101",
        senderId: "cust-1",
        senderName: "Marcus Vance",
        senderRole: "customer",
        content:
          "Our finance team noticed two identical charges of $2,400 on our corporate card this morning for our Enterprise renewal. Please refund the duplicate transaction immediately and send an updated receipt.",
        createdAt: minsAgo(18),
      },
      {
        id: "msg-101-2",
        ticketId: "tkt-101",
        senderId: "cust-1",
        senderName: "Marcus Vance",
        senderRole: "customer",
        content:
          "Transaction IDs are #TXN-99281 and #TXN-99282. Both cleared at 08:14 UTC.",
        createdAt: minsAgo(12),
      },
    ],
    aiAnalysis: {
      summary:
        "Enterprise customer Acme Cloud was double-charged $2,400 on annual renewal (#TXN-99281 & #TXN-99282) and needs an immediate refund plus updated PDF receipt.",
      sentiment: "Frustrated",
      predictedCategory: "Billing",
      suggestedPriority: "urgent",
      recommendedAction:
        "Verify Stripe payment intent #TXN-99282, issue immediate full refund, and attach revised invoice.",
      draftResponse:
        "Hi Marcus,\n\nThank you for flagging this billing discrepancy on RES-1042. I've reviewed your Enterprise workspace ledger and confirmed that #TXN-99282 was triggered by a duplicate webhook retry.\n\nI have initiated an immediate refund of $2,400 to your corporate card (reflects in 3–5 business days) and attached the corrected PDF receipt for your finance team.\n\nPlease let me know if there's anything else I can help with.\n\nBest regards,\nElena Rostova\nResolveAI Support",
      confidence: 97,
      isSimulated: true,
    },
  },
  {
    id: "tkt-102",
    number: "RES-1041",
    subject: "Webhook delivery failing with 502 Bad Gateway on EU-West",
    description:
      "Since 06:00 UTC, our production webhook listener is not receiving ticket.updated events. Our logs show intermittent 502 errors from your EU-West relay.",
    status: "open",
    priority: "high",
    category: "API & Webhooks",
    customerId: "cust-2",
    customerName: "Sophia Lin",
    customerEmail: "sophia@vanguardpay.com",
    customerCompany: "VanguardPay",
    customerPlan: "Enterprise",
    assigneeName: "Devon Brooks",
    createdAt: minsAgo(45),
    updatedAt: minsAgo(30),
    responseTimeMinutes: 22,
    messages: [
      {
        id: "msg-102-1",
        ticketId: "tkt-102",
        senderId: "cust-2",
        senderName: "Sophia Lin",
        senderRole: "customer",
        content:
          "Since 06:00 UTC, our production webhook listener is not receiving ticket.updated events. Our logs show intermittent 502 errors from your EU-West relay.",
        createdAt: minsAgo(45),
      },
    ],
    aiAnalysis: {
      summary:
        "VanguardPay's EU-West production webhook endpoint is experiencing 502 errors on ticket.updated events since 06:00 UTC.",
      sentiment: "Urgent",
      predictedCategory: "API & Webhooks",
      suggestedPriority: "high",
      recommendedAction:
        "Inspect EU-West webhook worker queue, replay failed events, and verify TLS handshake timeout.",
      draftResponse:
        "Hi Sophia,\n\nThanks for sharing these details. I inspected the EU-West webhook delivery logs for VanguardPay and found 14 events queued after a 502 timeout.\n\nWe've stabilized the relay node and replayed your queued events with a 10s timeout window. Could you confirm if your listener is now receiving 200 OK deliveries?\n\nBest,\nResolveAI Developer Support",
      confidence: 95,
      isSimulated: true,
    },
  },
  {
    id: "tkt-103",
    number: "RES-1040",
    subject: "Unrecognized SSO login alert from Frankfurt IP",
    description:
      "We received an automated security alert about an SSO login attempt from Frankfurt. None of our admins are located in Germany. Can you lock that session and send audit logs?",
    status: "pending",
    priority: "urgent",
    category: "Security",
    customerId: "cust-3",
    customerName: "Liam O'Connor",
    customerEmail: "liam@northstarhealth.org",
    customerCompany: "Northstar Health",
    customerPlan: "Enterprise",
    assigneeName: "Elena Rostova",
    createdAt: hoursAgo(2),
    updatedAt: hoursAgo(1),
    responseTimeMinutes: 9,
    messages: [
      {
        id: "msg-103-1",
        ticketId: "tkt-103",
        senderId: "cust-3",
        senderName: "Liam O'Connor",
        senderRole: "customer",
        content:
          "We received an automated security alert about an SSO login attempt from Frankfurt. None of our admins are located in Germany. Can you lock that session and send audit logs?",
        createdAt: hoursAgo(2),
      },
      {
        id: "msg-103-2",
        ticketId: "tkt-103",
        senderId: "usr-admin-1",
        senderName: "Elena Rostova",
        senderRole: "agent",
        content:
          "Hi Liam, I've immediately revoked all active refresh tokens for your workspace and exported the last 48h of SAML assertion logs. Awaiting your confirmation on the IP allowlist.",
        createdAt: hoursAgo(1),
      },
    ],
    aiAnalysis: {
      summary:
        "Northstar Health reported an unauthorized SSO login alert from Frankfurt; tokens were revoked and team is awaiting IP allowlist confirmation.",
      sentiment: "Urgent",
      predictedCategory: "Security",
      suggestedPriority: "urgent",
      recommendedAction:
        "Follow up on IP allowlist confirmation and provide SOC2-ready incident summary.",
      draftResponse:
        "Hi Liam,\n\nJust checking in to confirm whether your security team has reviewed the SAML audit logs we shared. Once you provide your approved CIDR ranges, we can enforce strict IP allowlisting immediately.\n\nBest,\nElena Rostova\nResolveAI Security Operations",
      confidence: 96,
      isSimulated: true,
    },
  },
  {
    id: "tkt-104",
    number: "RES-1039",
    subject: "SAML Okta metadata XML upload throws validation error",
    description:
      "When uploading our Okta IdP metadata XML in Workspace Settings, the form returns 'Invalid EntityID format' even though it validates in Okta.",
    status: "open",
    priority: "medium",
    category: "Account",
    customerId: "cust-4",
    customerName: "Priya Nair",
    customerEmail: "priya@luminaanalytics.io",
    customerCompany: "Lumina Analytics",
    customerPlan: "Growth",
    assigneeName: "Maya Chen",
    createdAt: hoursAgo(4),
    updatedAt: hoursAgo(3),
    responseTimeMinutes: 35,
    messages: [
      {
        id: "msg-104-1",
        ticketId: "tkt-104",
        senderId: "cust-4",
        senderName: "Priya Nair",
        senderRole: "customer",
        content:
          "When uploading our Okta IdP metadata XML in Workspace Settings, the form returns 'Invalid EntityID format' even though it validates in Okta.",
        createdAt: hoursAgo(4),
      },
    ],
    aiAnalysis: {
      summary:
        "Lumina Analytics is hitting an 'Invalid EntityID format' error when uploading Okta SAML metadata XML.",
      sentiment: "Neutral",
      predictedCategory: "Account",
      suggestedPriority: "medium",
      recommendedAction:
        "Check for trailing whitespace in EntityID attribute or offer manual ACS URL + X.509 cert entry.",
      draftResponse:
        "Hi Priya,\n\nThanks for reaching out! The 'Invalid EntityID format' error usually occurs when the XML contains a trailing newline or urn: prefix mismatch.\n\nAs a quick workaround, you can enter the EntityID and X.509 certificate manually under Settings → SSO, or reply with the EntityID string and I'll validate it for you right away.\n\nBest,\nMaya Chen",
      confidence: 91,
      isSimulated: true,
    },
  },
  {
    id: "tkt-105",
    number: "RES-1038",
    subject: "Exporting CSV analytics report times out above 50k rows",
    description:
      "Every time we try to export our quarterly ticket resolution CSV, the request spins for 30 seconds and fails with a network timeout.",
    status: "pending",
    priority: "medium",
    category: "Technical",
    customerId: "cust-1",
    customerName: "Marcus Vance",
    customerEmail: "marcus@acmecloud.io",
    customerCompany: "Acme Cloud",
    customerPlan: "Enterprise",
    assigneeName: "Devon Brooks",
    createdAt: hoursAgo(7),
    updatedAt: hoursAgo(5),
    responseTimeMinutes: 28,
    messages: [
      {
        id: "msg-105-1",
        ticketId: "tkt-105",
        senderId: "cust-1",
        senderName: "Marcus Vance",
        senderRole: "customer",
        content:
          "Every time we try to export our quarterly ticket resolution CSV, the request spins for 30 seconds and fails with a network timeout.",
        createdAt: hoursAgo(7),
      },
    ],
  },
  {
    id: "tkt-106",
    number: "RES-1037",
    subject: "Request: Custom SLA rules per customer tier",
    description:
      "We'd love to configure different first-response SLA targets for Enterprise (15m) vs Starter (4h) customers directly inside ResolveAI.",
    status: "resolved",
    priority: "low",
    category: "Feature Request",
    customerId: "cust-5",
    customerName: "Daniel Kim",
    customerEmail: "daniel@pulsecommerce.co",
    customerCompany: "Pulse Commerce",
    customerPlan: "Growth",
    assigneeName: "Maya Chen",
    createdAt: daysAgo(1),
    updatedAt: hoursAgo(9),
    responseTimeMinutes: 42,
    messages: [
      {
        id: "msg-106-1",
        ticketId: "tkt-106",
        senderId: "cust-5",
        senderName: "Daniel Kim",
        senderRole: "customer",
        content:
          "We'd love to configure different first-response SLA targets for Enterprise (15m) vs Starter (4h) customers directly inside ResolveAI.",
        createdAt: daysAgo(1),
      },
      {
        id: "msg-106-2",
        ticketId: "tkt-106",
        senderId: "usr-admin-2",
        senderName: "Maya Chen",
        senderRole: "agent",
        content:
          "Great suggestion, Daniel! Tier-based SLA policies are scheduled for our Q1 release. I've linked your workspace to the feature tracker so you'll get early beta access.",
        createdAt: hoursAgo(9),
      },
    ],
    aiAnalysis: {
      summary:
        "Pulse Commerce requested tier-based SLA targets (Enterprise vs Starter). Logged to Q1 roadmap and resolved.",
      sentiment: "Positive",
      predictedCategory: "Feature Request",
      suggestedPriority: "low",
      recommendedAction: "Confirm beta waitlist enrollment.",
      draftResponse:
        "Hi Daniel,\n\nThanks again for the thoughtful product feedback! You're enrolled in the Tiered SLA beta and we'll notify you as soon as it's live.\n\nBest,\nMaya Chen",
      confidence: 98,
      isSimulated: true,
    },
  },
  {
    id: "tkt-107",
    number: "RES-1036",
    subject: "Seats not syncing after upgrading from Starter to Growth",
    description:
      "We upgraded our plan 20 minutes ago and added 5 agent seats, but our new team members still see 'Seat limit reached' when accepting invites.",
    status: "resolved",
    priority: "high",
    category: "Billing",
    customerId: "cust-6",
    customerName: "Hannah Weber",
    customerEmail: "hannah@kineticlabs.de",
    customerCompany: "Kinetic Labs",
    customerPlan: "Growth",
    assigneeName: "Elena Rostova",
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
    responseTimeMinutes: 16,
    messages: [
      {
        id: "msg-107-1",
        ticketId: "tkt-107",
        senderId: "cust-6",
        senderName: "Hannah Weber",
        senderRole: "customer",
        content:
          "We upgraded our plan 20 minutes ago and added 5 agent seats, but our new team members still see 'Seat limit reached' when accepting invites.",
        createdAt: daysAgo(2),
      },
      {
        id: "msg-107-2",
        ticketId: "tkt-107",
        senderId: "usr-admin-1",
        senderName: "Elena Rostova",
        senderRole: "agent",
        content:
          "Hi Hannah, I refreshed your subscription entitlement cache and all 5 new seats are now active. Your team can accept their invites now!",
        createdAt: daysAgo(1),
      },
    ],
  },
  {
    id: "tkt-108",
    number: "RES-1035",
    subject: "Dark mode contrast issue in embedded widget",
    description:
      "When embedding the ResolveAI portal widget inside our dark-themed SaaS app, the secondary button text is slightly low contrast.",
    status: "resolved",
    priority: "low",
    category: "Technical",
    customerId: "cust-1",
    customerName: "Marcus Vance",
    customerEmail: "marcus@acmecloud.io",
    customerCompany: "Acme Cloud",
    customerPlan: "Enterprise",
    assigneeName: "Devon Brooks",
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
    responseTimeMinutes: 51,
    messages: [
      {
        id: "msg-108-1",
        ticketId: "tkt-108",
        senderId: "cust-1",
        senderName: "Marcus Vance",
        senderRole: "customer",
        content:
          "When embedding the ResolveAI portal widget inside our dark-themed SaaS app, the secondary button text is slightly low contrast.",
        createdAt: daysAgo(3),
      },
      {
        id: "msg-108-2",
        ticketId: "tkt-108",
        senderId: "usr-admin-3",
        senderName: "Devon Brooks",
        senderRole: "agent",
        content:
          "Thanks for catching that, Marcus! We shipped v2.4.1 of the embed script with WCAG AA contrast tokens for dark surfaces.",
        createdAt: daysAgo(2),
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Urgent ticket assigned: RES-1042",
    description: "Acme Cloud reported a duplicate $2,400 renewal charge.",
    createdAt: minsAgo(12),
    read: false,
    ticketId: "tkt-101",
    type: "ticket",
  },
  {
    id: "notif-2",
    title: "AI Copilot drafted 3 responses",
    description: "High-confidence drafts ready for RES-1042, RES-1041, and RES-1040.",
    createdAt: minsAgo(25),
    read: false,
    ticketId: "tkt-102",
    type: "ai",
  },
  {
    id: "notif-3",
    title: "SLA Warning: RES-1040",
    description: "Northstar Health security ticket awaiting IP allowlist confirmation.",
    createdAt: hoursAgo(1),
    read: true,
    ticketId: "tkt-103",
    type: "system",
  },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: "act-1",
    actor: "ResolveAI Copilot",
    action: "generated draft response for",
    target: "RES-1042",
    ticketId: "tkt-101",
    createdAt: minsAgo(10),
  },
  {
    id: "act-2",
    actor: "Elena Rostova",
    action: "revoked SAML tokens on",
    target: "RES-1040",
    ticketId: "tkt-103",
    createdAt: hoursAgo(1),
  },
  {
    id: "act-3",
    actor: "Devon Brooks",
    action: "escalated webhook relay on",
    target: "RES-1041",
    ticketId: "tkt-102",
    createdAt: hoursAgo(2),
  },
  {
    id: "act-4",
    actor: "Maya Chen",
    action: "marked as resolved",
    target: "RES-1037",
    ticketId: "tkt-106",
    createdAt: hoursAgo(9),
  },
];

export const TICKET_TRENDS: TrendPoint[] = [
  { date: "Mon", opened: 34, resolved: 29, avgResponseMins: 24 },
  { date: "Tue", opened: 42, resolved: 38, avgResponseMins: 21 },
  { date: "Wed", opened: 38, resolved: 41, avgResponseMins: 19 },
  { date: "Thu", opened: 51, resolved: 46, avgResponseMins: 18 },
  { date: "Fri", opened: 47, resolved: 49, avgResponseMins: 16 },
  { date: "Sat", opened: 22, resolved: 25, avgResponseMins: 15 },
  { date: "Sun", opened: 28, resolved: 31, avgResponseMins: 14 },
];
