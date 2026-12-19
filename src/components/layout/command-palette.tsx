"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import {
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  LogIn,
  Moon,
  PlusCircle,
  Search,
  Settings,
  Sparkles,
  Sun,
  Ticket as TicketIcon,
  Users,
} from "lucide-react";
import { useResolveStore } from "@/hooks/use-resolve-store";

export function CommandPalette() {
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const {
    commandOpen,
    setCommandOpen,
    tickets,
    setSelectedTicketId,
  } = useResolveStore();

  const runAction = (fn: () => void) => {
    setCommandOpen(false);
    fn();
  };

  if (!commandOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-[14vh] px-4 backdrop-blur-[2px]"
      onClick={() => setCommandOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="flex flex-col">
          <div className="flex items-center border-b border-border px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
            <Command.Input
              autoFocus
              placeholder="Search tickets, pages, or commands..."
              className="flex h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-[340px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-xs text-muted-foreground">
              No matching commands or tickets found.
            </Command.Empty>

            <Command.Group
              heading="Navigation"
              className="px-2 py-1.5 text-[11px] font-medium text-muted-foreground"
            >
              <Command.Item
                onSelect={() => runAction(() => router.push("/admin"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
                <span>Admin Dashboard</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/admin/inbox"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <Inbox className="h-4 w-4 text-muted-foreground" />
                <span>Smart Ticket Inbox & AI Copilot</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/admin/customers"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>Customers Directory</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/portal"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <LifeBuoy className="h-4 w-4 text-muted-foreground" />
                <span>Customer Portal</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/portal/new"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <PlusCircle className="h-4 w-4 text-muted-foreground" />
                <span>Submit New Complaint</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/admin/settings"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <Settings className="h-4 w-4 text-muted-foreground" />
                <span>Workspace & AI Settings</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/login"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <LogIn className="h-4 w-4 text-muted-foreground" />
                <span>Switch Demo Account / Login</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="Jump to Ticket"
              className="mt-1 px-2 py-1.5 text-[11px] font-medium text-muted-foreground"
            >
              {tickets.slice(0, 6).map((ticket) => (
                <Command.Item
                  key={ticket.id}
                  value={`${ticket.number} ${ticket.subject} ${ticket.customerCompany}`}
                  onSelect={() =>
                    runAction(() => {
                      setSelectedTicketId(ticket.id);
                      router.push("/admin/inbox");
                    })
                  }
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <TicketIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="font-mono text-xs text-muted-foreground">
                      {ticket.number}
                    </span>
                    <span className="truncate">{ticket.subject}</span>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted-foreground">
                    {ticket.customerCompany}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Preferences"
              className="mt-1 px-2 py-1.5 text-[11px] font-medium text-muted-foreground"
            >
              <Command.Item
                onSelect={() =>
                  runAction(() =>
                    setTheme(resolvedTheme === "dark" ? "light" : "dark")
                  )
                }
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Moon className="h-4 w-4 text-muted-foreground" />
                )}
                <span>
                  Toggle {resolvedTheme === "dark" ? "Light" : "Dark"} Mode
                </span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <Sparkles className="h-4 w-4 text-primary" />
                <span>View Marketing Landing Page</span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
