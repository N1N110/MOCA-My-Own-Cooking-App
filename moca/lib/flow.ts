"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { calm } from "./motion";

/** Runs before the screen is drawn. The server has no screen, so there it does nothing. */
export const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const GLIDE = "cubic-bezier(.2,.8,.2,1)";

/**
 * Smooth changes inside a list or a row. When `change` is different, what stays glides to its new place and
 * what is new rises into frame, one after the other. Pressing something else halfway through just redirects it.
 */
export function useFlow<T extends HTMLElement>(change: string) {
  const box = useRef<T>(null);
  const was = useRef<{ change: string; at: Map<Element, [number, number]> } | null>(null);

  useBrowserLayoutEffect(() => {
    const el = box.current;
    const before = was.current;
    if (!el) {
      was.current = null;
      return;
    }
    const items = [...el.children].filter((x): x is HTMLElement => x instanceof HTMLElement);
    // offsetLeft and offsetTop ignore animations, so a list caught mid-move is still measured where it belongs.
    const at = new Map<Element, [number, number]>(items.map((x) => [x, [x.offsetLeft, x.offsetTop]]));
    was.current = { change, at };
    if (!before || before.change === change) return;

    const still = calm();
    let turn = 0;
    for (const x of items) {
      const seen = x.getBoundingClientRect();
      if (seen.bottom < -100 || seen.top > innerHeight + 100) continue;
      x.getAnimations().forEach((a) => a.id === "flow" && a.cancel());
      const old = before.at.get(x);
      const [dx, dy] = old ? [old[0] - x.offsetLeft, old[1] - x.offsetTop] : [0, 0];
      if (old && !dx && !dy) continue;
      if (old && !still && Math.hypot(dx, dy) < 1200) {
        x.animate({ translate: [`${dx}px ${dy}px`, "0 0"] }, { id: "flow", duration: 420, easing: GLIDE });
        continue;
      }
      x.animate(
        still ? { opacity: [0, 1] } : { opacity: [0, 1], translate: ["0 34px", "0 0"], scale: [0.94, 1] },
        { id: "flow", duration: 440, easing: GLIDE, delay: Math.min(turn++, 11) * 32, fill: "backwards" },
      );
    }
  });
  return box;
}
