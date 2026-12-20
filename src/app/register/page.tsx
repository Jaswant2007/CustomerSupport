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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useResolveStore } from "@/hooks/use-resolve-store";
import type { AuthFlowType } from "@/lib/types";

const registerSchema = z.object({
  flow: z.enum(["create_company", "join_team", "customer"]),
  name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  companyName: z.string().optional(),
  inviteCode: z.string().optional(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

const FLOWS: {
  id: AuthFlowType;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "create_company",
    title: "Create a company workspace",
    description: "Set up a new isolated workspace for your support team.",
    icon: Building2,
  },
  {
    id: "join_team",
    title: "Join an existing team",
    description: "Join your company's support workspace with an invite code.",
    icon: Users,
  },
  {
    id: "customer",
    title: "Continue as a customer",
    description: "Submit a support ticket and track updates in the portal.",
    icon: LifeBuoy,
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const { loginUser } = useResolveStore();
  const [showPassword, setShowPassword] = React.useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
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

  const onSubmit = async (data: RegisterFormValues) => {
    await new Promise((r) => setTimeout(r, 250));
    if (data.flow === "customer") {
      loginUser(data.email, data.name, "customer", undefined, false);
      router.push("/portal");
    } else if (data.flow === "create_company") {
      loginUser(
        data.email,
        data.name,
        "admin",
        data.companyName?.trim() || "New Company Workspace",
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
      <header className="flex h-14 items-center justify-between px-4 sm:px-8 border-b border-border bg-background">
        <Logo href="/" />
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-center justify-center p-4 py-8">
        <Card className="w-full max-w-lg">
          <CardHeader className="space-y-1.5">
            <CardTitle className="text-xl">Get started with ResolveAI</CardTitle>
            <CardDescription>
              Choose how you want to use the workspace.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Three Explicit Registration Flows */}
              <div className="space-y-2">
                {FLOWS.map((flow) => {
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
                        <p className="text-xs font-semibold text-foreground">
                          {flow.title}
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">
                          {flow.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedFlow === "create_company" && (
                <div className="space-y-1.5">
                  <label htmlFor="companyName" className="text-xs font-medium">
                    Company Name
                  </label>
                  <Input
                    id="companyName"
                    placeholder="e.g., Horizon Logistics"
                    {...register("companyName")}
                  />
                </div>
              )}

              {selectedFlow === "join_team" && (
                <div className="space-y-1.5">
                  <label htmlFor="inviteCode" className="text-xs font-medium">
                    Team Invite Code
                  </label>
                  <Input
                    id="inviteCode"
                    placeholder="e.g., ACME-2026-INVITE"
                    {...register("inviteCode")}
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="name" className="text-xs font-medium">
                  Full Name
                </label>
                <Input
                  id="name"
                  placeholder="Your full name"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-medium">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="password" className="text-xs font-medium">
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    className="pr-9"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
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
                {isSubmitting ? "Preparing workspace..." : "Continue"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <p className="mt-5 text-center text-xs text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
