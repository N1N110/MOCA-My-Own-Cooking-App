import { useEffect, type RefObject } from "react";
import { calm } from "@/lib/motion";

const PULL = 60;
const DRAG = 1.9;
const WIDEST = 38;

/** Hangs every child of `ref` from its top edge and lets the cursor knock it from side to side. */
export function useSwing(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    const tools = [...rail.children].map((el) => ({ el: el as SVGElement, angle: 0, speed: 0 }));
    let frame = 0;
    let then = 0;
    let last: { x: number; t: number } | null = null;
    let hooks: { at: number; reach: number }[] = [];

    // Measured from the layout, because a tool that is mid-swing has a different outline.
    const measure = () => {
      const kept = tools.map((t) => t.el.style.rotate);
      tools.forEach((t) => (t.el.style.rotate = "0deg"));
      hooks = tools.map((t) => {
        const box = t.el.getBoundingClientRect();
        return { at: box.left + box.width / 2, reach: box.width * 0.26 };
      });
      tools.forEach((t, i) => (t.el.style.rotate = kept[i]));
    };

    const swing = (now: number) => {
      const dt = Math.min(0.032, (now - then) / 1000);
      then = now;
      let moving = false;
      for (const t of tools) {
        if (!t.angle && !t.speed) continue;
        t.speed += (-PULL * t.angle - DRAG * t.speed) * dt;
        t.angle += t.speed * dt;
        if (Math.abs(t.angle) > WIDEST) {
          t.angle = Math.sign(t.angle) * WIDEST;
          t.speed *= -0.3;
        }
        if (Math.abs(t.angle) < 0.08 && Math.abs(t.speed) < 0.6) t.angle = t.speed = 0;
        else moving = true;
        t.el.style.rotate = t.angle ? `${t.angle.toFixed(2)}deg` : "";
      }
      frame = moving ? requestAnimationFrame(swing) : 0;
    };
    const wake = () => {
      if (frame) return;
      then = performance.now();
      frame = requestAnimationFrame(swing);
    };

    const move = (e: PointerEvent) => {
      if (calm()) return;
      if (!hooks.length) measure();
      const was = last;
      last = { x: e.clientX, t: e.timeStamp };
      if (!was || e.timeStamp - was.t > 120) return;
      const dx = e.clientX - was.x;
      if (!dx) return;
      const pace = Math.max(-2.2, Math.min(2.2, dx / Math.max(8, e.timeStamp - was.t)));
      const box = rail.getBoundingClientRect();
      const down = (e.clientY - box.top) / box.height;
      tools.forEach((t, i) => {
        const { at, reach } = hooks[i];
        if (!reach) return;
        const x = at - Math.tan((t.angle * Math.PI) / 180) * (e.clientY - box.top);
        if (Math.max(was.x, e.clientX) < x - reach || Math.min(was.x, e.clientX) > x + reach) return;
        // Clockwise is positive, so a tool hanging down goes left when its angle grows.
        t.speed = Math.max(-230, Math.min(230, t.speed - pace * (30 + 70 * down)));
        wake();
      });
    };
    const leave = () => (last = null);

    rail.addEventListener("pointerenter", measure);
    rail.addEventListener("pointermove", move);
    rail.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("pointerenter", measure);
      rail.removeEventListener("pointermove", move);
      rail.removeEventListener("pointerleave", leave);
    };
  }, [ref]);
}
