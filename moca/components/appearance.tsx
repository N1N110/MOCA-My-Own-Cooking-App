"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { calm } from "@/lib/motion";
import { PALETTES } from "@/lib/palettes";
import { update, useMoca, useReady } from "@/lib/store";
import { Icon } from "./icon";

/* How MOCA looks: the theme, and light or dark. The choices live on the Profile page. */

const watchDark = (f: () => void) => {
  const m = matchMedia("(prefers-color-scheme:dark)");
  m.addEventListener("change", f);
  return () => m.removeEventListener("change", f);
};

/** Paints the chosen look. It sits in the layout, so every page follows a change made on Profile. */
export function Painter() {
  const { mode, palette } = useMoca();
  const ready = useReady();
  const systemDark = useSyncExternalStore(
    watchDark,
    () => matchMedia("(prefers-color-scheme:dark)").matches,
    () => false,
  );
  const drawn = useRef("");
  useEffect(() => {
    const paint = () => window.mocaPaint?.(palette, mode);
    const look = `${palette} ${mode} ${systemDark}`;
    // Colors melt into each other when someone changes them, but not when the page first opens.
    if (ready && drawn.current && drawn.current !== look && document.startViewTransition && !calm()) {
      const root = document.documentElement;
      root.classList.add("repaint");
      document.startViewTransition(paint).finished.finally(() => root.classList.remove("repaint"));
    } else paint();
    if (ready) drawn.current = look;
  }, [palette, mode, systemDark, ready]);
  return null;
}

export function ThemePicker() {
  const { palette } = useMoca();
  const ready = useReady();
  return (
    <div className="themes" role="group" aria-label="Theme">
      {PALETTES.map((p) => (
        <button
          key={p.id}
          className="pb"
          data-f={p.face}
          aria-pressed={ready && palette === p.id}
          onClick={() => update({ palette: p.id })}
        >
          <span className="sw" aria-hidden="true">
            {p.dots.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </span>
          <span>{p.name}</span>
        </button>
      ))}
    </div>
  );
}

const MODES = [
  ["light", "sun", "Light"],
  ["dark", "moon", "Dark"],
  ["system", "system", "System"],
] as const;

export function ModePicker() {
  const { mode } = useMoca();
  const ready = useReady();
  return (
    <div className="modes" role="group" aria-label="Appearance">
      {MODES.map(([m, icon, label]) => (
        <button key={m} onClick={() => update({ mode: m })} aria-pressed={ready && mode === m}>
          <Icon name={icon} />
          {label}
        </button>
      ))}
    </div>
  );
}
