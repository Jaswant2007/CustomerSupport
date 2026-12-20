export type TicketStatus =
  | "submitted"
  | "received"
  | "assigned"
  | "waiting_for_customer"
  | "resolved";

export type TicketPriority = "urgent" | "high" | "medium" | "low";

export type TicketCategory =
  | "Billing"
  | "Technical"
  | "Account"
  | "Feature Request"
  | "Security"
  | "API & Webhooks";

export type Sentiment = "Frustrated" | "Urgent" | "Neutral" | "Positive";

export type UserRole = "admin" | "agent" | "customer";

export type SupportedLanguage = "en" | "es" | "fr" | "de";

export type AuthFlowType =
  | "create_company"
  | "join_team"
  | "customer";

export interface Company {
  id: string;
  name: string;
  defaultLanguage: SupportedLanguage;
  supportedLanguages: SupportedLanguage[];
  glossaryTerms: { term: string; note: string }[];
  knowledgeDocs: { id: string; title: string; updatedAt: string }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId: string;
  companyName: string;
  preferredLanguage: SupportedLanguage;
  isDemoSession?: boolean;
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  companyId: string;
  senderId: string;
  senderName: string;
  senderRole: "customer" | "agent" | "system";
  originalContent: string;
  originalLanguage: SupportedLanguage;
  translatedContent?: string;
  translatedLanguage?: SupportedLanguage;
  translationProvider?: string;
  translationStatus?: "verified" | "needs_review" | "unavailable";
  attachmentName?: string;
  createdAt: string;
}

export interface AIAnalysis {
  summary: string;
  sentiment: Sentiment;
  predictedCategory: TicketCategory;
  suggestedPriority: TicketPriority;
  recommendedAction: string;
  draftResponse: string;
  replyLanguage: SupportedLanguage;
  knowledgeSourceTitle: string | null;
  requiresHumanReview: boolean;
  reviewReason?: string;
}

export interface Ticket {
  id: string;
  companyId: string;
  number: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerCompany: string;
  customerLanguage: SupportedLanguage;
  detectedLanguage: SupportedLanguage;
  assigneeName: string;
  createdAt: string;
  updatedAt: string;
  responseTimeMinutes?: number;
  messages: TicketMessage[];
  aiAnalysis?: AIAnalysis;
}

export interface NotificationItem {
  id: string;
  companyId: string;
  title: string;
  description: string;
  createdAt: string;
  read: boolean;
  ticketId?: string;
  type: "ticket" | "ai" | "system";
}

export interface AuditEvent {
  id: string;
  companyId: string;
  companyName: string;
  actor: string;
  action: string;
  target: string;
  outcome: "Success" | "Pending Review" | "Blocked";
  ticketId?: string;
  createdAt: string;
}

export interface TrendPoint {
  date: string;
  opened: number;
  resolved: number;
}
