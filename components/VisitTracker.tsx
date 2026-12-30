"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function VisitTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    // If Supabase falls back to the Site URL on password recovery, forward the hash to /admin/update-password
    if (
      typeof window !== "undefined" &&
      window.location.hash.includes("type=recovery") &&
      window.location.pathname !== "/admin/update-password"
    ) {
      window.location.replace(`/admin/update-password${window.location.hash}`);
      return;
    }

    if (!pathname || pathname.startsWith("/admin")) return;
    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    const payload = JSON.stringify({
      path: pathname,
      referrer: document.referrer || "",
      screenWidth: window.innerWidth,
    });

    try {
      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Never impact user experience
    }
  }, [pathname]);

  return null;
}
