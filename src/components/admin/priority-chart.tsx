"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useResolveStore } from "@/hooks/use-resolve-store";

export function PriorityChart() {
  const { tickets } = useResolveStore();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const data = React.useMemo(
    () => [
      {
        name: "Urgent",
        count: tickets.filter((t) => t.priority === "urgent").length,
        color: "#ef4444",
      },
      {
        name: "High",
        count: tickets.filter((t) => t.priority === "high").length,
        color: "#f59e0b",
      },
      {
        name: "Medium",
        count: tickets.filter((t) => t.priority === "medium").length,
        color: "#6366f1",
      },
      {
        name: "Low",
        count: tickets.filter((t) => t.priority === "low").length,
        color: "#71717a",
      },
    ],
    [tickets]
  );

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle>Priority Distribution</CardTitle>
        <CardDescription>Live breakdown across active queue</CardDescription>
      </CardHeader>
      <CardContent className="h-[260px] pt-2">
        {!mounted ? (
          <div className="h-full w-full animate-pulse rounded-md bg-muted/50" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="currentColor"
                className="text-border opacity-60"
              />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "currentColor" }}
                className="text-muted-foreground"
              />
              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "currentColor" }}
                className="text-muted-foreground"
              />
              <Tooltip
                cursor={{ fill: "rgba(99, 102, 241, 0.06)" }}
                contentStyle={{
                  backgroundColor: "var(--popover)",
                  borderColor: "var(--border)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "var(--popover-foreground)",
                }}
              />
              <Bar dataKey="count" name="Tickets" radius={[6, 6, 0, 0]} maxBarSize={44}>
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
