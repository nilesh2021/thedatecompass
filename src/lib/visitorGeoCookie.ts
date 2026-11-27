"use client";

import { useEffect, useState } from "react";
import { VISITOR_GEO_COOKIE } from "@/lib/visitorCountry";

function readCookie(name: string): string | null {
  for (const part of document.cookie.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

/**
 * Visitor ISO country from the middleware cookie, read after hydration so the
 * server HTML stays identical for every visitor and crawler.
 */
export function useVisitorCountry(): string | null {
  const [country, setCountry] = useState<string | null>(null);
  useEffect(() => {
    setCountry(readCookie(VISITOR_GEO_COOKIE));
  }, []);
  return country;
}
