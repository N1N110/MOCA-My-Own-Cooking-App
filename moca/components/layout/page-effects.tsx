"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useBrowserLayoutEffect } from "@/lib/flow";
import { usePointerLight } from "@/lib/pointer";

export function PageEffects() {
  const path = usePathname();
  usePointerLight();
  // The browser's own Back and Forward skip page transitions, so they get a short fade instead.
  const back = useRef(false);
  useEffect(() => {
    const gone = () => (back.current = true);
    addEventListener("popstate", gone);
    return () => removeEventListener("popstate", gone);
  }, []);
  useBrowserLayoutEffect(() => {
    if (back.current) document.getElementById("app")?.animate({ opacity: [0, 1] }, 260);
    back.current = false;
  }, [path]);
  useBrowserLayoutEffect(() => window.mocaPage?.(path), [path]);

  useEffect(() => {
    const under = () => {
      document.documentElement.classList.toggle("under", scrollY > 6);
      document.documentElement.classList.toggle("past", scrollY > innerHeight * 0.45);
    };
    under();
    addEventListener("scroll", under, { passive: true });
    return () => removeEventListener("scroll", under);
  }, []);
  return null;
}
