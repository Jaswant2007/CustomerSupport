"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Send } from "lucide-react";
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
import { useResolveStore } from "@/hooks/use-resolve-store";
import type { TicketCategory, TicketPriority } from "@/lib/types";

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
  description: z
    .string()
    .min(15, "Please describe the issue in at least 15 characters"),
});

type TicketFormValues = z.infer<typeof ticketSchema>;

export default function NewComplaintPage() {
  const router = useRouter();
  const { createTicket } = useResolveStore();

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
      description: "",
    },
  });

  const onSubmit = async (data: TicketFormValues) => {
    await new Promise((r) => setTimeout(r, 250));
    const created = createTicket({
      subject: data.subject,
      description: data.description,
      category: data.category as TicketCategory,
      priority: data.priority as TicketPriority,
    });
    router.push(`/portal/tickets/${created.id}`);
  };

  return (
    <div className="mx-auto max-w-2xl p-4 sm:p-6 space-y-6">
      <Link
        href="/portal"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to My Tickets
      </Link>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Submit a New Complaint</CardTitle>
          <CardDescription>
            Provide as much context as possible so our support team and AI
            Copilot can resolve your issue quickly.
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
                placeholder="e.g., Unable to export billing PDF for November"
                {...register("subject")}
              />
              {errors.subject && (
                <p className="text-xs text-destructive">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <option value="low">Low — General question</option>
                  <option value="medium">Medium — Partial impact</option>
                  <option value="high">High — Workflow blocked</option>
                  <option value="urgent">Urgent — Production down</option>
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
                placeholder="Describe what happened, expected behavior, and any relevant IDs or timestamps..."
                {...register("description")}
              />
              {errors.description && (
                <p className="text-xs text-destructive">
                  {errors.description.message}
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
                {isSubmitting ? "Submitting..." : "Submit Complaint"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
