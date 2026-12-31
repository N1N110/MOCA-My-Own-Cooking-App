"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { setCookStep, useMoca } from "@/lib/store";
import {
  chime,
  clockText,
  finishTimers,
  pauseTimer,
  removeTimer,
  resetTimer,
  resumeTimer,
  startTimer,
  timeLeft,
} from "@/lib/timers";
import type { Timer } from "@/lib/types";
import { Ask, toast } from "./feedback";
import { Icon } from "./icon";

/**
 * The current time, refreshed four times a second while something is running.
 * Read at the moment it is drawn, because a time left over from before the timer started would show more than was set.
 */
export function useNow(running: boolean) {
  const tick = useCallback(
    (f: () => void) => {
      if (!running) return () => {};
      const id = setInterval(f, 250);
      return () => clearInterval(id);
    },
    [running],
  );
  // Rounded up to the tick, so the answer holds still while React draws and never shows a second too many.
  return useSyncExternalStore(
    tick,
    () => Math.ceil(Date.now() / 250) * 250,
    () => 0,
  );
}

/** Lives in the layout, so timers finish on whichever page you are on. */
export function TimerWatch() {
  useEffect(() => {
    const id = setInterval(() => {
      for (const t of finishTimers()) {
        chime();
        toast(`Timer finished: ${t.label}`, undefined, undefined, 8000);
      }
    }, 250);
    return () => clearInterval(id);
  }, []);
  return null;
}

export function TimerRow({ timer: t }: { timer: Timer }) {
  const now = useNow(t.end > 0);
  const text = (
    <>
      <b>{t.done ? "Done" : clockText(timeLeft(t, now))}</b>
      {t.label}
    </>
  );
  return (
    <div className={t.done ? "tmr done" : "tmr"}>
      {t.recipeId ? (
        <Link href={`/recipes/${t.recipeId}/cook`} onClick={() => setCookStep(t.recipeId!, t.step ?? 0)}>
          {text}
        </Link>
      ) : (
        <span className="tl0">{text}</span>
      )}
      {!t.done &&
        (t.end ? (
          <button className="ib" onClick={() => pauseTimer(t.id)} aria-label={`Pause: ${t.label}`}>
            <Icon name="pause" />
          </button>
        ) : (
          <button className="ib" onClick={() => resumeTimer(t.id)} aria-label={`Resume: ${t.label}`}>
            <Icon name="play" />
          </button>
        ))}
      {!t.done && !t.end && (
        <button className="ib" onClick={() => resetTimer(t.id)} aria-label={`Reset: ${t.label}`}>
          <Icon name="reset" />
        </button>
      )}
      <button className="ib" onClick={() => removeTimer(t.id)} aria-label={`Remove: ${t.label}`}>
        <Icon name="x" />
      </button>
    </div>
  );
}

/** Running timers, shown in the corner outside Cook Mode. */
export function TimerDock() {
  const { timers } = useMoca();
  const path = usePathname();
  const hidden = path.endsWith("/cook") || path.startsWith("/auth"); // Cook Mode has its own row, and the sign-in page has no room
  return <div id="dock">{!hidden && timers.map((t) => <TimerRow key={t.id} timer={t} />)}</div>;
}

export function AddTimer() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  function start(form: HTMLFormElement) {
    const data = new FormData(form);
    const minutes = Number(data.get("minutes"));
    if (!(minutes > 0 && minutes <= 1440)) {
      setError("Enter between 1 and 1440 minutes.");
      return false;
    }
    startTimer(String(data.get("label")).trim() || "Timer", minutes);
  }
  return (
    <>
      <button
        className="chip"
        onClick={() => {
          setError("");
          setOpen(true);
        }}
      >
        <Icon name="plus" />
        Add timer
      </button>
      {open && (
        <Ask title="Add a timer" yes="Start timer" onYes={start} onClose={() => setOpen(false)}>
          <div className="f">
            <label htmlFor="at-m">Minutes</label>
            <input
              className="in"
              id="at-m"
              name="minutes"
              type="number"
              min={1}
              max={1440}
              defaultValue={5}
              inputMode="numeric"
              aria-invalid={error ? true : undefined}
              aria-describedby="at-e"
            />
            <span className="err" id="at-e">
              {error}
            </span>
          </div>
          <div className="f">
            <label htmlFor="at-l">What’s it for?</label>
            <input className="in" id="at-l" name="label" maxLength={40} placeholder="Rice, eggs, resting" />
          </div>
        </Ask>
      )}
    </>
  );
}
