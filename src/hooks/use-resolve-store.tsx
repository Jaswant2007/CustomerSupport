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
  DEMO_USERS,
  INITIAL_AUDIT_EVENTS,
  INITIAL_COMPANIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_TICKETS,
} from "@/lib/mock-data";
import { DICTIONARIES, type Dictionary } from "@/lib/i18n";
import type {
  AIAnalysis,
  AuditEvent,
  Company,
  NotificationItem,
  SupportedLanguage,
  Ticket,
  TicketCategory,
  TicketPriority,
  TicketStatus,
  User,
  UserRole,
} from "@/lib/types";

interface CreateTicketInput {
  subject: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  language: SupportedLanguage;
  attachmentName?: string;
}

interface ResolveContextValue {
  companies: Company[];
  activeCompany: Company;
  switchCompany: (companyId: string) => void;
  updateCompanySettings: (
    updates: Partial<
      Pick<Company, "name" | "defaultLanguage" | "supportedLanguages" | "glossaryTerms">
    >
  ) => void;
  tickets: Ticket[];
  allCompanyTickets: Ticket[];
  notifications: NotificationItem[];
  auditEvents: AuditEvent[];
  currentUser: User;
  uiLanguage: SupportedLanguage;
  setUiLanguage: (lang: SupportedLanguage) => void;
  t: Dictionary;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedTicketId: string | null;
  setSelectedTicketId: (id: string | null) => void;
  updateTicketStatus: (ticketId: string, status: TicketStatus) => void;
  updateTicketPriority: (ticketId: string, priority: TicketPriority) => void;
  updateTicketLanguage: (ticketId: string, language: SupportedLanguage) => void;
  addTicketMessage: (
    ticketId: string,
    content: string,
    senderRole?: "agent" | "customer"
  ) => void;
  saveTicketAIAnalysis: (ticketId: string, analysis: AIAnalysis) => void;
  createTicket: (input: CreateTicketInput) => Ticket;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  loginUser: (
    email: string,
    name: string,
    role: UserRole,
    companyName?: string,
    isDemo?: boolean
  ) => void;
  updateProfile: (
    updates: Partial<Pick<User, "name" | "email" | "companyName" | "preferredLanguage">>
  ) => void;
}

const ResolveContext = createContext<ResolveContextValue | undefined>(undefined);

