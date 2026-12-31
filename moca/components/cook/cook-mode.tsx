"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode, type TouchEvent } from "react";
import { duration, kitchenTime, waitingSteps, waitText } from "@/lib/recipes";
import { amount, nameFor, times } from "@/lib/scale";
import { getState, setCookStep, useMoca, useReady } from "@/lib/store";
import {
  addMinute,
  clockText,
  pauseTimer,
  resetTimer,
  resumeTimer,
  startTimer,
  timeLeft,
} from "@/lib/timers";
import type { Recipe, Step } from "@/lib/types";
import { useTitle } from "@/lib/use-title";
import { useWakeLock } from "@/lib/use-wake-lock";
import { toast } from "../feedback";
import { Icon } from "../icon";
import { cssVars, FavoriteButton, Ingredients, Photo, ServingStepper, useServings } from "../recipe-bits";
import { MissingRecipe } from "../recipes/missing-recipe";
import { AddTimer, TimerRow, useNow } from "../timers";

export function CookPage({ id }: { id: string }) {
  const r = useMoca().recipes.find((x) => x.id === id);
  const ready = useReady();
  if (!ready) return null; // your place in the recipe is only known in the browser
  return r ? <CookMode key={r.id} recipe={r} /> : <MissingRecipe />;
}

/** Ingredients ticked off while getting everything out. Kept until the page is reloaded. */
const ticked = new Map<string, string[]>();

/**
 * One row of cards: -1 is "Get everything out", then the steps, then "Time to eat".
 * Moving on slides the row along, so you always see where you came from and what follows.
 */
