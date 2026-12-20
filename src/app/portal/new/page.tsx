"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Paperclip, Send } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { LANGUAGE_LABELS } from "@/lib/i18n";
import { useResolveStore } from "@/hooks/use-resolve-store";
import type {
  SupportedLanguage,
  TicketCategory,
  TicketPriority,
} from "@/lib/types";

const ticketSchema = z.object({
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(140, "Subject is too long"),
  category: z.enum([
    "Billing",
    "Technical",
    "Account",
    "Feature Request",
    "Security",
    "API & Webhooks",
  ]),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  language: z.enum(["en", "es", "fr", "de"]),
  description: z
    .string()
    .min(15, "Please describe the issue in at least 15 characters"),
});

type TicketFormValues = z.infer<typeof ticketSchema>;

export default function NewComplaintPage() {
  const router = useRouter();
  const { createTicket, activeCompany, uiLanguage, t } = useResolveStore();
  const [attachmentName, setAttachmentName] = React.useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      subject: "",
      category: "Technical",
      priority: "medium",
      language: uiLanguage,
      description: "",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setAttachmentName("");
      return;
    }
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    setAttachmentName(`${file.name} (${sizeKb} KB)`);
  };

  const onSubmit = async (data: TicketFormValues) => {
    await new Promise((r) => setTimeout(r, 250));
    const created = createTicket({
      subject: data.subject,
      description: data.description,
      category: data.category as TicketCategory,
      priority: data.priority as TicketPriority,
      language: data.language as SupportedLanguage,
      attachmentName: attachmentName || undefined,
    });
    router.push(`/portal/tickets/${created.id}?submitted=1`);
  };

  return (
    <div className="mx-auto max-w-2xl p-4 sm:p-6 space-y-6">
      <Link
        href="/portal"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to {t.nav.myTickets}
      </Link>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {t.portal.newTicketBtn} — {activeCompany.name}
          </CardTitle>
          <CardDescription>
            Choose your preferred reply language and describe your request. You
            will receive a ticket reference immediately after submission.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="subject" className="text-xs font-medium">
                Subject
              </label>
              <Input
                id="subject"
                placeholder="e.g., Unable to export billing PDF"
                {...register("subject")}
              />
              {errors.subject && (
                <p className="text-xs text-destructive">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="category" className="text-xs font-medium">
                  Category
                </label>
                <Select id="category" {...register("category")}>
                  <option value="Technical">Technical</option>
                  <option value="Billing">Billing</option>
                  <option value="Account">Account</option>
                  <option value="API & Webhooks">API & Webhooks</option>
                  <option value="Security">Security</option>
                  <option value="Feature Request">Feature Request</option>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="priority" className="text-xs font-medium">
                  Urgency
                </label>
                <Select id="priority" {...register("priority")}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="language" className="text-xs font-medium">
                  Preferred Language
                </label>
                <Select id="language" {...register("language")}>
                  {activeCompany.supportedLanguages.map((lang) => (
                    <option key={lang} value={lang}>
                      {LANGUAGE_LABELS[lang]}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="description" className="text-xs font-medium">
                Description
              </label>
              <Textarea
                id="description"
                rows={5}
                placeholder="Describe what happened, expected behavior, and any relevant transaction or error references..."
                {...register("description")}
              />
              {errors.description && (
                <p className="text-xs text-destructive">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="attachment" className="text-xs font-medium">
                Attachment (optional, private signed storage)
              </label>
              <div className="flex items-center gap-3">
                <Input
                  id="attachment"
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.txt,.log"
                  onChange={handleFileChange}
                  className="text-xs file:mr-3 file:text-xs"
                />
              </div>
              {attachmentName && (
                <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <Paperclip className="h-3 w-3" />
                  Selected: {attachmentName}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Link href="/portal">
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" disabled={isSubmitting} className="gap-1.5">
                <Send className="h-3.5 w-3.5" />
                {isSubmitting ? "Submitting..." : t.portal.newTicketBtn}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
