"use client";

import { useEffect } from "react";

/** True when someone has asked their device for less movement. */
export const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

const REVEAL = ".cuis a,.cats a,.sh,.rail .card,.lead,.mini,.about .top,.ex .txt,.demo,.greet .wrap>*";

/** Scroll motion, for the home page only. Only what starts below the first screen waits for the scroll. */
export function useScrollMotion() {
  useEffect(() => {
    const foot = document.getElementById("foot");
    if (calm() || !foot) return;

    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          seen.unobserve(target);
          if (target === foot) {
            foot.classList.remove("wait");
            continue;
          }
          target.classList.add("seen");
          setTimeout(() => {
            target.classList.remove("rv", "seen");
            (target as HTMLElement).style.removeProperty("--d");
          }, 1150);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -5% 0px" },
    );

    const waiting = [...document.querySelectorAll<HTMLElement>(REVEAL)].filter((e) => {
      const box = e.getBoundingClientRect();
      return box.top + scrollY >= innerHeight * 0.96 && box.top >= innerHeight && box.right <= innerWidth - 4;
    });
    for (const e of waiting) {
      const siblings = [...e.parentElement!.children].filter((x): x is HTMLElement => x.matches(REVEAL));
      const column = siblings.filter((x) => Math.abs(x.offsetTop - e.offsetTop) < 4).indexOf(e);
      e.style.setProperty("--d", `${Math.max(0, column) * 70}ms`);
      e.classList.add("rv");
      e.classList.toggle("odd", siblings.indexOf(e) % 2 === 1);
      seen.observe(e);
    }
    foot.classList.add("wait");
    seen.observe(foot);

    // The big plate rolls and sinks a little as the page scrolls.
    let frame = 0;
    const roll = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        const stage = document.getElementById("stage");
        if (!stage || scrollY > stage.offsetHeight + 100) return;
        stage.style.setProperty("--roll", `${(scrollY * 0.09).toFixed(1)}deg`);
        stage.style.setProperty("--sink", `${(scrollY * 0.12).toFixed(0)}px`);
      });
    };
    addEventListener("scroll", roll, { passive: true });
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", roll);
      foot.classList.remove("wait");
      waiting.forEach((e) => e.classList.remove("rv", "seen"));
    };
  }, []);
}
