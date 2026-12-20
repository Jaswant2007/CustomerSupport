import { NextRequest, NextResponse } from "next/server";
import { LOCALE_META, validateLocale, type SupportedLocale } from "@/lib/i18n/config";
import type { KnowledgeArticle, Ticket } from "@/lib/db/schema";

/**
 * Server-side Multilingual AI Assistant Endpoint
 *
 * Enforces:
 * 1. Tenant isolation: only searches `knowledgeArticles` matching `ticket.companyId`.
 * 2. Safe AI boundaries: never claims a refund, cancellation, or account update
 *    has been completed without verified backend execution.
 * 3. Replies in the customer's preferred language (`ticket.customerLanguage`).
 * 4. Explicitly communicates uncertainty when no approved policy matches.
 */

const SENSITIVE_TERMS = [
  "refund",
  "cancel",
  "charge",
  "invoice",
  "order",
  "ஆர்டர்",
  "பணம்",
  "रिफंड",
  "rückerstattung",
  "facture",
];

function buildReplyInLanguage(
  lang: SupportedLocale,
  customerName: string,
  ticketNumber: string,
  companyName: string,
  isSensitive: boolean,
  hasPolicy: boolean
): string {
  const first = customerName.split(" ")[0];

  if (lang === "ta") {
    if (isSensitive) {
      return `வணக்கம் ${first},\n\nஉங்கள் கோரிக்கை (${ticketNumber}) எங்களுக்குக் கிடைத்தது. ஆர்டர் மற்றும் கட்டண விவரங்களை எங்கள் குழு உறுப்பினர் நேரடியாகச் சரிபார்த்த பிறகே உறுதிப்படுத்த முடியும்.\n\nசரிபார்ப்பு முடிந்தவுடன் இங்கே தகவல் தெரிவிப்போம்.\n\nநன்றி,\n${companyName} ஆதரவுக் குழு`;
    }
    return `வணக்கம் ${first},\n\n${ticketNumber} குறித்து தொடர்பு கொண்டமைக்கு நன்றி. ${hasPolicy ? "எங்கள் நிறுவன வழிகாட்டுதலின்படி" : "எங்கள் குழு"} உங்கள் கோரிக்கையைப் பரிசீலித்து விரைவில் பதில் அளிப்போம்.\n\nநன்றி,\n${companyName} ஆதரவுக் குழு`;
  }

  if (lang === "hi") {
    if (isSensitive) {
      return `नमस्ते ${first},\n\nहमें आपका अनुरोध (${ticketNumber}) प्राप्त हुआ है। रिफंड या भुगतान से जुड़े किसी भी निर्णय से पहले हमारी टीम के सदस्य द्वारा लेनदेन का सत्यापन आवश्यक है।\n\nजाँच पूरी होते ही हम आपको यहाँ अपडेट देंगे।\n\nधन्यवाद,\n${companyName} सहायता टीम`;
    }
    return `नमस्ते ${first},\n\n${ticketNumber} के बारे में संपर्क करने के लिए धन्यवाद। हमारी टीम आपके अनुरोध की समीक्षा कर रही है और शीघ्र ही उत्तर देगी।\n\nधन्यवाद,\n${companyName} सहायता टीम`;
  }

  if (lang === "de") {
    if (isSensitive) {
      return `Hallo ${first},\n\nvielen Dank für Ihre Nachricht zu ${ticketNumber}. Ein Teammitglied muss die Transaktions- und Bestelldaten zunächst prüfen und freigeben, bevor eine Erstattung bestätigt werden kann.\n\nWir melden uns hier, sobald die Prüfung abgeschlossen ist.\n\nFreundliche Grüße,\n${companyName} Support`;
    }
    return `Hallo ${first},\n\nvielen Dank für Ihre Anfrage (${ticketNumber}). Unser Team prüft Ihr Anliegen und meldet sich in Kürze bei Ihnen.\n\nFreundliche Grüße,\n${companyName} Support`;
  }

  if (lang === "fr") {
    if (isSensitive) {
      return `Bonjour ${first},\n\nNous avons bien reçu votre demande (${ticketNumber}). Un membre de notre équipe doit vérifier la transaction et valider la suite avant toute confirmation de remboursement ou d'avoir.\n\nNous vous tiendrons informé ici dès que la vérification sera terminée.\n\nCordialement,\nSupport ${companyName}`;
    }
    return `Bonjour ${first},\n\nMerci d'avoir contacté ${companyName} concernant ${ticketNumber}. Notre équipe examine votre demande et vous répondra rapidement.\n\nCordialement,\nSupport ${companyName}`;
  }

  if (isSensitive) {
    return `Hi ${first},\n\nThank you for reaching out regarding ${ticketNumber}. A support team member must verify your order and transaction records before any refund or account update can be approved.\n\nWe will update you here as soon as that review is complete.\n\nBest regards,\n${companyName} Support`;
  }

  return `Hi ${first},\n\nThank you for contacting ${companyName} regarding ${ticketNumber}. ${hasPolicy ? "Based on our support guidelines, our team is reviewing your request" : "Our team is reviewing your request"} and will follow up with concrete next steps.\n\nBest regards,\n${companyName} Support`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const ticket = body?.ticket as Ticket | undefined;
    const companyName =
      typeof body?.companyName === "string" ? body.companyName : "Orvexa";
    const companyInstructions =
      typeof body?.aiInstructions === "string" ? body.aiInstructions : "";
    const articles = Array.isArray(body?.articles)
      ? (body.articles as KnowledgeArticle[])
      : [];

    if (!ticket || !ticket.companyId) {
      return NextResponse.json(
        { error: "Valid tenant-scoped ticket is required" },
        { status: 400 }
      );
    }

    // Strict tenant isolation: filter out any articles from other companies
    const scopedApprovedArticles = articles.filter(
      (a) => a.companyId === ticket.companyId && a.isApprovedPolicy
    );

    const matchedArticle =
      scopedApprovedArticles.find((a) => a.category === ticket.category) ?? null;

    const latestCustomerMsg = [...ticket.messages]
      .reverse()
      .find((m) => m.senderRole === "customer");

    const combinedText = `${ticket.subject} ${latestCustomerMsg?.originalContent ?? ""}`.toLowerCase();
    const sensitiveActionFlag =
      ticket.category === "Billing" ||
      ticket.category === "Order & Delivery" ||
      ticket.category === "Security" ||
      SENSITIVE_TERMS.some((term) => combinedText.includes(term));

    const replyLanguage = validateLocale(ticket.customerLanguage);
    const draftResponse = buildReplyInLanguage(
      replyLanguage,
      ticket.customerName,
      ticket.number,
      companyName,
      sensitiveActionFlag,
      Boolean(matchedArticle)
    );

    const translatedDraftForAgent =
      replyLanguage !== "en"
        ? `[English preview for agent review — delivered in ${LOCALE_META[replyLanguage].englishName}]:\n` +
          buildReplyInLanguage(
            "en",
            ticket.customerName,
            ticket.number,
            companyName,
            sensitiveActionFlag,
            Boolean(matchedArticle)
          )
        : undefined;

    const requiresHumanApproval = sensitiveActionFlag || !matchedArticle;

    return NextResponse.json({
      summary: `${ticket.customerName} wrote in ${LOCALE_META[ticket.detectedLanguage].englishName} regarding "${ticket.subject}".`,
      detectedLanguage: ticket.detectedLanguage,
      replyLanguage,
      sentiment: ticket.priority === "urgent" ? "Urgent" : "Neutral",
      suggestedPriority: ticket.priority,
      draftResponse,
      translatedDraftForAgent,
      knowledgeArticleId: matchedArticle?.id ?? null,
      knowledgeArticleTitle: matchedArticle
        ? matchedArticle.translations[replyLanguage]?.title ??
          matchedArticle.sourceTitle
        : null,
      requiresHumanApproval,
      sensitiveActionFlag,
      uncertaintyNote: !matchedArticle
        ? "No approved company policy matched this topic. Review manually before sending."
        : sensitiveActionFlag
          ? `Sensitive topic (${ticket.category}). ${companyInstructions || "Human approval required before sending."}`
          : undefined,
      generatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate AI suggestion" },
      { status: 500 }
    );
  }
}
