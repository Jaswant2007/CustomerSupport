import { NextRequest, NextResponse } from "next/server";
import { validateLocale, type SupportedLocale } from "@/lib/i18n/config";
import type { KnowledgeArticle } from "@/lib/db/schema";

/**
 * Rate-limited Support Chat Endpoint (/api/chat)
 *
 * Rules:
 * - Rate limit: 15 requests / 60s per client IP.
 * - Replies in the user's selected language.
 * - Requires login for account-specific questions.
 * - Asks ONE clarifying question if details are missing.
 * - Answers ONLY from approved help articles for the active company; otherwise offers a human.
 */

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 15;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

const ACCOUNT_TERMS = [
  "account",
  "password",
  "login",
  "invoice",
  "refund",
  "billing",
  "order",
  "ஆர்டர்",
  "கணக்கு",
  "रिफंड",
  "खाता",
  "اکاؤنٹ",
  "آرڈر",
  "konto",
  "bestellung",
  "compte",
  "facture",
];

const LOCALIZED_PROMPTS: Record<
  SupportedLocale,
  {
    rateLimited: string;
    loginRequired: string;
    askOneQuestion: string;
    offerHuman: string;
  }
> = {
  en: {
    rateLimited: "Too many messages. Please wait a minute before trying again.",
    loginRequired:
      "Account and order questions require you to sign in first so we can verify your organization.",
    askOneQuestion:
      "Could you share a bit more detail—for example, which topic (order delivery, billing, or login) you need help with?",
    offerHuman:
      "I do not have an approved help article covering that exact question. Would you like me to connect you with a human support agent?",
  },
  ta: {
    rateLimited: "அதிக கோரிக்கைகள் அனுப்பப்பட்டுள்ளன. ஒரு நிமிடம் கழித்து முயற்சிக்கவும்.",
    loginRequired:
      "கணக்கு மற்றும் ஆர்டர் தொடர்பான கேள்விகளுக்கு முதலில் உள்நுழையவும்.",
    askOneQuestion:
      "உங்கள் கேள்வி எதைப் பற்றியது (ஆர்டர் டெலிவரி, பில்லிங் அல்லது உள்நுழைவு) என்பதைக் குறிப்பிட முடியுமா?",
    offerHuman:
      "இதற்கான அங்கீகரிக்கப்பட்ட உதவி கட்டுரை என்னிடம் இல்லை. மனித ஆதரவு முகவருடன் இணைக்கட்டுமா?",
  },
  hi: {
    rateLimited: "बहुत अधिक संदेश भेजे गए हैं। कृपया एक मिनट बाद पुनः प्रयास करें।",
    loginRequired:
      "खाते और ऑर्डर से जुड़े प्रश्नों के लिए कृपया पहले साइन इन करें।",
    askOneQuestion:
      "क्या आप थोड़ा और विवरण दे सकते हैं—जैसे यह प्रश्न ऑर्डर, बिलिंग या लॉगिन से जुड़ा है?",
    offerHuman:
      "मेरे पास इस विषय पर कोई अनुमोदित सहायता लेख नहीं है। क्या मैं आपको किसी मानव सहायता एजेंट से जोड़ूँ?",
  },
  ur: {
    rateLimited: "بہت زیادہ پیغامات بھیجے گئے ہیں۔ براہ کرم ایک منٹ بعد دوبارہ کوشش کریں۔",
    loginRequired:
      "اکاؤنٹ اور آرڈر کے سوالات کے لیے براہ کرم پہلے سائن ان کریں۔",
    askOneQuestion:
      "کیا آپ تھوڑی مزید تفصیل بتا سکتے ہیں—مثلاً یہ سوال آرڈر، بلنگ یا لاگ ان سے متعلق ہے؟",
    offerHuman:
      "میرے پاس اس موضوع پر کوئی منظور شدہ مدد کا مضمون موجود نہیں ہے۔ کیا میں آپ کو انسانی ایجنٹ سے جوڑ دوں؟",
  },
  de: {
    rateLimited: "Zu viele Anfragen. Bitte warten Sie eine Minute.",
    loginRequired:
      "Für Konto- und Bestellfragen melden Sie sich bitte zuerst an.",
    askOneQuestion:
      "Könnten Sie ein Detail ergänzen—geht es um Bestellung, Abrechnung oder Anmeldung?",
    offerHuman:
      "Dazu liegt mir kein freigegebener Hilfeartikel vor. Möchten Sie mit einem menschlichen Agenten sprechen?",
  },
  fr: {
    rateLimited: "Trop de messages. Veuillez patienter une minute.",
    loginRequired:
      "Veuillez vous connecter d'abord pour les questions liées à votre compte ou commande.",
    askOneQuestion:
      "Pouvez-vous préciser si votre question concerne une commande, la facturation ou la connexion ?",
    offerHuman:
      "Je n'ai pas d'article d'aide approuvé sur ce point. Souhaitez-vous parler à un agent humain ?",
  },
};

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: LOCALIZED_PROMPTS.en.rateLimited },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const locale = validateLocale(body?.locale);
    const companyId =
      typeof body?.companyId === "string" ? body.companyId : "";
    const isAuthenticated = Boolean(body?.isAuthenticated);
    const articles = Array.isArray(body?.articles)
      ? (body.articles as KnowledgeArticle[])
      : [];

    const copy = LOCALIZED_PROMPTS[locale];

    if (!message || message.length < 6 || message.split(/\s+/).length < 2) {
      return NextResponse.json({
        reply: copy.askOneQuestion,
        locale,
        requiresLogin: false,
        offerHuman: false,
        sourceArticleTitle: null,
      });
    }

    const lower = message.toLowerCase();
    const isAccountQuestion = ACCOUNT_TERMS.some((term) => lower.includes(term));

    if (isAccountQuestion && !isAuthenticated) {
      return NextResponse.json({
        reply: copy.loginRequired,
        locale,
        requiresLogin: true,
        offerHuman: false,
        sourceArticleTitle: null,
      });
    }

    // Strict tenant + approved policy grounding
    const approved = articles.filter(
      (a) => a.companyId === companyId && a.isApprovedPolicy
    );

    const matched = approved.find((a) => {
      const tr = a.translations[locale];
      const hay = `${a.sourceTitle} ${a.sourceContent} ${tr?.title ?? ""} ${tr?.content ?? ""}`.toLowerCase();
      return lower
        .split(/\s+/)
        .filter((w: string) => w.length > 3)
        .some((w: string) => hay.includes(w));
    });

    if (!matched) {
      return NextResponse.json({
        reply: copy.offerHuman,
        locale,
        requiresLogin: false,
        offerHuman: true,
        sourceArticleTitle: null,
      });
    }

    const localized = matched.translations[locale];
    return NextResponse.json({
      reply: localized?.content ?? matched.sourceContent,
      locale,
      requiresLogin: false,
      offerHuman: false,
      sourceArticleTitle: localized?.title ?? matched.sourceTitle,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid chat request" },
      { status: 400 }
    );
  }
}
