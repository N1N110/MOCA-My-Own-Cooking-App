"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

/** The old page steps back and the new one rises into place. The header and the bottom bar stay where they are. */
export function PageTransition({ children }: { children: ReactNode }) {
  const path = usePathname();
  // Sign in and sign up are one page whose sides slide, so moving between them is not a page change.
  return (
    <ViewTransition key={path.startsWith("/auth/") ? "/auth" : path} enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
