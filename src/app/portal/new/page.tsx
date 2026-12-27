"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { LOCALE_META, type SupportedLocale } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import type { TicketCategory, TicketPriority } from "@/lib/db/schema";

export default function NewCustomerTicketPage() {
  const router = useRouter();
  const { createTicket, activeCompany, locale, t } = useOrvexaStore();

  const schema = React.useMemo(
    () =>
      z.object({
        subject: z.string().min(5, t.portal.validationSubject),
        category: z.enum([
          "Order & Delivery",
          "Billing",
          "Technical",
          "Account",
          "API & Webhooks",
          "Security",
        ]),
        priority: z.enum(["low", "medium", "high", "urgent"]),
        language: z.enum(["en", "ta", "hi", "ur", "de", "fr"]),
        description: z.string().min(10, t.portal.validationDesc),
      }),
    [t.portal.validationDesc, t.portal.validationSubject]
  );

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      subject: "",
      category: "Order & Delivery",
      priority: "medium",
      language: locale,
      description: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    const created = await createTicket({
      subject: data.subject,
      description: data.description,
      category: data.category as TicketCategory,
      priority: data.priority as TicketPriority,
      language: data.language as SupportedLocale,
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
        {t.common.back}
      </Link>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {t.portal.newTicketBtn} — {activeCompany.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium">{t.portal.subjectLabel}</label>
              <Input {...register("subject")} />
              {errors.subject && (
                <p className="text-xs text-destructive">{errors.subject.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium">{t.portal.categoryLabel}</label>
                <Select {...register("category")}>
                  <option value="Order & Delivery">{t.categories["Order & Delivery"]}</option>
                  <option value="Billing">{t.categories.Billing}</option>
                  <option value="Technical">{t.categories.Technical}</option>
                  <option value="Account">{t.categories.Account}</option>
                  <option value="Security">{t.categories.Security}</option>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">{t.portal.priorityLabel}</label>
                <Select {...register("priority")}>
                  <option value="low">{t.priorities.low}</option>
                  <option value="medium">{t.priorities.medium}</option>
                  <option value="high">{t.priorities.high}</option>
                  <option value="urgent">{t.priorities.urgent}</option>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">{t.portal.preferredLangLabel}</label>
                <Select {...register("language")}>
                  {activeCompany.supportedLanguages.map((code) => (
                    <option key={code} value={code}>
                      {LOCALE_META[code].nativeName}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium">{t.portal.descriptionLabel}</label>
              <Textarea rows={5} {...register("description")} />
              {errors.description && (
                <p className="text-xs text-destructive">{errors.description.message}</p>
              )}
            </div>

            <div className="flex justify-end gap-2">
              <Link href="/portal">
                <Button type="button" variant="outline">
                  {t.common.cancel}
                </Button>
              </Link>
              <Button type="submit" disabled={isSubmitting} className="gap-1.5">
                <Send className="h-3.5 w-3.5" />
                {t.common.submit}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
