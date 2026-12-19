import type { AIAnalysis, Ticket } from "@/lib/types";

/**
 * AI Resolution Copilot Service
 *
 * IMPORTANT (Week 1 Architecture):
 * This service is currently backed by deterministic/simulated mock generation
 * so the UI, regeneration, and editing workflows can be demonstrated cleanly
 * without an active OpenAI API key.
 *
 * In Week 2+, replace `generateSimulatedAnalysis` with a server-side Route Handler
 * (`/api/ai/copilot`) calling OpenAI's Responses / Chat Completions API.
 */

export interface CopilotGenerateOptions {
  tone?: "empathetic" | "concise" | "technical";
  variant?: number;
}

export async function generateCopilotAnalysis(
  ticket: Ticket,
  options: CopilotGenerateOptions = {}
): Promise<AIAnalysis> {
  // Simulate realistic network/inference latency (450ms)
  await new Promise((resolve) => setTimeout(resolve, 450));

  const tone = options.tone ?? "empathetic";
  const variant = options.variant ?? 0;

  if (ticket.aiAnalysis && variant === 0 && tone === "empathetic") {
    return ticket.aiAnalysis;
  }

  const firstName = ticket.customerName.split(" ")[0];

  const draftVariants: Record<string, string[]> = {
    Billing: [
      `Hi ${firstName},\n\nThank you for flagging this billing discrepancy on ${ticket.number}. I've reviewed your ${ticket.customerPlan} workspace invoice and confirmed the duplicate charge was triggered by an automatic retry.\n\nI have initiated an immediate refund for the extra charge, which will reflect on your statement within 3–5 business days, and updated your billing webhook so this won't recur.\n\nPlease let me know if you need the updated PDF receipt for your finance team.\n\nBest regards,\nResolveAI Support`,
      `Hi ${firstName},\n\nI'm sorry for the trouble with your recent invoice. I checked your ${ticket.customerCompany} billing ledger and processed a full credit for the duplicate line item under ${ticket.number}.\n\nYour subscription remains active with zero interruption. You'll receive a confirmation email with the adjusted receipt shortly.\n\nWarm regards,\nResolveAI Billing Team`,
    ],
    Technical: [
      `Hi ${firstName},\n\nThanks for reaching out with these details. I inspected the telemetry logs for ${ticket.customerCompany} and reproduced the latency spike you reported.\n\nOur engineering team identified a stale cache node in your region and has already rolled out a configuration patch. Could you please refresh your session and confirm if response times are back to normal?\n\nBest,\nResolveAI Technical Support`,
      `Hi ${firstName},\n\nI've escalated ${ticket.number} and reviewed your workspace diagnostics. The error stems from an expired OAuth token handshake on the integration worker.\n\nI've reset the worker queue on our end—please reconnect the integration under Settings → Integrations and let me know if the sync completes cleanly.\n\nRegards,\nResolveAI Support`,
    ],
    Security: [
      `Hi ${firstName},\n\nThank you for alerting us immediately. Security issues are our highest priority. I have temporarily rotated the affected session tokens for ${ticket.customerCompany} and enabled strict IP allowlist verification.\n\nCould you confirm whether the login attempt from Frankfurt was authorized by your team? Once confirmed, we will finalize the audit report for your compliance records.\n\nSincerely,\nResolveAI Security Operations`,
      `Hi ${firstName},\n\nWe take this very seriously. I've locked down the suspicious API key associated with ${ticket.number} and attached the last 24 hours of access logs to your workspace audit trail.\n\nPlease rotate your primary workspace secret at your earliest convenience and reply here if you'd like a live walkthrough with our security engineer.\n\nBest,\nResolveAI Security Team`,
    ],
    "API & Webhooks": [
      `Hi ${firstName},\n\nThanks for sharing the webhook payload logs. Looking at ${ticket.number}, our delivery worker received a 502 timeout after 5 seconds on your endpoint, which triggered exponential backoff.\n\nI've replayed the 14 queued events to your staging endpoint and increased your timeout threshold to 10s. Let me know once you see the 200 OK acknowledgments on your end.\n\nBest,\nResolveAI Developer Support`,
      `Hi ${firstName},\n\nI checked your webhook signing secret and delivery queue for ${ticket.customerCompany}. The signature mismatch was caused by raw body parsing middleware altering whitespace before HMAC verification.\n\nIf you pass the unparsed buffer to \`verifySignature()\`, the check will pass immediately. Happy to jump on a quick call if you'd like us to verify together.\n\nCheers,\nResolveAI API Team`,
    ],
  };

  const fallbackDrafts = [
    `Hi ${firstName},\n\nThank you for contacting ResolveAI regarding "${ticket.subject}". I've reviewed your request and aligned it with our product & support team.\n\nWe've updated ticket ${ticket.number} and are actively working on the next step for ${ticket.customerCompany}. I will follow up with a concrete update within the next few hours.\n\nBest regards,\nResolveAI Support`,
    `Hi ${firstName},\n\nAppreciate you bringing this to our attention! I've logged all details for ${ticket.customerCompany} under ${ticket.number} and prioritized it with our team.\n\nPlease let me know if there are any additional screenshots or context you'd like us to include.\n\nWarmly,\nResolveAI Support`,
  ];

  const pool = draftVariants[ticket.category] ?? fallbackDrafts;
  let draft = pool[variant % pool.length];

  if (tone === "concise") {
    draft = draft
      .split("\n\n")
      .slice(0, 3)
      .join("\n\n")
      .replace("Thank you for flagging this", "Thanks for flagging this");
  }

  return {
    summary:
      ticket.aiAnalysis?.summary ??
      `${ticket.customerName} (${ticket.customerCompany}) reported an issue regarding ${ticket.subject.toLowerCase()}. Requires prompt verification and clear resolution steps.`,
    sentiment: ticket.aiAnalysis?.sentiment ?? (ticket.priority === "urgent" ? "Urgent" : "Frustrated"),
    predictedCategory: ticket.category,
    suggestedPriority: ticket.priority,
    recommendedAction:
      ticket.aiAnalysis?.recommendedAction ??
      "Verify account logs, apply immediate mitigation, and send transparent ETA to the customer.",
    draftResponse: draft,
    confidence: 94,
    isSimulated: true,
  };
}
