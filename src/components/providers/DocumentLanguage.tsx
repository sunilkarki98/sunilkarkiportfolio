"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function DocumentLanguage() {
  const pathname = usePathname();
  const language = pathname === "/ne" || pathname.startsWith("/ne/") ? "ne" : "en";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return null;
}
