"use client";

import { useEffect, useRef, useState } from "react";

const supported = () => "wakeLock" in navigator;

/** Keeps the screen on while `active` is true and lets it go the moment it is not, or when the page closes. */
export function useWakeLock(active: boolean, say: (message: string) => void) {
  const [on, setOn] = useState(false);
  const [wanted, setWanted] = useState(true);
  const [tries, setTries] = useState(0);
  const answer = useRef(false); // true after a press, so the button always says what happened
  const tell = useRef(say);
  useEffect(() => {
    tell.current = say;
  });

  useEffect(() => {
    if (!active || !wanted) return;
    let lock: WakeLockSentinel | null = null;
    let over = false;
    async function hold() {
      try {
        const got = await navigator.wakeLock.request("screen");
        if (over) return void got.release();
        lock = got;
        setOn(true);
        got.addEventListener("release", () => {
          lock = null;
          if (!over) setOn(false);
        });
        if (answer.current) tell.current("The screen will stay on while you cook");
      } catch {
        if (answer.current && !over)
          tell.current(
            `${supported() ? "Your browser didn’t allow the screen to stay on." : "This browser can’t keep the screen on."} Turn off auto-lock while you cook.`,
          );
      }
      answer.current = false;
    }
    // Browsers drop the lock when you leave the tab, so ask again on the way back.
    const back = () => {
      if (!document.hidden && !lock) void hold();
    };
    void hold();
    document.addEventListener("visibilitychange", back);
    return () => {
      over = true;
      document.removeEventListener("visibilitychange", back);
      lock?.release().catch(() => {});
      setOn(false);
    };
  }, [active, wanted, tries]);

  function toggle() {
    if (on) {
      setWanted(false);
      say("The screen can turn off as normal");
      return;
    }
    answer.current = true;
    setWanted(true);
    setTries((n) => n + 1);
  }
  return { on, toggle };
}