function CookMode({ recipe: r }: { recipe: Recipe }) {
  const n = r.steps.length;
  const router = useRouter();
  useTitle(`Cooking ${r.title}`);
  const { cookStep, timers } = useMoca();
  const at = Math.max(-1, Math.min(cookStep[r.id] ?? -1, n));
  const { k } = useServings(r);
  const [still, setStill] = useState(true);
  const deck = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const wake = useWakeLock(at < n, (m) => toast(m, undefined, undefined, 7000));
  const exit = () => router.push(`/recipes/${r.id}`);

  // Coming back to a finished recipe starts it again. The first position is set without sliding.
  useEffect(() => {
    if (getState().cookStep[r.id] === n) setCookStep(r.id, -1);
    const frame = requestAnimationFrame(() => setStill(false));
    return () => cancelAnimationFrame(frame);
  }, [r.id, n]);

  useEffect(() => {
    deck.current?.querySelector(".sc.cur")?.scrollTo(0, 0);
  }, [at]);

  function go(to: number) {
    if (to > n) return exit();
    // The old card can no longer hold the focus, so move it to the button people press next.
    const focused = document.activeElement;
    if (!focused || focused === document.body || focused.closest(".sc"))
      next.current?.focus({ preventScroll: true });
    setCookStep(r.id, Math.max(-1, to));
  }

  const keys = useRef<(e: globalThis.KeyboardEvent) => void>(() => {});
  useEffect(() => {
    keys.current = (e) => {
      if (document.querySelector("dialog[open]") || (e.target as Element).closest?.("input")) return;
      if (e.key === "ArrowRight" && at < n) go(at + 1);
      if (e.key === "ArrowLeft") go(at - 1);
      if (e.key === "Escape") exit();
    };
  });
  useEffect(() => {
    const press = (e: globalThis.KeyboardEvent) => keys.current(e);
    document.addEventListener("keydown", press);
    return () => document.removeEventListener("keydown", press);
  }, []);

  /** A tap on the card beside this one goes to it. */
  function onDeckClick(e: MouseEvent) {
    if ((e.target as Element).closest(".sc.cur")) return;
    const card = deck.current!.querySelector(".sc.cur")!.getBoundingClientRect();
    const to = at + (e.clientX < card.left ? -1 : e.clientX > card.right ? 1 : 0);
    if (to !== at && to >= -1 && to <= n) go(to);
  }

  // The row follows the finger, then settles on the nearest step. Set directly on the element so it keeps up.
  function onTouchMove(e: TouchEvent) {
    if (!touch.current || !deck.current) return;
    const x = e.touches[0].clientX - touch.current[0];
    const y = e.touches[0].clientY - touch.current[1];
    if (Math.abs(x) <= 12 || Math.abs(x) <= Math.abs(y) * 1.4) return;
    const end = (x > 0 && at < 0) || (x < 0 && at >= n);
    deck.current.classList.add("drag");
    deck.current.style.setProperty("--dx", `${end ? x * 0.2 : x}px`);
  }
  function onTouchEnd(e: TouchEvent) {
    deck.current?.classList.remove("drag");
    deck.current?.style.removeProperty("--dx");
    if (!touch.current) return;
    const x = e.changedTouches[0].clientX - touch.current[0];
    const y = e.changedTouches[0].clientY - touch.current[1];
    touch.current = null;
    const to = at - Math.sign(x);
    if (Math.abs(x) > 70 && Math.abs(y) < 50 && to >= -1 && to <= n) go(to);
  }

  const step = r.steps[at];
  const after = r.steps[at + 1];
  const waiting = waitingSteps(r);
  const minutes = r.steps
    .slice(Math.max(0, at))
    .reduce((sum, s) => sum + (waiting.has(s.id) ? 0 : s.m), 0);
  const card = (i: number, className: string, children: ReactNode) => {
    const o = i - at;
    return (
      <section
        key={i}
        className={`sc ${className}${o ? "" : " cur"}${Math.abs(o) > 1 ? " far" : ""}`}
        style={cssVars({ "--o": o })}
        inert={o !== 0}
        aria-roledescription="step"
      >
        {children}
      </section>
    );
  };
  return (
    <div id="cook" role="region" aria-label="Cook Mode">
      <div className="ct">
        <div className="l">
          <button className="ib x" onClick={exit} aria-label="Exit Cook Mode">
            <Icon name="x" />
          </button>
          <div>
            <b>{r.title}</b>
            <span id="cwhere">
              {at < 0
                ? `${n} steps, about ${duration(kitchenTime(r))}`
                : at >= n
                  ? "All done"
                  : `Step ${at + 1} of ${n}${minutes ? `, ${duration(minutes)} of cooking left` : ""}`}
            </span>
          </div>
          <button
            className="wake"
            hidden={at >= n}
            aria-pressed={wake.on}
            onClick={wake.toggle}
            aria-label={wake.on ? "Screen stays on" : "Screen may turn off"}
          >
            <Icon name="sun" />
            <span>{wake.on ? "Screen stays on" : "Screen may turn off"}</span>
          </button>
        </div>
        <div className="prog" style={cssVars({ "--n": n })}>
          <i className="fill" style={{ transform: `scaleX(${Math.max(0, Math.min(1, (at + 1) / n))})` }} />
          {r.steps.map((s, i) => (
            <button
              key={s.id}
              className={i <= at ? "on" : undefined}
              aria-current={i === at ? "step" : undefined}
              onClick={() => go(i)}
              aria-label={`Step ${i + 1}${s.t ? `: ${s.t}` : ""}`}
            />
          ))}
        </div>
      </div>
      <p className="sr" role="status">
        {at < 0
          ? "Get everything out"
          : at >= n
            ? "Finished. Time to eat."
            : `Step ${at + 1} of ${n}. ${step.t}. ${step.x}`}
      </p>

      <div
        className={still ? "deck still" : "deck"}
        id="cm"
        ref={deck}
        onClick={onDeckClick}
        onTouchStart={(e) => {
          touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
        }}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
      >
        {card(
          -1,
          "prep",
          <>
            <div className="pp">
              <Photo recipe={r} big />
            </div>
            <div className="tx">
              <div className="dh">
                <h1>Get everything out</h1>
                <ServingStepper recipe={r} />
              </div>
              {waitText(r) && (
                <p className="ahead">
                  <Icon name="clock" />
                  Plan ahead: this one needs {/^(overnight|8|11)/.test(waitText(r)) ? "an" : "a"} {waitText(r)}.
                </p>
              )}
              <Gather recipe={r} k={k} />
            </div>
          </>,
        )}
        {r.steps.map((s, i) => {
          const needs = r.ing.filter((g) => s.use[g.id]).map((g) => ({ ...g, q: times(g.q, s.use[g.id]) }));
          const aside = s.m > 0 || needs.length > 0;
          return card(
            i,
            aside ? "" : "solo",
            <>
              <div className="tx">
                <p className="kick">Step {i + 1}</p>
                {s.t && <h1>{s.t}</h1>}
                <p className="do">{s.x}</p>
              </div>
              {aside && (
                <aside>
                  {s.m > 0 && <StepClock recipe={r} step={s} index={i} />}
                  {needs.length > 0 && (
                    <div className="nd">
                      <h2>For this step</h2>
                      <Ingredients list={needs} k={k} />
                    </div>
                  )}
                </aside>
              )}
            </>,
          );
        })}
        {card(
          n,
          "fin",
          <>
            <div className="pp">
              <Photo recipe={r} big />
            </div>
            <div className="tx">
              <h1>Time to eat</h1>
              <p className="do">You’ve finished {r.title.charAt(0).toLowerCase() + r.title.slice(1)}.</p>
              <div className="fgo">
                <button className="btn ghost" onClick={() => go(-1)}>
                  <Icon name="reset" />
                  Cook it again
                </button>
                <FavoriteButton recipe={r} />
              </div>
            </div>
          </>,
        )}
      </div>

      <div className="cb">
        <div className="oth" id="oth">
          {timers
            .filter((t) => !(t.recipeId === r.id && t.step === at))
            .map((t) => (
              <TimerRow key={t.id} timer={t} />
            ))}
          <AddTimer />
        </div>
        <div className="pair">
          <button className="btn ghost" disabled={at < 0} onClick={() => go(at - 1)}>
            <Icon name="left" />
            Back
          </button>
          <button className="btn green" id="cnext" ref={next} onClick={() => go(at + 1)}>
            {at >= n ? (
              <span>
                <b>Back to recipe</b>
              </span>
            ) : (
              <>
                <span>
                  <b>{at < 0 ? "Start cooking" : after ? "Next step" : "Finish"}</b>
                  {after?.t && <small>{after.t}</small>}
                </span>
                <Icon name="right" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function Gather({ recipe: r, k }: { recipe: Recipe; k: number }) {
  const [got, setGot] = useState(() => ticked.get(r.id) ?? []);
  function tick(id: string) {
    const now = got.includes(id) ? got.filter((x) => x !== id) : [...got, id];
    ticked.set(r.id, now);
    setGot(now);
  }
  return (
    <div className="gl">
      {r.ing.map((g) => {
        const q = times(g.q, k);
        return (
          <label key={g.id}>
            <input type="checkbox" checked={got.includes(g.id)} onChange={() => tick(g.id)} />
            <b>{amount(q, g.u) || "To taste"}</b>
            <span>{nameFor(g, q)}</span>
          </label>
        );
      })}
    </div>
  );
}

function StepClock({ recipe: r, step: s, index }: { recipe: Recipe; step: Step; index: number }) {
  const t = useMoca().timers.find((x) => x.recipeId === r.id && x.step === index);
  const now = useNow(Boolean(t?.end));
  if (!t)
    return (
      <div className="clock">
        <div className="d1">{clockText(s.m * 60_000)}</div>
        <div className="pair">
          <button
            className="btn"
            onClick={() => startTimer(s.t || `${r.title}, step ${index + 1}`, s.m, r.id, index)}
          >
            <Icon name="play" />
            Start timer
          </button>
        </div>
      </div>
    );
  const left = timeLeft(t, now);
  return (
    <div className={t.done ? "clock done" : "clock"}>
      <div className="d1">{t.done ? "Done" : clockText(left)}</div>
      <div className="trk">
        <i style={{ width: `${Math.max(0, Math.min(100, 100 - (100 * left) / t.total))}%` }} />
      </div>
      <div className="pair">
        {!t.done &&
          (t.end ? (
            <button className="btn" onClick={() => pauseTimer(t.id)}>
              <Icon name="pause" />
              Pause
            </button>
          ) : (
            <button className="btn" onClick={() => resumeTimer(t.id)}>
              <Icon name="play" />
              {t.left < t.total ? "Resume" : "Start"}
            </button>
          ))}
        <button className="btn ghost" onClick={() => resetTimer(t.id)} aria-label="Reset timer">
          <Icon name="reset" />
        </button>
        <button className="btn ghost" onClick={() => addMinute(t.id)}>
          +1 min
        </button>
      </div>
    </div>
  );
}
