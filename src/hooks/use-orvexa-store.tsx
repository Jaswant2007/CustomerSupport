"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";
import {
  COUNTRY_COOKIE_NAME,
  COUNTRY_STORAGE_KEY,
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  LOCALE_META,
  LOCALE_STORAGE_KEY,
  validateLocale,
  type SupportedLocale,
} from "@/lib/i18n/config";
import { SUGGESTED_COUNTRY_CODE } from "@/lib/i18n/regions";
import { getMessages, type Messages } from "@/lib/i18n/dictionaries";
import {
  DEFAULT_EMPTY_COMPANY,
  INITIAL_AUDIT_EVENTS,
  INITIAL_COMPANIES,
  INITIAL_KNOWLEDGE_ARTICLES,
  INITIAL_NOTIFICATIONS,
  INITIAL_TICKETS,
} from "@/lib/mock-data";
import type {
  AISuggestion,
  AuditEvent,
  Company,
  ConversationMessage,
  KnowledgeArticle,
  NotificationItem,
  Ticket,
  TicketCategory,
  TicketPriority,
  TicketStatus,
  User,
  UserRole,
} from "@/lib/db/schema";

interface CreateTicketInput {
  subject: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  language: SupportedLocale;
}

interface CreateArticleInput {
  title: string;
  content: string;
  category: TicketCategory;
  sourceLanguage: SupportedLocale;
  isApprovedPolicy: boolean;
  attachmentName?: string;
}

interface OrvexaContextValue {
  locale: SupportedLocale;
  setLocale: (loc: SupportedLocale) => void;
  countryCode: string;
  setCountryCode: (code: string) => void;
  t: Messages;
  companies: Company[];
  activeCompany: Company;
  switchCompany: (companyId: string) => void;
  updateCompanySettings: (
    updates: Partial<
      Pick<Company, "defaultLanguage" | "supportedLanguages" | "aiInstructions">
    >
  ) => void;
  tickets: Ticket[];
  articles: KnowledgeArticle[];
  notifications: NotificationItem[];
  auditEvents: AuditEvent[];
  currentUser: User | null;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedTicketId: string | null;
  setSelectedTicketId: (id: string | null) => void;
  updateTicketStatus: (ticketId: string, status: TicketStatus) => void;
  updateTicketPriority: (ticketId: string, priority: TicketPriority) => void;
  updateTicketLanguage: (ticketId: string, language: SupportedLocale) => void;
  sendReply: (
    ticketId: string,
    content: string,
    senderRole: "agent" | "customer",
    sourceLang: SupportedLocale,
    simulateTranslationFailure?: boolean
  ) => Promise<void>;
  saveAISuggestion: (ticketId: string, suggestion: AISuggestion) => void;
  createTicket: (input: CreateTicketInput) => Promise<Ticket>;
  createArticle: (input: CreateArticleInput) => void;
  verifyArticleTranslation: (articleId: string, targetLocale: SupportedLocale) => void;
  translateArticleToLocale: (articleId: string, targetLocale: SupportedLocale) => Promise<void>;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  loginUser: (
    email: string,
    name: string,
    role: UserRole,
    companyName?: string
  ) => void;
  logoutUser: () => void;
  updateProfile: (
    updates: Partial<Pick<User, "name" | "email" | "preferredLanguage">>
  ) => void;
}

const OrvexaContext = createContext<OrvexaContextValue | undefined>(undefined);

