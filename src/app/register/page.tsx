"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Building2, Eye, EyeOff, LifeBuoy, Users } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageSelector } from "@/components/layout/language-selector";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

type FlowType = "create_company" | "join_team" | "customer";

export default function RegisterPage() {
  const router = useRouter();
  const { loginUser, t } = useOrvexaStore();
  const [showPassword, setShowPassword] = React.useState(false);

  const schema = React.useMemo(
    () =>
      z.object({
        flow: z.enum(["create_company", "join_team", "customer"]),
        name: z.string().min(2, t.auth.validationName),
        email: z.string().email(t.auth.validationEmail),
        companyName: z.string().optional(),
        inviteCode: z.string().optional(),
        password: z.string().min(6, t.auth.validationPassword),
      }),
    [t.auth.validationEmail, t.auth.validationName, t.auth.validationPassword]
  );

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      flow: "create_company",
      name: "",
      email: "",
      companyName: "",
      inviteCode: "",
      password: "",
    },
  });

  const selectedFlow = watch("flow");

  const flows: {
    id: FlowType;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "create_company", title: t.auth.flowCreate, desc: t.auth.flowCreateDesc, icon: Building2 },
    { id: "join_team", title: t.auth.flowJoin, desc: t.auth.flowJoinDesc, icon: Users },
    { id: "customer", title: t.auth.flowCustomer, desc: t.auth.flowCustomerDesc, icon: LifeBuoy },
  ];

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 200));
    if (data.flow === "customer") {
      loginUser(data.email, data.name, "customer", undefined, false);
      router.push("/portal");
    } else if (data.flow === "create_company") {
      loginUser(
        data.email,
        data.name,
        "admin",
        data.companyName?.trim() || "New Company",
        false
      );
      router.push("/admin");
    } else {
      loginUser(data.email, data.name, "agent", undefined, false);
      router.push("/admin");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <header className="flex h-14 items-center justify-between px-4 sm:px-8 border-b border-border bg-background gap-2">
        <Logo href="/" />
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 py-8">
        <Card className="w-full max-w-lg">
          <CardHeader className="space-y-1.5">
            <CardTitle className="text-xl">{t.auth.registerTitle}</CardTitle>
            <CardDescription>{t.auth.registerSubtitle}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                {flows.map((flow) => {
                  const Icon = flow.icon;
                  const active = selectedFlow === flow.id;
                  return (
                    <button
                      key={flow.id}
                      type="button"
                      onClick={() => setValue("flow", flow.id)}
                      className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-primary bg-primary/[0.06]"
                          : "border-border bg-background hover:bg-accent/50"
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          active ? "text-primary" : "text-muted-foreground"
                        }`}
                      />
                      <div>
                        <p className="text-xs font-semibold text-foreground">{flow.title}</p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">{flow.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedFlow === "create_company" && (
                <div className="space-y-1.5">
                  <label htmlFor="companyName" className="text-xs font-medium">
                    {t.auth.companyNameLabel}
                  </label>
                  <Input id="companyName" {...register("companyName")} />
                </div>
              )}

              {selectedFlow === "join_team" && (
                <div className="space-y-1.5">
                  <label htmlFor="inviteCode" className="text-xs font-medium">
                    {t.auth.inviteCodeLabel}
                  </label>
                  <Input id="inviteCode" {...register("inviteCode")} />
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-medium">
                  {t.auth.fullNameLabel}
                </label>
                <Input id="name" {...register("name")} />
                {errors.name && (
                  <p className="text-xs text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-medium">
                  {t.auth.emailLabel}
                </label>
                <Input id="email" type="email" {...register("email")} />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="password" className="text-xs font-medium">
                  {t.auth.passwordLabel}
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="pr-9"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-destructive">{errors.password.message}</p>
                )}
              </div>

              <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                {t.auth.continueBtn}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <p className="mt-5 text-center text-xs text-muted-foreground">
              {t.auth.hasAccount}{" "}
              <Link href="/login" className="text-primary font-medium hover:underline">
                {t.auth.signInBtn}
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