export function ResolveProvider({ children }: { children: React.ReactNode }) {
  const [companies, setCompanies] = useState<Company[]>(INITIAL_COMPANIES);
  const [activeCompanyId, setActiveCompanyId] = useState<string>("comp-acme");
  const [allTickets, setAllTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [allNotifications, setAllNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [allAuditEvents, setAllAuditEvents] =
    useState<AuditEvent[]>(INITIAL_AUDIT_EVENTS);
  const [currentUser, setCurrentUser] = useState<User>(DEMO_USERS.admin);
  const [uiLanguage, setUiLanguage] = useState<SupportedLanguage>("en");
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    INITIAL_TICKETS[0]?.id ?? null
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const activeCompany = useMemo(
    () =>
      companies.find((c) => c.id === activeCompanyId) ?? companies[0],
    [companies, activeCompanyId]
  );

  // Tenant-scoped views: strictly filtered by activeCompanyId
  const tickets = useMemo(
    () => allTickets.filter((t) => t.companyId === activeCompany.id),
    [allTickets, activeCompany.id]
  );

  const notifications = useMemo(
    () => allNotifications.filter((n) => n.companyId === activeCompany.id),
    [allNotifications, activeCompany.id]
  );

  const auditEvents = useMemo(
    () => allAuditEvents.filter((a) => a.companyId === activeCompany.id),
    [allAuditEvents, activeCompany.id]
  );

  const appendAudit = useCallback(
    (
      companyId: string,
      companyName: string,
      actor: string,
      action: string,
      target: string,
      outcome: AuditEvent["outcome"],
      ticketId?: string
    ) => {
      setAllAuditEvents((prev) => [
        {
          id: `aud-${Date.now()}`,
          companyId,
          companyName,
          actor,
          action,
          target,
          outcome,
          ticketId,
          createdAt: new Date().toISOString(),
        },
        ...prev.slice(0, 24),
      ]);
    },
    []
  );

  const switchCompany = useCallback(
    (companyId: string) => {
      const target = companies.find((c) => c.id === companyId);
      if (!target) return;
      setActiveCompanyId(companyId);
      const firstTicket = allTickets.find((t) => t.companyId === companyId);
      setSelectedTicketId(firstTicket?.id ?? null);
      toast.success(`Switched workspace to ${target.name}`);
    },
    [allTickets, companies]
  );

  const updateCompanySettings = useCallback(
    (
      updates: Partial<
        Pick<
          Company,
          "name" | "defaultLanguage" | "supportedLanguages" | "glossaryTerms"
        >
      >
    ) => {
      setCompanies((prev) =>
        prev.map((c) =>
          c.id === activeCompany.id ? { ...c, ...updates } : c
        )
      );
      appendAudit(
        activeCompany.id,
        activeCompany.name,
        currentUser.name,
        "updated company settings",
        activeCompany.name,
        "Success"
      );
      toast.success("Company settings updated");
    },
    [activeCompany.id, activeCompany.name, appendAudit, currentUser.name]
  );

  const updateTicketStatus = useCallback(
    (ticketId: string, status: TicketStatus) => {
      setAllTickets((prev) =>
        prev.map((t) => {
          if (t.id !== ticketId || t.companyId !== activeCompany.id) return t;
          appendAudit(
            activeCompany.id,
            activeCompany.name,
            currentUser.name,
            `changed status to ${status} on`,
            t.number,
            "Success",
            t.id
          );
          toast.success(`${t.number} status updated`);
          return { ...t, status, updatedAt: new Date().toISOString() };
        })
      );
    },
    [activeCompany.id, activeCompany.name, appendAudit, currentUser.name]
  );

  const updateTicketPriority = useCallback(
    (ticketId: string, priority: TicketPriority) => {
      setAllTickets((prev) =>
        prev.map((t) => {
          if (t.id !== ticketId || t.companyId !== activeCompany.id) return t;
          appendAudit(
            activeCompany.id,
            activeCompany.name,
            currentUser.name,
            `set priority to ${priority} on`,
            t.number,
            "Success",
            t.id
          );
          toast.success(`${t.number} priority updated to ${priority}`);
          return { ...t, priority, updatedAt: new Date().toISOString() };
        })
      );
    },
    [activeCompany.id, activeCompany.name, appendAudit, currentUser.name]
  );

  const updateTicketLanguage = useCallback(
    (ticketId: string, language: SupportedLanguage) => {
      setAllTickets((prev) =>
        prev.map((t) => {
          if (t.id !== ticketId || t.companyId !== activeCompany.id) return t;
          appendAudit(
            activeCompany.id,
            activeCompany.name,
            currentUser.name,
            `corrected detected language to ${language.toUpperCase()} on`,
            t.number,
            "Success",
            t.id
          );
          toast.success(`Language updated to ${language.toUpperCase()}`);
          return {
            ...t,
            detectedLanguage: language,
            customerLanguage: language,
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    [activeCompany.id, activeCompany.name, appendAudit, currentUser.name]
  );

  const addTicketMessage = useCallback(
    (
      ticketId: string,
      content: string,
      senderRole: "agent" | "customer" = "agent"
    ) => {
      const trimmed = content.trim();
      if (!trimmed) return;

      const senderName =
        senderRole === "customer"
          ? DEMO_USERS.customer.name
          : currentUser.role === "customer"
            ? DEMO_USERS.admin.name
            : currentUser.name;

      setAllTickets((prev) =>
        prev.map((t) => {
          if (t.id !== ticketId || t.companyId !== activeCompany.id) return t;
          const newMsg = {
            id: `msg-${Date.now()}`,
            ticketId,
            companyId: activeCompany.id,
            senderId: currentUser.id,
            senderName,
            senderRole,
            originalContent: trimmed,
            originalLanguage:
              senderRole === "customer" ? uiLanguage : t.customerLanguage,
            createdAt: new Date().toISOString(),
          };
          appendAudit(
            activeCompany.id,
            activeCompany.name,
            senderName,
            "sent reply on",
            t.number,
            "Success",
            t.id
          );
          return {
            ...t,
            status:
              senderRole === "agent"
                ? "waiting_for_customer"
                : t.status === "waiting_for_customer" || t.status === "resolved"
                  ? "received"
                  : t.status,
            updatedAt: new Date().toISOString(),
            messages: [...t.messages, newMsg],
          };
        })
      );
      toast.success("Message sent");
    },
    [
      activeCompany.id,
      activeCompany.name,
      appendAudit,
      currentUser.id,
      currentUser.name,
      currentUser.role,
      uiLanguage,
    ]
  );

  const saveTicketAIAnalysis = useCallback(
    (ticketId: string, analysis: AIAnalysis) => {
      setAllTickets((prev) =>
        prev.map((t) =>
          t.id === ticketId && t.companyId === activeCompany.id
            ? { ...t, aiAnalysis: analysis }
            : t
        )
      );
      appendAudit(
        activeCompany.id,
        activeCompany.name,
        "Reply Suggestion Engine",
        "prepared suggested reply on",
        ticketId,
        analysis.requiresHumanReview ? "Pending Review" : "Success",
        ticketId
      );
    },
    [activeCompany.id, activeCompany.name, appendAudit]
  );

  const createTicket = useCallback(
    (input: CreateTicketInput): Ticket => {
      const nextNum = 1043 + allTickets.length;
      const nowIso = new Date().toISOString();
      const customerProfile =
        currentUser.role === "customer" ? currentUser : DEMO_USERS.customer;

      const ticketId = `tkt-${Date.now()}`;
      const newTicket: Ticket = {
        id: ticketId,
        companyId: activeCompany.id,
        number: `RES-${nextNum}`,
        subject: input.subject,
        description: input.description,
        status: "submitted",
        priority: input.priority,
        category: input.category,
        customerId: customerProfile.id,
        customerName: customerProfile.name,
        customerEmail: customerProfile.email,
        customerCompany: "Northwind Logistics",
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
            senderId: customerProfile.id,
            senderName: customerProfile.name,
            senderRole: "customer",
            originalContent: input.description,
            originalLanguage: input.language,
            attachmentName: input.attachmentName,
            createdAt: nowIso,
          },
        ],
      };

      setAllTickets((prev) => [newTicket, ...prev]);
      setAllNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          companyId: activeCompany.id,
          title: `New ticket submitted: ${newTicket.number}`,
          description: newTicket.subject,
          createdAt: nowIso,
          read: false,
          ticketId: newTicket.id,
          type: "ticket",
        },
        ...prev,
      ]);
      appendAudit(
        activeCompany.id,
        activeCompany.name,
        customerProfile.name,
        "submitted ticket",
        newTicket.number,
        "Success",
        newTicket.id
      );
      toast.success(`Ticket ${newTicket.number} submitted`);
      return newTicket;
    },
    [activeCompany.id, activeCompany.name, allTickets.length, appendAudit, currentUser]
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
    toast.success("All notifications marked as read");
  }, [activeCompany.id]);

  const loginUser = useCallback(
    (
      email: string,
      name: string,
      role: UserRole,
      companyName?: string,
      isDemo = true
    ) => {
      if (companyName && role === "admin") {
        const newCompId = `comp-${Date.now()}`;
        const newCompany: Company = {
          id: newCompId,
          name: companyName,
          defaultLanguage: uiLanguage,
          supportedLanguages: ["en", "es", "fr", "de"],
          glossaryTerms: [],
          knowledgeDocs: [],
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
          companyName,
          preferredLanguage: uiLanguage,
          isDemoSession: isDemo,
        });
        toast.success(`Workspace "${companyName}" created`);
        return;
      }

      setCurrentUser({
        id: `usr-${Date.now()}`,
        name: name || (role === "customer" ? "Marcus Vance" : "Elena Rostova"),
        email,
        role,
        companyId: activeCompany.id,
        companyName: activeCompany.name,
        preferredLanguage: uiLanguage,
        isDemoSession: isDemo,
      });
      toast.success(`Signed in to ${activeCompany.name}`);
    },
    [activeCompany.id, activeCompany.name, uiLanguage]
  );

  const updateProfile = useCallback(
    (
      updates: Partial<
        Pick<User, "name" | "email" | "companyName" | "preferredLanguage">
      >
    ) => {
      if (updates.preferredLanguage) {
        setUiLanguage(updates.preferredLanguage);
      }
      setCurrentUser((prev) => ({ ...prev, ...updates }));
      toast.success("Profile settings saved");
    },
    []
  );

  const t = DICTIONARIES[uiLanguage];

  const value = useMemo<ResolveContextValue>(
    () => ({
      companies,
      activeCompany,
      switchCompany,
      updateCompanySettings,
      tickets,
      allCompanyTickets: tickets,
      notifications,
      auditEvents,
      currentUser,
      uiLanguage,
      setUiLanguage,
      t,
      commandOpen,
      setCommandOpen,
      selectedTicketId,
      setSelectedTicketId,
      updateTicketStatus,
      updateTicketPriority,
      updateTicketLanguage,
      addTicketMessage,
      saveTicketAIAnalysis,
      createTicket,
      markNotificationRead,
      markAllNotificationsRead,
      loginUser,
      updateProfile,
    }),
    [
      companies,
      activeCompany,
      switchCompany,
      updateCompanySettings,
      tickets,
      notifications,
      auditEvents,
      currentUser,
      uiLanguage,
      t,
      commandOpen,
      selectedTicketId,
      updateTicketStatus,
      updateTicketPriority,
      updateTicketLanguage,
      addTicketMessage,
      saveTicketAIAnalysis,
      createTicket,
      markNotificationRead,
      markAllNotificationsRead,
      loginUser,
      updateProfile,
    ]
  );

  return (
    <ResolveContext.Provider value={value}>{children}</ResolveContext.Provider>
  );
}

export function useResolveStore() {
  const ctx = useContext(ResolveContext);
  if (!ctx) {
    throw new Error("useResolveStore must be used within ResolveProvider");
  }
  return ctx;
}
