import type {
  AuditEvent,
  Company,
  KnowledgeArticle,
  NotificationItem,
  Ticket,
} from "@/lib/db/schema";

export const DEFAULT_EMPTY_COMPANY: Company = {
  id: "comp-default",
  name: "Orvexa",
  defaultLanguage: "en",
  supportedLanguages: ["en", "ta", "hi", "ur", "de", "fr"],
  aiInstructions: "",
  glossaryTerms: [],
};

export const INITIAL_COMPANIES: Company[] = [];
export const INITIAL_TICKETS: Ticket[] = [];
export const INITIAL_KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [];
export const INITIAL_NOTIFICATIONS: NotificationItem[] = [];
export const INITIAL_AUDIT_EVENTS: AuditEvent[] = [];
