"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const path = usePathname();
  return (
    <ViewTransition key={path.startsWith("/auth/") ? "/auth" : path} enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
