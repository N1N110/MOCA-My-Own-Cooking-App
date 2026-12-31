"use client";

import { Suspense, useState, useSyncExternalStore, type ReactNode } from "react";

const never = () => () => {};

// The server can't read the address, so a first load shows `plain` for a moment.
// Moving between pages must skip it, or every visit flashes the unfiltered version.
export function FromAddress({ plain, children }: { plain: ReactNode; children: ReactNode }) {
  const firstLoad = useSyncExternalStore(
    never,
    () => false,
    () => true,
  );
  const [wait] = useState(firstLoad);
  return wait ? <Suspense fallback={plain}>{children}</Suspense> : children;
}
