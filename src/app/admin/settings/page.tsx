"use client";

import * as React from "react";
import { Database, KeyRound, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useResolveStore } from "@/hooks/use-resolve-store";

export default function AdminSettingsPage() {
  const { currentUser, updateProfile } = useResolveStore();
  const [name, setName] = React.useState(currentUser.name);
  const [email, setEmail] = React.useState(currentUser.email);
  const [copilotTone, setCopilotTone] = React.useState("empathetic");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email });
  };

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Workspace Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Configure your profile, AI Resolution Copilot defaults, and backend
          readiness.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Agent Profile</CardTitle>
          <CardDescription>
            Displayed to customers when replying in Smart Inbox.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4 max-w-md">
            <div className="space-y-1.5">
              <label htmlFor="agent-name" className="text-xs font-medium">
                Full Name
              </label>
              <Input
                id="agent-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="agent-email" className="text-xs font-medium">
                Work Email
              </label>
              <Input
                id="agent-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button type="submit" size="sm">
              Save Changes
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Resolution Copilot
              </CardTitle>
              <Badge variant="secondary">Simulated (Week 1)</Badge>
            </div>
            <CardDescription>
              Prepared for server-side OpenAI API integration in Week 2.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="tone" className="text-xs font-medium">
                Default Response Tone
              </label>
              <Select
                id="tone"
                value={copilotTone}
                onChange={(e) => {
                  setCopilotTone(e.target.value);
                  toast.success(`Default Copilot tone set to ${e.target.value}`);
                }}
              >
                <option value="empathetic">Empathetic & Clear</option>
                <option value="concise">Concise & Direct</option>
                <option value="technical">Technical & Detailed</option>
              </Select>
            </div>
            <div className="rounded-md border border-border bg-muted/40 p-3 text-xs text-muted-foreground flex items-center gap-2">
              <KeyRound className="h-4 w-4 shrink-0" />
              <span>
                Environment key{" "}
                <code className="font-mono text-foreground">OPENAI_API_KEY</code>{" "}
                not connected in Week 1 prototype.
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Database className="h-4 w-4 text-emerald-500" />
                Supabase Integration
              </CardTitle>
              <Badge variant="outline">Mock Store Active</Badge>
            </div>
            <CardDescription>
              Schema contracts ready in <code className="font-mono">src/lib/supabase-config.ts</code>.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-muted-foreground">
            <div className="flex justify-between rounded-md border border-border px-3 py-2">
              <span>PostgreSQL Tables</span>
              <span className="font-mono text-foreground">tickets, messages</span>
            </div>
            <div className="flex justify-between rounded-md border border-border px-3 py-2">
              <span>Supabase Auth</span>
              <span className="font-mono text-foreground">Demo Mode</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
