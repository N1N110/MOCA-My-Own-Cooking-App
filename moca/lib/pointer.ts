"use client";

import { useEffect } from "react";
import { calm } from "./motion";

const FOLLOWS = ".btn,.gc,.lead,.mini,.cats a,.cuis a,.three a,.cxr,.info,.rt,.dish,.greet .wrap";

export function usePointerLight() {
  useEffect(() => {
    let on: HTMLElement | null = null;
    let box: DOMRect | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      if (!on) return;
      box ??= on.getBoundingClientRect();
      const u = Math.min(1, Math.max(0, (x - box.left) / box.width));
      const v = Math.min(1, Math.max(0, (y - box.top) / box.height));
      const s = on.style;
      s.setProperty("--mx", `${Math.round(u * box.width)}px`);
      s.setProperty("--my", `${Math.round(v * box.height)}px`);
      s.setProperty("--v", v.toFixed(3));
      if (calm()) return;
      s.setProperty("--tx", (u * 2 - 1).toFixed(3));
      s.setProperty("--ty", (v * 2 - 1).toFixed(3));
    };
    // Hovers are on for a mouse or a pen and off for a finger, whatever the browser says the device is.
    const root = document.documentElement;
    const hand = (e: PointerEvent) => {
      if ((e.pointerType === "touch") !== root.hasAttribute("data-touch"))
        root.toggleAttribute("data-touch", e.pointerType === "touch");
    };
    const move = (e: PointerEvent) => {
      hand(e);
      if (e.pointerType === "touch") return;
      const next = (e.target as Element | null)?.closest?.<HTMLElement>(FOLLOWS) ?? null;
      if (next !== on) {
        on = next;
        box = null;
      }
      x = e.clientX;
      y = e.clientY;
      if (on) frame ||= requestAnimationFrame(paint);
    };
    const remeasure = () => (box = null);

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", hand, { passive: true, capture: true });
    addEventListener("scroll", remeasure, { passive: true, capture: true });
    addEventListener("resize", remeasure);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", hand, { capture: true });
      removeEventListener("scroll", remeasure, { capture: true });
      removeEventListener("resize", remeasure);
    };
  }, []);
}
