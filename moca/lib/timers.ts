"use client";

import { getState, uid, update } from "./store";
import type { Timer } from "./types";

// A timer stores the moment it ends rather than counting down, so it stays right after a refresh or a locked screen.

const MINUTE = 60_000;

export const timeLeft = (t: Timer, now: number) => (t.end ? t.end - now : t.left);

export function clockText(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor(s / 60) % 60;
  const two = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${two(m)}:${two(s % 60)}` : `${m}:${two(s % 60)}`;
}

let audio: AudioContext | null = null;
/** Browsers only allow sound after a tap, so every timer button calls this. */
function unlockSound() {
  try {
    audio ??= new AudioContext();
    void audio.resume();
  } catch {}
}

export function chime() {
  try {
    if (audio) {
      const a = audio;
      [0, 0.28, 0.56, 1.2, 1.48, 1.76].forEach((at, i) => {
        const tone = a.createOscillator();
        const gain = a.createGain();
        const t = a.currentTime + at;
        tone.type = "triangle";
        tone.frequency.value = [660, 830, 990][i % 3];
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
        tone.connect(gain).connect(a.destination);
        tone.start(t);
        tone.stop(t + 0.3);
      });
    }
    navigator.vibrate?.([300, 150, 300, 150, 300]);
  } catch {}
}

const setTimers = (change: (list: Timer[]) => Timer[]) => update((s) => ({ timers: change(s.timers) }));

/** Starts a timer. One step has one timer, so starting it again replaces the old one. */
export function startTimer(label: string, minutes: number, recipeId?: string, step?: number) {
  unlockSound();
  const ms = minutes * MINUTE;
  const timer: Timer = { id: uid(), label, total: ms, left: ms, end: Date.now() + ms, recipeId, step };
  setTimers((list) => [
    ...list.filter((t) => !(recipeId && t.recipeId === recipeId && t.step === step)),
    timer,
  ]);
}

const change = (id: string, f: (t: Timer) => Timer) => {
  unlockSound();
  setTimers((list) => list.map((t) => (t.id === id ? f(t) : t)));
};
export const pauseTimer = (id: string) =>
  change(id, (t) => ({ ...t, left: timeLeft(t, Date.now()), end: 0 }));
export const resumeTimer = (id: string) => change(id, (t) => ({ ...t, end: Date.now() + t.left }));
export const resetTimer = (id: string) => change(id, (t) => ({ ...t, done: false, end: 0, left: t.total }));
export const addMinute = (id: string) =>
  change(id, (t) =>
    t.done
      ? { ...t, done: false, total: MINUTE, left: MINUTE, end: Date.now() + MINUTE }
      : {
          ...t,
          total: t.total + MINUTE,
          left: t.end ? t.left : t.left + MINUTE,
          end: t.end ? t.end + MINUTE : 0,
        },
  );
export const removeTimer = (id: string) => setTimers((list) => list.filter((t) => t.id !== id));

/** Marks every timer that has run out and returns them. */
export function finishTimers() {
  const now = Date.now();
  const over = getState().timers.filter((t) => t.end && t.end <= now);
  if (over.length)
    setTimers((list) =>
      list.map((t) => (over.some((o) => o.id === t.id) ? { ...t, end: 0, left: 0, done: true } : t)),
    );
  return over;
}
