import type { SupportedLocale } from "@/lib/i18n/config";

/**
 * Orvexa Multi-Tenant Multilingual Database Schema
 * Designed for PostgreSQL / Supabase with Row-Level Security (company_id isolation).
 */

export type TicketStatus =
  | "submitted"
  | "received"
  | "assigned"
  | "waiting_for_customer"
  | "resolved";

export type TicketPriority = "urgent" | "high" | "medium" | "low";

export type TicketCategory =
  | "Order & Delivery"
  | "Billing"
  | "Technical"
  | "Account"
  | "API & Webhooks"
  | "Security";

export type Sentiment = "Urgent" | "Frustrated" | "Neutral" | "Positive";
export type UserRole = "admin" | "agent" | "customer";
export type TranslationStatus = "verified" | "machine" | "unavailable";

export interface Company {
  id: string;
  name: string;
  defaultLanguage: SupportedLocale;
  supportedLanguages: SupportedLocale[];
  aiInstructions: string;
  glossaryTerms: { term: string; note: string }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyId: string;
  preferredLanguage: SupportedLocale;
  isDemoSession: boolean;
}

export interface ConversationMessage {
  id: string;
  ticketId: string;
  companyId: string;
  senderId: string;
  senderName: string;
  senderRole: "customer" | "agent";
  // Original preserved for audit & context
  originalContent: string;
  sourceLanguage: SupportedLocale;
  // Separate translation fields
  translatedContent?: string;
  targetLanguage?: SupportedLocale;
  translationStatus: TranslationStatus;
  translationProvider?: string;
  translatedAt?: string;
  createdAt: string;
}

export interface AISuggestion {
  summary: string;
  detectedLanguage: SupportedLocale;
  replyLanguage: SupportedLocale;
  sentiment: Sentiment;
  suggestedPriority: TicketPriority;
  draftResponse: string;
  translatedDraftForAgent?: string;
  knowledgeArticleId: string | null;
  knowledgeArticleTitle: string | null;
  requiresHumanApproval: boolean;
  uncertaintyNote?: string;
  sensitiveActionFlag: boolean;
  generatedAt: string;
}

export interface Ticket {
  id: string;
  companyId: string;
  number: string;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerLanguage: SupportedLocale;
  detectedLanguage: SupportedLocale;
  assigneeName: string;
  createdAt: string;
  updatedAt: string;
  resolutionTimeMinutes?: number;
  satisfactionScore?: number; // 1-5 when rated by customer
  messages: ConversationMessage[];
  aiSuggestion?: AISuggestion;
}

export interface KnowledgeArticleTranslation {
  locale: SupportedLocale;
  title: string;
  content: string;
  isVerifiedPolicy: boolean;
  translationStatus: TranslationStatus;
  updatedAt: string;
}

export interface KnowledgeArticle {
  id: string;
  companyId: string;
  category: TicketCategory;
  sourceLanguage: SupportedLocale;
  sourceTitle: string;
  sourceContent: string;
  isApprovedPolicy: boolean;
  attachmentName?: string;
  translations: Partial<Record<SupportedLocale, KnowledgeArticleTranslation>>;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationItem {
  id: string;
  companyId: string;
  targetRole: "admin" | "customer";
  titleByLocale: Partial<Record<SupportedLocale, string>> & { en: string };
  bodyByLocale: Partial<Record<SupportedLocale, string>> & { en: string };
  ticketId?: string;
  read: boolean;
  createdAt: string;
}

export interface AuditEvent {
  id: string;
  companyId: string;
  actor: string;
  action: string;
  target: string;
  outcome: "Success" | "Pending Approval" | "Fallback";
  ticketId?: string;
  createdAt: string;
}
