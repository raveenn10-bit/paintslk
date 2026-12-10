"use client";

import { useEffect, useState } from "react";
import { isChristmasSeason } from "@/lib/season";

/** Renders children only during the Christmas season (checked on the client so the static build never goes stale). */
export function useChristmas() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isChristmasSeason()), []);
  return on;
}

export function Seasonal({ children }: { children: React.ReactNode }) {
  return useChristmas() ? <>{children}</> : null;
}
