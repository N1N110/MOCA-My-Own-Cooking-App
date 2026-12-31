"use client";

import { useEffect } from "react";

export function useBodyClass(name: string) {
  useEffect(() => {
    document.body.classList.add(name);
    return () => document.body.classList.remove(name);
  }, [name]);
}
