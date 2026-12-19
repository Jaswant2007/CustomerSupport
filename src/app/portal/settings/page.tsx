"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useResolveStore } from "@/hooks/use-resolve-store";

export default function CustomerProfileSettingsPage() {
  const { currentUser, updateProfile } = useResolveStore();
  const [name, setName] = React.useState(
    currentUser.role === "customer" ? currentUser.name : "Marcus Vance"
  );
  const [email, setEmail] = React.useState(
    currentUser.role === "customer"
      ? currentUser.email
      : "marcus@acmecloud.io"
  );
  const [company, setCompany] = React.useState(
    currentUser.company ?? "Acme Cloud"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, company });
  };

  return (
    <div className="mx-auto max-w-2xl p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Profile Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your contact details and organization info for support tickets.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Details</CardTitle>
          <CardDescription>
            Updates apply immediately to your current session.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="cust-name" className="text-xs font-medium">
                Full Name
              </label>
              <Input
                id="cust-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cust-email" className="text-xs font-medium">
                Email Address
              </label>
              <Input
                id="cust-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cust-company" className="text-xs font-medium">
                Company
              </label>
              <Input
                id="cust-company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <Button type="submit" size="sm">
              Save Profile
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
