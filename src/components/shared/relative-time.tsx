"use client";

import * as React from "react";
import { formatRelativeTime } from "@/lib/utils";

export function RelativeTime({ date }: { date: string }) {
  const [label, setLabel] = React.useState(() =>
    new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  );

  React.useEffect(() => {
    setLabel(formatRelativeTime(date));
  }, [date]);

  return <span>{label}</span>;
}
