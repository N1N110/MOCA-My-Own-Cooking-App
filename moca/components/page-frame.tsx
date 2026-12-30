"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { photoUrl } from "@/lib/recipes";
import { useMoca } from "@/lib/store";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** What the glass sits on: palette shapes everywhere, tinted by the dish itself on recipe pages and in Cook Mode. */
export function Scene() {
  const [, area, id] = usePathname().split("/");
  const { recipes } = useMoca();
  const r = area === "recipes" && id ? recipes.find((x) => x.id === decodeURIComponent(id)) : undefined;
  return (
    <div id="scene" aria-hidden="true">
      <svg className="wide" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <circle className="s3" cx="1150" cy="150" r="330" />
        <circle className="s1" cx="130" cy="960" r="290" />
        <circle className="s2" cx="1310" cy="690" r="210" />
        <circle className="s4" cx="1310" cy="690" r="128" />
      </svg>
      <svg className="tall" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
        <circle className="s3" cx="330" cy="130" r="190" />
        <circle className="s1" cx="30" cy="720" r="135" style={{ strokeWidth: 46 }} />
        <circle className="s2" cx="372" cy="520" r="96" />
        <circle className="s4" cx="372" cy="520" r="56" />
      </svg>
      <div id="amb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {r?.img && <img src={photoUrl(r)} alt="" />}
      </div>
    </div>
  );
}

const GLOW = ".card .ph,.lead .ph,.mini .ph,.demo,.info,.panel,.cats a,.three .ph";

/** Page-wide behaviour that belongs to no single component. Draws nothing. */
export function PageEffects() {
  const path = usePathname();
  useBrowserLayoutEffect(() => window.mocaPage?.(path), [path]);

  useEffect(() => {
    // The header turns to frosted glass once something scrolls behind it.
    const under = () => document.documentElement.classList.toggle("under", scrollY > 6);
    // Blackberry's light follows the pointer across cards and panels.
    const glow = (e: PointerEvent) => {
      if (
        e.pointerType !== "mouse" ||
        document.documentElement.dataset.palette !== "blackberry" ||
        !(e.target instanceof Element)
      )
        return;
      const t =
        e.target.closest<HTMLElement>(GLOW) ??
        e.target.closest(".card,.lead,.mini,.three a")?.querySelector<HTMLElement>(".ph");
      if (!t) return;
      const box = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${e.clientX - box.left}px`);
      t.style.setProperty("--my", `${e.clientY - box.top}px`);
    };
    under();
    addEventListener("scroll", under, { passive: true });
    document.addEventListener("pointermove", glow, { passive: true });
    return () => {
      removeEventListener("scroll", under);
      document.removeEventListener("pointermove", glow);
    };
  }, []);
  return null;
}
