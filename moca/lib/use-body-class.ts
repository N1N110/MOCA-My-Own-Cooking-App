"use client";

import { useEffect } from "react";

/** Marks <body> while a page is open, so moca.css can leave room for that page's fixed bar. */
export function useBodyClass(name: string) {
  useEffect(() => {
    document.body.classList.add(name);
    return () => document.body.classList.remove(name);
  }, [name]);
}
