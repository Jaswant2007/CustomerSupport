import type { AIAnalysis, Company, Ticket } from "@/lib/types";
import { LANGUAGE_LABELS } from "@/lib/i18n";

/**
 * AI Suggestion Service (Week 1 Prototype)
 *
 * Safety & Grounding Rules:
 * 1. AI only drafts, summarizes, and recommends. It NEVER claims to have
 *    verified a payment, issued a refund, revoked tokens, or changed account state.
 * 2. Sensitive categories (Billing refunds, Security, Account locks) are always
 *    flagged with `requiresHumanReview: true`.
 * 3. Grounded against the active company's `knowledgeDocs` only (tenant-scoped).
 */

export interface CopilotGenerateOptions {
  tone?: "empathetic" | "concise" | "technical";
  variant?: number;
}

const SENSITIVE_KEYWORDS = ["refund", "charge", "invoice", "sso", "security", "login", "lock", "breach"];

export async function generateCopilotAnalysis(
  ticket: Ticket,
  company: Company,
  options: CopilotGenerateOptions = {}
): Promise<AIAnalysis> {
  await new Promise((resolve) => setTimeout(resolve, 350));

  const tone = options.tone ?? "empathetic";
  const variant = options.variant ?? 0;
  const firstName = ticket.customerName.split(" ")[0];
  const langLabel = LANGUAGE_LABELS[ticket.customerLanguage];

  const isSensitive =
    ticket.category === "Billing" ||
    ticket.category === "Security" ||
    SENSITIVE_KEYWORDS.some((kw) =>
      `${ticket.subject} ${ticket.description}`.toLowerCase().includes(kw)
    );

  // Scoped retrieval: match only against active company's knowledge docs
  const matchedDoc =
    company.knowledgeDocs.find((doc) =>
      doc.title.toLowerCase().includes(ticket.category.toLowerCase().split(" ")[0])
    ) ?? null;

  const targetLangPrefix =
    ticket.customerLanguage !== "en"
      ? `[Draft prepared for ${langLabel} reply — review wording against company glossary]\n\n`
      : "";

  const draftsByCategory: Record<string, string[]> = {
    Billing: [
      `${targetLangPrefix}Hi ${firstName},\n\nThank you for reporting the billing issue on ${ticket.number}. I can help prepare this request. A team member must verify the transaction in our billing ledger and approve any refund or credit adjustment.\n\nWe will update you here as soon as the verification is complete.\n\nBest regards,\n${company.name} Support`,
      `${targetLangPrefix}Hi ${firstName},\n\nThanks for sharing the transaction details for ${ticket.number}. Our billing team will review the invoice records and confirm the next steps before any refund is processed.\n\nPlease let us know if you have any additional receipt numbers to attach.\n\nRegards,\n${company.name} Support`,
    ],
    Security: [
      `${targetLangPrefix}Hi ${firstName},\n\nThank you for alerting us about the login activity on ${ticket.number}. A security team member needs to verify the session logs and confirm your authorized IP ranges before making any account access changes.\n\nCould you confirm whether anyone on your team recognizes this sign-in?\n\nRegards,\n${company.name} Security Support`,
    ],
    Technical: [
      `${targetLangPrefix}Hi ${firstName},\n\nThanks for reaching out about ${ticket.number}. I've summarized the symptoms for our technical team so we can inspect the workspace logs and reproduce the timeout.\n\nCould you share the approximate timestamp and file size of your last export attempt?\n\nBest,\n${company.name} Support`,
    ],
    "API & Webhooks": [
      `${targetLangPrefix}Hi ${firstName},\n\nThank you for reporting the webhook delivery errors on ${ticket.number}. An engineer will review the delivery logs for your endpoint and confirm before replaying queued events.\n\nPlease share any recent response headers from your listener if available.\n\nBest,\n${company.name} Support`,
    ],
  };

  const fallback = [
    `${targetLangPrefix}Hi ${firstName},\n\nThank you for contacting ${company.name} regarding "${ticket.subject}" (${ticket.number}). A team member is reviewing your request and will follow up with concrete next steps.\n\nBest regards,\n${company.name} Support`,
  ];

  const pool = draftsByCategory[ticket.category] ?? fallback;
  let draft = pool[variant % pool.length];

  if (tone === "concise") {
    draft = draft.split("\n\n").slice(0, 3).join("\n\n");
  }

  return {
    summary:
      ticket.aiAnalysis?.summary ??
      `${ticket.customerName} (${ticket.customerCompany}) submitted a ${ticket.category.toLowerCase()} request regarding "${ticket.subject}".`,
    sentiment:
      ticket.aiAnalysis?.sentiment ??
      (ticket.priority === "urgent" ? "Urgent" : "Neutral"),
    predictedCategory: ticket.category,
    suggestedPriority: ticket.priority,
    recommendedAction: isSensitive
      ? "Human verification required: confirm account records before approving any billing or security action."
      : "Review customer details, confirm reproduction steps, and reply in the customer's preferred language.",
    draftResponse: draft,
    replyLanguage: ticket.customerLanguage,
    knowledgeSourceTitle: matchedDoc ? matchedDoc.title : null,
    requiresHumanReview: isSensitive || !matchedDoc,
    reviewReason: isSensitive
      ? "Sensitive billing/security topic — requires team member verification"
      : !matchedDoc
        ? "No matching company policy found — verify answer manually"
        : undefined,
  };
}
