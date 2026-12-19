export type TicketStatus = "open" | "pending" | "resolved";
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

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  company?: string;
  plan?: "Starter" | "Growth" | "Enterprise";
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  senderId: string;
  senderName: string;
  senderRole: "customer" | "agent" | "system";
  content: string;
  createdAt: string;
}

export interface AIAnalysis {
  summary: string;
  sentiment: Sentiment;
  predictedCategory: TicketCategory;
  suggestedPriority: TicketPriority;
  recommendedAction: string;
  draftResponse: string;
  confidence: number;
  isSimulated: true; // Explicit marker for Week 1 simulated AI layer
}

export interface Ticket {
  id: string;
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
  customerPlan: "Starter" | "Growth" | "Enterprise";
  assigneeName: string;
  createdAt: string;
  updatedAt: string;
  responseTimeMinutes?: number;
  messages: TicketMessage[];
  aiAnalysis?: AIAnalysis;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  read: boolean;
  ticketId?: string;
  type: "ticket" | "ai" | "system";
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  ticketId?: string;
  createdAt: string;
}

export interface TrendPoint {
  date: string;
  opened: number;
  resolved: number;
  avgResponseMins: number;
}
