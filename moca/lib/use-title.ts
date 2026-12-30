"use client";

import { useEffect } from "react";

/** Names the browser tab. The server can't name recipes you added, because they live in your browser. */
export function useTitle(title: string) {
  useEffect(() => {
    const name = () => {
      if (document.title !== `${title} | MOCA`) document.title = `${title} | MOCA`;
    };
    name();
    // Next.js can set the server's title a moment after the page appears, so put ours back when it does.
    const watch = new MutationObserver(name);
    watch.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => watch.disconnect();
  }, [title]);
}
