"use client";

import * as React from "react";
import Link from "next/link";
import { MessageSquare, Send, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  text: string;
  sourceTitle?: string | null;
  offerHuman?: boolean;
  requiresLogin?: boolean;
}

export function SupportChat() {
  const { locale, activeCompany, articles, currentUser, t } = useOrvexaStore();
  const [turns, setTurns] = React.useState<ChatTurn[]>([]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setTurns((prev) => [...prev, userTurn]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          locale,
          companyId: activeCompany.id,
          isAuthenticated: !currentUser.isDemoSession || currentUser.role === "customer",
          articles,
        }),
      });
      const data = await res.json();
      setTurns((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply ?? data.error ?? t.common.noData,
          sourceTitle: data.sourceArticleTitle,
          offerHuman: Boolean(data.offerHuman),
          requiresLogin: Boolean(data.requiresLogin),
        },
      ]);
    } catch {
      setTurns((prev) => [
        ...prev,
        { id: `e-${Date.now()}`, role: "assistant", text: t.common.noData },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <MessageSquare className="h-4 w-4 text-primary" />
          {t.portal.chatTitle}
        </CardTitle>
        <CardDescription>{t.portal.chatSubtitle}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {turns.length > 0 && (
          <div className="max-h-64 overflow-y-auto space-y-2.5 rounded-md border border-border bg-muted/20 p-3">
            {turns.map((turn) => (
              <div
                key={turn.id}
                className={`rounded-md p-2.5 text-xs space-y-1.5 ${
                  turn.role === "user"
                    ? "bg-primary/10 text-foreground ml-6"
                    : "bg-card border border-border text-foreground mr-6"
                }`}
              >
                <p className="leading-relaxed">{turn.text}</p>
                {turn.sourceTitle && (
                  <Badge variant="success" className="text-[10px]">
                    {t.common.verifiedPolicy}: {turn.sourceTitle}
                  </Badge>
                )}
                {turn.offerHuman && (
                  <div className="pt-1">
                    <Link href="/portal/new">
                      <Button variant="outline" size="sm" className="min-h-[44px] sm:min-h-[32px] gap-1.5 text-xs">
                        <UserCheck className="h-3.5 w-3.5" />
                        {t.portal.chatOfferHuman}
                      </Button>
                    </Link>
                  </div>
                )}
                {turn.requiresLogin && (
                  <div className="pt-1">
                    <Link href="/login">
                      <Button variant="outline" size="sm" className="min-h-[44px] sm:min-h-[32px] text-xs">
                        {t.nav.signIn}
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSend} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.portal.chatPlaceholder}
            className="min-h-[44px] text-xs"
          />
          <Button type="submit" disabled={loading || !input.trim()} className="min-h-[44px] gap-1.5 shrink-0">
            <Send className="h-3.5 w-3.5" />
            {t.portal.chatSend}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
