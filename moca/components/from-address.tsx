"use client";

import { Suspense, useState, useSyncExternalStore, type ReactNode } from "react";

const never = () => () => {};

/**
 * Wrap anything that reads the address. The server can't know it, so on a first load the page arrives as `plain`
 * and settles straight away. Moving here from another page needs no stand-in, and one would flash the plain version.
 */
export function FromAddress({ plain, children }: { plain: ReactNode; children: ReactNode }) {
  const firstLoad = useSyncExternalStore(
    never,
    () => false,
    () => true,
  );
  const [wait] = useState(firstLoad);
  return wait ? <Suspense fallback={plain}>{children}</Suspense> : children;
}