export function OrvexaProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(DEFAULT_LOCALE);
  const [countryCode, setCountryCodeState] = useState<string>(SUGGESTED_COUNTRY_CODE);
  const [companies, setCompanies] = useState<Company[]>(INITIAL_COMPANIES);
  const [activeCompanyId, setActiveCompanyId] = useState<string>("");
  const [allTickets, setAllTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [allArticles, setAllArticles] = useState<KnowledgeArticle[]>(
    INITIAL_KNOWLEDGE_ARTICLES
  );
  const [allNotifications, setAllNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [allAuditEvents, setAllAuditEvents] =
    useState<AuditEvent[]>(INITIAL_AUDIT_EVENTS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedCountry = localStorage.getItem(COUNTRY_STORAGE_KEY);
      if (savedCountry) setCountryCodeState(savedCountry);

      const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved) {
        const valid = validateLocale(saved);
        setLocaleState(valid);
        document.documentElement.lang = valid;
        document.documentElement.dir = LOCALE_META[valid].dir;
        return;
      }
      const browserLang = navigator.language || "en";
      const detected = validateLocale(browserLang);
      setLocaleState(detected);
      localStorage.setItem(LOCALE_STORAGE_KEY, detected);
      document.documentElement.lang = detected;
      document.documentElement.dir = LOCALE_META[detected].dir;
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setCountryCode = useCallback((code: string) => {
    setCountryCodeState(code);
    try {
      localStorage.setItem(COUNTRY_STORAGE_KEY, code);
      document.cookie = `${COUNTRY_COOKIE_NAME}=${code}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setLocale = useCallback((next: SupportedLocale) => {
    const valid = validateLocale(next);
    setLocaleState(valid);
    setCurrentUser((prev) => (prev ? { ...prev, preferredLanguage: valid } : null));
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, valid);
      document.cookie = `${LOCALE_COOKIE_NAME}=${valid}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = valid;
      document.documentElement.dir = LOCALE_META[valid].dir;
    } catch {
      // Ignore storage errors
    }
  }, []);

  const t = useMemo(() => getMessages(locale), [locale]);

  const activeCompany = useMemo(
    () =>
      companies.find((c) => c.id === activeCompanyId) ??
      companies[0] ??
      DEFAULT_EMPTY_COMPANY,
    [companies, activeCompanyId]
  );

  // Strict tenant isolation: only return data when a real company exists and matches
  const tickets = useMemo(
    () =>
      currentUser
        ? allTickets.filter((tk) => tk.companyId === activeCompany.id)
        : [],
    [allTickets, activeCompany.id, currentUser]
  );
  const articles = useMemo(
    () =>
      currentUser
        ? allArticles.filter((a) => a.companyId === activeCompany.id)
        : [],
    [allArticles, activeCompany.id, currentUser]
  );
  const notifications = useMemo(
    () =>
      currentUser
        ? allNotifications.filter((n) => n.companyId === activeCompany.id)
        : [],
    [allNotifications, activeCompany.id, currentUser]
  );
  const auditEvents = useMemo(
    () =>
      currentUser
        ? allAuditEvents.filter((a) => a.companyId === activeCompany.id)
        : [],
    [allAuditEvents, activeCompany.id, currentUser]
  );

  const appendAudit = useCallback(
    (
      companyId: string,
      actor: string,
      action: string,
      target: string,
      outcome: AuditEvent["outcome"],
      ticketId?: string
    ) => {
      setAllAuditEvents((prev) => [
        {
          id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          companyId,
          actor,
          action,
          target,
          outcome,
          ticketId,
          createdAt: new Date().toISOString(),
        },
        ...prev.slice(0, 30),
      ]);
    },
    []
  );

  const switchCompany = useCallback(
    (companyId: string) => {
      const target = companies.find((c) => c.id === companyId);
      if (!target) return;
      setActiveCompanyId(companyId);
      const firstTicket = allTickets.find((tk) => tk.companyId === companyId);
      setSelectedTicketId(firstTicket?.id ?? null);
      toast.success(target.name);
    },
    [allTickets, companies]
  );

  const updateCompanySettings = useCallback(
    (
      updates: Partial<
        Pick<Company, "defaultLanguage" | "supportedLanguages" | "aiInstructions">
      >
    ) => {
      if (!currentUser) return;
      setCompanies((prev) =>
        prev.map((c) =>
          c.id === activeCompany.id ? { ...c, ...updates } : c
        )
      );
      appendAudit(
        activeCompany.id,
        currentUser.name,
        "updated company language/AI settings",
        activeCompany.name,
        "Success"
      );
      toast.success(t.settings.savedToast);
    },
    [activeCompany.id, activeCompany.name, appendAudit, currentUser, t.settings.savedToast]
  );

  const updateTicketStatus = useCallback(
    (ticketId: string, status: TicketStatus) => {
      if (!currentUser) return;
      setAllTickets((prev) =>
        prev.map((tk) => {
          if (tk.id !== ticketId || tk.companyId !== activeCompany.id) return tk;
          appendAudit(
            activeCompany.id,
            currentUser.name,
            `updated status to ${status} on`,
            tk.number,
            "Success",
            tk.id
          );
          return { ...tk, status, updatedAt: new Date().toISOString() };
        })
      );
      toast.success(t.statuses[status]);
    },
    [activeCompany.id, appendAudit, currentUser, t.statuses]
  );

  const updateTicketPriority = useCallback(
    (ticketId: string, priority: TicketPriority) => {
      if (!currentUser) return;
      setAllTickets((prev) =>
        prev.map((tk) => {
          if (tk.id !== ticketId || tk.companyId !== activeCompany.id) return tk;
          appendAudit(
            activeCompany.id,
            currentUser.name,
            `updated priority to ${priority} on`,
            tk.number,
            "Success",
            tk.id
          );
          return { ...tk, priority, updatedAt: new Date().toISOString() };
        })
      );
      toast.success(t.priorities[priority]);
    },
    [activeCompany.id, appendAudit, currentUser, t.priorities]
  );

  const updateTicketLanguage = useCallback(
    (ticketId: string, language: SupportedLocale) => {
      if (!currentUser) return;
      setAllTickets((prev) =>
        prev.map((tk) => {
          if (tk.id !== ticketId || tk.companyId !== activeCompany.id) return tk;
          appendAudit(
            activeCompany.id,
            currentUser.name,
            `corrected detected language to ${language.toUpperCase()} on`,
            tk.number,
            "Success",
            tk.id
          );
          return {
            ...tk,
            detectedLanguage: language,
            customerLanguage: language,
            updatedAt: new Date().toISOString(),
          };
        })
      );
      toast.success(LOCALE_META[language].nativeName);
    },
    [activeCompany.id, appendAudit, currentUser]
  );

  const sendReply = useCallback(
    async (
      ticketId: string,
      content: string,
      senderRole: "agent" | "customer",
      sourceLang: SupportedLocale,
      simulateTranslationFailure = false
    ) => {
      if (!currentUser) return;
      const trimmed = content.trim();
      if (!trimmed) return;

      const targetTicket = allTickets.find(
        (tk) => tk.id === ticketId && tk.companyId === activeCompany.id
      );
      if (!targetTicket) return;

      const targetLang: SupportedLocale =
        senderRole === "agent"
          ? targetTicket.customerLanguage
          : activeCompany.defaultLanguage;

      let translatedContent: string | undefined;
      let translationStatus: ConversationMessage["translationStatus"] = "verified";
      let translationProvider: string | undefined;
      let translatedAt: string | undefined;

      if (sourceLang !== targetLang || simulateTranslationFailure) {
        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: trimmed,
              sourceLocale: sourceLang,
              targetLocale: targetLang,
              simulateFailure: simulateTranslationFailure,
            }),
          });
          if (res.ok) {
            const data = await res.json();
            translatedContent = data.translatedContent ?? undefined;
            translationStatus = data.translationStatus;
            translationProvider = data.translationProvider;
            translatedAt = data.translatedAt;
          } else {
            translationStatus = "unavailable";
          }
        } catch {
          translationStatus = "unavailable";
        }
      }

      const senderName =
        senderRole === "customer"
          ? targetTicket.customerName
          : currentUser.name;

      const newMsg: ConversationMessage = {
        id: `msg-${Date.now()}`,
        ticketId,
        companyId: activeCompany.id,
        senderId: currentUser.id,
        senderName,
        senderRole,
        originalContent: trimmed,
        sourceLanguage: sourceLang,
        translatedContent,
        targetLanguage: targetLang,
        translationStatus,
        translationProvider,
        translatedAt,
        createdAt: new Date().toISOString(),
      };

      setAllTickets((prev) =>
        prev.map((tk) =>
          tk.id === ticketId && tk.companyId === activeCompany.id
            ? {
                ...tk,
                status:
                  senderRole === "agent"
                    ? "waiting_for_customer"
                    : "received",
                updatedAt: new Date().toISOString(),
                messages: [...tk.messages, newMsg],
              }
            : tk
        )
      );

      appendAudit(
        activeCompany.id,
        senderName,
        `replied (${sourceLang.toUpperCase()} -> ${targetLang.toUpperCase()}) on`,
        targetTicket.number,
        translationStatus === "unavailable" ? "Fallback" : "Success",
        ticketId
      );

      toast.success(
        translationStatus === "unavailable"
          ? t.inbox.translationFallback
          : t.inbox.sendReply
      );
    },
    [
      activeCompany.defaultLanguage,
      activeCompany.id,
      allTickets,
      appendAudit,
      currentUser,
      t.inbox.sendReply,
      t.inbox.translationFallback,
    ]
  );

  const saveAISuggestion = useCallback(
    (ticketId: string, suggestion: AISuggestion) => {
      setAllTickets((prev) =>
        prev.map((tk) =>
          tk.id === ticketId && tk.companyId === activeCompany.id
            ? { ...tk, aiSuggestion: suggestion }
            : tk
        )
      );
      appendAudit(
        activeCompany.id,
        "AI Reply Assistant",
        `prepared ${suggestion.replyLanguage.toUpperCase()} reply draft on`,
        ticketId,
        suggestion.requiresHumanApproval ? "Pending Approval" : "Success",
        ticketId
      );
    },
    [activeCompany.id, appendAudit]
  );

  const createTicket = useCallback(
    async (input: CreateTicketInput): Promise<Ticket> => {
      const nextNum = 1001 + allTickets.length;
      const ticketId = `tkt-${Date.now()}`;
      const nowIso = new Date().toISOString();

      let translatedToEnglish: string | undefined;
      let translationStatus: ConversationMessage["translationStatus"] = "verified";

      if (input.language !== "en") {
        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: input.description,
              sourceLocale: input.language,
              targetLocale: "en",
            }),
          });
          if (res.ok) {
            const data = await res.json();
            translatedToEnglish = data.translatedContent ?? undefined;
            translationStatus = data.translationStatus;
          }
        } catch {
          translationStatus = "unavailable";
        }
      }

      const customerName = currentUser?.name ?? "Customer";
      const customerEmail = currentUser?.email ?? "";
      const customerId = currentUser?.id ?? `cust-${Date.now()}`;

      const newTicket: Ticket = {
        id: ticketId,
        companyId: activeCompany.id,
        number: `ORV-${nextNum}`,
        subject: input.subject,
        status: "submitted",
        priority: input.priority,
        category: input.category,
        customerId,
        customerName,
        customerEmail,
        customerLanguage: input.language,
        detectedLanguage: input.language,
        assigneeName: "Unassigned",
        createdAt: nowIso,
        updatedAt: nowIso,
        messages: [
          {
            id: `msg-${Date.now()}`,
            ticketId,
            companyId: activeCompany.id,
            senderId: customerId,
            senderName: customerName,
            senderRole: "customer",
            originalContent: input.description,
            sourceLanguage: input.language,
            translatedContent: translatedToEnglish,
            targetLanguage: input.language !== "en" ? "en" : undefined,
            translationStatus,
            translationProvider: "Orvexa Server Adapter",
            translatedAt: nowIso,
            createdAt: nowIso,
          },
        ],
      };

      setAllTickets((prev) => [newTicket, ...prev]);
      setAllNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          companyId: activeCompany.id,
          targetRole: "admin",
          titleByLocale: {
            en: `New ticket: ${newTicket.number}`,
            ta: `புதிய கோரிக்கை: ${newTicket.number}`,
            hi: `नया टिकट: ${newTicket.number}`,
            ur: `نیا ٹکٹ: ${newTicket.number}`,
            de: `Neues Ticket: ${newTicket.number}`,
            fr: `Nouveau ticket : ${newTicket.number}`,
          },
          bodyByLocale: {
            en: newTicket.subject,
            ta: newTicket.subject,
            hi: newTicket.subject,
            ur: newTicket.subject,
            de: newTicket.subject,
            fr: newTicket.subject,
          },
          ticketId,
          read: false,
          createdAt: nowIso,
        },
        ...prev,
      ]);

      appendAudit(
        activeCompany.id,
        customerName,
        `submitted ticket (${input.language.toUpperCase()})`,
        newTicket.number,
        "Success",
        ticketId
      );

      toast.success(t.portal.confirmationTitle);
      return newTicket;
    },
    [activeCompany.id, allTickets.length, appendAudit, currentUser, t.portal.confirmationTitle]
  );

  const createArticle = useCallback(
    (input: CreateArticleInput) => {
      if (!currentUser) return;
      const today = new Date().toISOString().slice(0, 10);
      const article: KnowledgeArticle = {
        id: `kb-${Date.now()}`,
        companyId: activeCompany.id,
        category: input.category,
        sourceLanguage: input.sourceLanguage,
        sourceTitle: input.title,
        sourceContent: input.content,
        isApprovedPolicy: input.isApprovedPolicy,
        attachmentName: input.attachmentName,
        translations: {
          [input.sourceLanguage]: {
            locale: input.sourceLanguage,
            title: input.title,
            content: input.content,
            isVerifiedPolicy: input.isApprovedPolicy,
            translationStatus: "verified",
            updatedAt: today,
          },
        },
        createdAt: today,
        updatedAt: today,
      };
      setAllArticles((prev) => [article, ...prev]);
      appendAudit(
        activeCompany.id,
        currentUser.name,
        `created KB article (${input.sourceLanguage.toUpperCase()})`,
        input.title,
        "Success"
      );
      toast.success(t.common.save);
    },
    [activeCompany.id, appendAudit, currentUser, t.common.save]
  );

  const translateArticleToLocale = useCallback(
    async (articleId: string, targetLocale: SupportedLocale) => {
      const article = allArticles.find(
        (a) => a.id === articleId && a.companyId === activeCompany.id
      );
      if (!article) return;

      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: article.sourceContent,
          sourceLocale: article.sourceLanguage,
          targetLocale,
        }),
      });
      const data = res.ok ? await res.json() : null;
      const today = new Date().toISOString().slice(0, 10);

      setAllArticles((prev) =>
        prev.map((a) =>
          a.id === articleId && a.companyId === activeCompany.id
            ? {
                ...a,
                updatedAt: today,
                translations: {
                  ...a.translations,
                  [targetLocale]: {
                    locale: targetLocale,
                    title: `[${targetLocale.toUpperCase()}] ${a.sourceTitle}`,
                    content: data?.translatedContent ?? a.sourceContent,
                    isVerifiedPolicy: false,
                    translationStatus: "machine",
                    updatedAt: today,
                  },
                },
              }
            : a
        )
      );

      appendAudit(
        activeCompany.id,
        "Orvexa Server Adapter",
        `generated unverified ${targetLocale.toUpperCase()} translation for`,
        article.sourceTitle,
        "Pending Approval"
      );
      toast.success(t.knowledge.machineBadge);
    },
    [activeCompany.id, allArticles, appendAudit, t.knowledge.machineBadge]
  );

  const verifyArticleTranslation = useCallback(
    (articleId: string, targetLocale: SupportedLocale) => {
      setAllArticles((prev) =>
        prev.map((a) => {
          if (a.id !== articleId || a.companyId !== activeCompany.id) return a;
          const existing = a.translations[targetLocale];
          if (!existing) return a;
          return {
            ...a,
            translations: {
              ...a.translations,
              [targetLocale]: {
                ...existing,
                isVerifiedPolicy: true,
                translationStatus: "verified",
              },
            },
          };
        })
      );
      toast.success(t.common.verifiedPolicy);
    },
    [activeCompany.id, t.common.verifiedPolicy]
  );

  const markNotificationRead = useCallback((id: string) => {
    setAllNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setAllNotifications((prev) =>
      prev.map((n) =>
        n.companyId === activeCompany.id ? { ...n, read: true } : n
      )
    );
  }, [activeCompany.id]);

  const loginUser = useCallback(
    (
      email: string,
      name: string,
      role: UserRole,
      companyName?: string
    ) => {
      const compName = companyName?.trim();
      if (compName) {
        const newCompId = `comp-${Date.now()}`;
        const newCompany: Company = {
          id: newCompId,
          name: compName,
          defaultLanguage: locale,
          supportedLanguages: ["en", "ta", "hi", "ur", "de", "fr"],
          aiInstructions: "",
          glossaryTerms: [],
        };
        setCompanies((prev) => [...prev, newCompany]);
        setActiveCompanyId(newCompId);
        setSelectedTicketId(null);
        setCurrentUser({
          id: `usr-${Date.now()}`,
          name,
          email,
          role,
          companyId: newCompId,
          preferredLanguage: locale,
          isDemoSession: false,
        });
        return;
      }

      const targetCompany = companies[0] ?? DEFAULT_EMPTY_COMPANY;
      if (companies.length === 0) {
        setCompanies([targetCompany]);
        setActiveCompanyId(targetCompany.id);
      }

      setCurrentUser({
        id: `usr-${Date.now()}`,
        name,
        email,
        role,
        companyId: targetCompany.id,
        preferredLanguage: locale,
        isDemoSession: false,
      });
    },
    [companies, locale]
  );

  const logoutUser = useCallback(() => {
    setCurrentUser(null);
    setSelectedTicketId(null);
  }, []);

  const updateProfile = useCallback(
    (updates: Partial<Pick<User, "name" | "email" | "preferredLanguage">>) => {
      if (updates.preferredLanguage) {
        setLocale(updates.preferredLanguage);
      }
      setCurrentUser((prev) => (prev ? { ...prev, ...updates } : null));
      toast.success(t.settings.savedToast);
    },
    [setLocale, t.settings.savedToast]
  );

  const value = useMemo<OrvexaContextValue>(
    () => ({
      locale,
      setLocale,
      countryCode,
      setCountryCode,
      t,
      companies,
      activeCompany,
      switchCompany,
      updateCompanySettings,
      tickets,
      articles,
      notifications,
      auditEvents,
      currentUser,
      commandOpen,
      setCommandOpen,
      selectedTicketId,
      setSelectedTicketId,
      updateTicketStatus,
      updateTicketPriority,
      updateTicketLanguage,
      sendReply,
      saveAISuggestion,
      createTicket,
      createArticle,
      verifyArticleTranslation,
      translateArticleToLocale,
      markNotificationRead,
      markAllNotificationsRead,
      loginUser,
      logoutUser,
      updateProfile,
    }),
    [
      locale,
      setLocale,
      countryCode,
      setCountryCode,
      t,
      companies,
      activeCompany,
      switchCompany,
      updateCompanySettings,
      tickets,
      articles,
      notifications,
      auditEvents,
      currentUser,
      commandOpen,
      selectedTicketId,
      updateTicketStatus,
      updateTicketPriority,
      updateTicketLanguage,
      sendReply,
      saveAISuggestion,
      createTicket,
      createArticle,
      verifyArticleTranslation,
      translateArticleToLocale,
      markNotificationRead,
      markAllNotificationsRead,
      loginUser,
      logoutUser,
      updateProfile,
    ]
  );

  return (
    <OrvexaContext.Provider value={value}>{children}</OrvexaContext.Provider>
  );
}

export function useOrvexaStore() {
  const ctx = useContext(OrvexaContext);
  if (!ctx) {
    throw new Error("useOrvexaStore must be used within OrvexaProvider");
  }
  return ctx;
}
