"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  BarChart3,
  BookOpen,
  Inbox,
  LayoutDashboard,
  LifeBuoy,
  LogIn,
  PlusCircle,
  Search,
  Settings,
  Ticket as TicketIcon,
} from "lucide-react";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export function CommandPalette() {
  const router = useRouter();
  const { commandOpen, setCommandOpen, tickets, setSelectedTicketId, t } =
    useOrvexaStore();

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
              placeholder={t.common.searchShortcut}
              className="flex h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-[340px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-xs text-muted-foreground">
              {t.common.noData}
            </Command.Empty>

            <Command.Group className="px-2 py-1 text-[11px] font-medium text-muted-foreground">
              <Command.Item
                onSelect={() => runAction(() => router.push("/admin"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
                <span>{t.nav.dashboard}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/admin/inbox"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <Inbox className="h-4 w-4 text-muted-foreground" />
                <span>{t.nav.inbox}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/admin/knowledge"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <span>{t.nav.knowledge}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/admin/analytics"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
                <span>{t.nav.languageAnalytics}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/admin/settings"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <Settings className="h-4 w-4 text-muted-foreground" />
                <span>{t.nav.settings}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/portal"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <LifeBuoy className="h-4 w-4 text-muted-foreground" />
                <span>{t.nav.customerPortal}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/portal/new"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <PlusCircle className="h-4 w-4 text-muted-foreground" />
                <span>{t.nav.newTicket}</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAction(() => router.push("/login"))}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
              >
                <LogIn className="h-4 w-4 text-muted-foreground" />
                <span>{t.nav.authAccess}</span>
              </Command.Item>
            </Command.Group>

            <Command.Group className="mt-1 px-2 py-1 text-[11px] font-medium text-muted-foreground">
              {tickets.slice(0, 5).map((tk) => (
                <Command.Item
                  key={tk.id}
                  value={`${tk.number} ${tk.subject} ${tk.customerName}`}
                  onSelect={() =>
                    runAction(() => {
                      setSelectedTicketId(tk.id);
                      router.push("/admin/inbox");
                    })
                  }
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm text-foreground aria-selected:bg-accent"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <TicketIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="font-mono text-xs text-muted-foreground">
                      {tk.number}
                    </span>
                    <span className="truncate">{tk.subject}</span>
                  </div>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
