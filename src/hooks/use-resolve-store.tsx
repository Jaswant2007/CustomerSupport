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
  INITIAL_ACTIVITIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_TICKETS,
} from "@/lib/mock-data";
import type {
  AIAnalysis,
  ActivityItem,
  NotificationItem,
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
}

interface ResolveContextValue {
  tickets: Ticket[];
  notifications: NotificationItem[];
  activities: ActivityItem[];
  currentUser: User;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedTicketId: string | null;
  setSelectedTicketId: (id: string | null) => void;
  updateTicketStatus: (ticketId: string, status: TicketStatus) => void;
  updateTicketPriority: (ticketId: string, priority: TicketPriority) => void;
  addTicketMessage: (
    ticketId: string,
    content: string,
    senderRole?: "agent" | "customer"
  ) => void;
  saveTicketAIAnalysis: (ticketId: string, analysis: AIAnalysis) => void;
  createTicket: (input: CreateTicketInput) => Ticket;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  loginDemo: (email: string, name: string, role: UserRole) => void;
  updateProfile: (updates: Partial<Pick<User, "name" | "email" | "company">>) => void;
}

const ResolveContext = createContext<ResolveContextValue | undefined>(undefined);

export function ResolveProvider({ children }: { children: React.ReactNode }) {
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);
  const [currentUser, setCurrentUser] = useState<User>(DEMO_USERS.admin);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    INITIAL_TICKETS[0]?.id ?? null
  );

  // Global Ctrl/Cmd + K shortcut for Command Palette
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

  const appendActivity = useCallback(
    (actor: string, action: string, target: string, ticketId?: string) => {
      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          actor,
          action,
          target,
          ticketId,
          createdAt: new Date().toISOString(),
        },
        ...prev.slice(0, 14),
      ]);
    },
    []
  );

  const updateTicketStatus = useCallback(
    (ticketId: string, status: TicketStatus) => {
      setTickets((prev) =>
        prev.map((t) => {
          if (t.id !== ticketId) return t;
          appendActivity(
            currentUser.name,
            `changed status to ${status} on`,
            t.number,
            t.id
          );
          toast.success(`${t.number} marked as ${status}`);
          return {
            ...t,
            status,
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    [appendActivity, currentUser.name]
  );

  const updateTicketPriority = useCallback(
    (ticketId: string, priority: TicketPriority) => {
      setTickets((prev) =>
        prev.map((t) => {
          if (t.id !== ticketId) return t;
          appendActivity(
            currentUser.name,
            `set priority to ${priority} on`,
            t.number,
            t.id
          );
          toast.success(`${t.number} priority updated to ${priority}`);
          return {
            ...t,
            priority,
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    [appendActivity, currentUser.name]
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

      setTickets((prev) =>
        prev.map((t) => {
          if (t.id !== ticketId) return t;
          const newMsg = {
            id: `msg-${Date.now()}`,
            ticketId,
            senderId: currentUser.id,
            senderName,
            senderRole,
            content: trimmed,
            createdAt: new Date().toISOString(),
          };
          appendActivity(senderName, "replied to", t.number, t.id);
          return {
            ...t,
            status:
              senderRole === "agent" && t.status === "open"
                ? "pending"
                : senderRole === "customer" && t.status === "resolved"
                  ? "open"
                  : t.status,
            updatedAt: new Date().toISOString(),
            messages: [...t.messages, newMsg],
          };
        })
      );
      toast.success("Reply sent");
    },
    [appendActivity, currentUser.id, currentUser.name, currentUser.role]
  );

  const saveTicketAIAnalysis = useCallback(
    (ticketId: string, analysis: AIAnalysis) => {
      setTickets((prev) =>
        prev.map((t) =>
          t.id === ticketId ? { ...t, aiAnalysis: analysis } : t
        )
      );
    },
    []
  );

  const createTicket = useCallback(
    (input: CreateTicketInput): Ticket => {
      const nextNum = 1043 + tickets.length;
      const nowIso = new Date().toISOString();
      const customerProfile =
        currentUser.role === "customer" ? currentUser : DEMO_USERS.customer;

      const newTicket: Ticket = {
        id: `tkt-${Date.now()}`,
        number: `RES-${nextNum}`,
        subject: input.subject,
        description: input.description,
        status: "open",
        priority: input.priority,
        category: input.category,
        customerId: customerProfile.id,
        customerName: customerProfile.name,
        customerEmail: customerProfile.email,
        customerCompany: customerProfile.company ?? "Acme Cloud",
        customerPlan: customerProfile.plan ?? "Enterprise",
        assigneeName: "Elena Rostova",
        createdAt: nowIso,
        updatedAt: nowIso,
        messages: [
          {
            id: `msg-${Date.now()}`,
            ticketId: `tkt-${Date.now()}`,
            senderId: customerProfile.id,
            senderName: customerProfile.name,
            senderRole: "customer",
            content: input.description,
            createdAt: nowIso,
          },
        ],
      };

      setTickets((prev) => [newTicket, ...prev]);
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          title: `New ticket submitted: ${newTicket.number}`,
          description: newTicket.subject,
          createdAt: nowIso,
          read: false,
          ticketId: newTicket.id,
          type: "ticket",
        },
        ...prev,
      ]);
      appendActivity(
        customerProfile.name,
        "created ticket",
        newTicket.number,
        newTicket.id
      );
      toast.success(`Ticket ${newTicket.number} submitted`);
      return newTicket;
    },
    [appendActivity, currentUser, tickets.length]
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  }, []);

  const loginDemo = useCallback((email: string, name: string, role: UserRole) => {
    setCurrentUser({
      id: `usr-${Date.now()}`,
      name: name || (role === "customer" ? "Marcus Vance" : "Elena Rostova"),
      email,
      role,
      company: role === "customer" ? "Acme Cloud" : "ResolveAI HQ",
      plan: role === "customer" ? "Enterprise" : undefined,
    });
    toast.success(`Signed in as ${role === "customer" ? "Customer" : "Admin / Agent"}`);
  }, []);

  const updateProfile = useCallback(
    (updates: Partial<Pick<User, "name" | "email" | "company">>) => {
      setCurrentUser((prev) => ({ ...prev, ...updates }));
      toast.success("Profile settings saved");
    },
    []
  );

  const value = useMemo<ResolveContextValue>(
    () => ({
      tickets,
      notifications,
      activities,
      currentUser,
      commandOpen,
      setCommandOpen,
      selectedTicketId,
      setSelectedTicketId,
      updateTicketStatus,
      updateTicketPriority,
      addTicketMessage,
      saveTicketAIAnalysis,
      createTicket,
      markNotificationRead,
      markAllNotificationsRead,
      loginDemo,
      updateProfile,
    }),
    [
      tickets,
      notifications,
      activities,
      currentUser,
      commandOpen,
      selectedTicketId,
      updateTicketStatus,
      updateTicketPriority,
      addTicketMessage,
      saveTicketAIAnalysis,
      createTicket,
      markNotificationRead,
      markAllNotificationsRead,
      loginDemo,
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
