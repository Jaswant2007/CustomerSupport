"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Eye, EyeOff, FlaskConical } from "lucide-react";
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
import type { UserRole } from "@/lib/db/schema";

export default function LoginPage() {
  const router = useRouter();
  const { loginUser, t } = useOrvexaStore();
  const [showPassword, setShowPassword] = React.useState(false);

  const schema = React.useMemo(
    () =>
      z.object({
        email: z.string().email(t.auth.validationEmail),
        password: z.string().min(6, t.auth.validationPassword),
      }),
    [t.auth.validationEmail, t.auth.validationPassword]
  );

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 200));
    loginUser(data.email, data.email.split("@")[0], "agent", undefined, false);
    router.push("/admin");
  };

  const enterDemo = (role: UserRole) => {
    if (role === "customer") {
      loginUser("karthik@customer.example", "Karthik Sundaram", "customer", undefined, true);
      router.push("/portal");
    } else {
      loginUser("ananya@orvexa-retail.example", "Ananya Krishnan", "admin", undefined, true);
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

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-4">
          <Card>
            <CardHeader className="space-y-1.5">
              <CardTitle className="text-xl">{t.auth.signInTitle}</CardTitle>
              <CardDescription>{t.auth.signInSubtitle}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-medium">
                    {t.auth.emailLabel}
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t.auth.emailPlaceholder}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">{errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="password" className="text-xs font-medium">
                      {t.auth.passwordLabel}
                    </label>
                    <Link
                      href="/forgot-password"
                      className="text-xs text-primary hover:underline"
                    >
                      {t.auth.forgotPassword}
                    </Link>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder={t.auth.passwordPlaceholder}
                      className="pr-9"
                      {...register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-xs text-destructive">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                  {t.auth.signInBtn}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <p className="mt-5 text-center text-xs text-muted-foreground">
                {t.auth.noAccount}{" "}
                <Link href="/register" className="text-primary font-medium hover:underline">
                  {t.auth.createAccountLink}
                </Link>
              </p>
            </CardContent>
          </Card>

          <Card className="border-amber-500/30 bg-amber-500/[0.04]">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <FlaskConical className="h-4 w-4 text-amber-500" />
                <span>{t.auth.demoBoxTitle}</span>
              </div>
              <p className="text-xs text-muted-foreground">{t.auth.demoBoxDesc}</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => enterDemo("admin")}
                >
                  {t.auth.demoAdminBtn}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => enterDemo("customer")}
                >
                  {t.auth.demoCustomerBtn}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
