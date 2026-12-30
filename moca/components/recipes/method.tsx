"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { calm } from "@/lib/motion";
import { duration } from "@/lib/recipes";
import { amount, nameFor, times } from "@/lib/scale";
import { startTimer } from "@/lib/timers";
import type { Recipe, Step } from "@/lib/types";
import { toast } from "../feedback";
import { Icon } from "../icon";

/** Which steps are open, kept while you move between a recipe and Cook Mode. */
const opened = new Map<string, string[]>();

/** Steps start closed. Opening one writes it out word by word, then shows its amounts and timer. */
export function Method({ recipe: r, k }: { recipe: Recipe; k: number }) {
  const [open, setOpen] = useState(() => opened.get(r.id) ?? []);
  const [writing, setWriting] = useState<string | null>(null);
  const all = r.steps.every((s) => open.includes(s.id));
  const show = (ids: string[]) => {
    opened.set(r.id, ids);
    setOpen(ids);
  };
  function press(s: Step) {
    if (writing === s.id) return setWriting(null); // a second press finishes the writing
    const on = !open.includes(s.id);
    show(on ? [...open, s.id] : open.filter((x) => x !== s.id));
    if (on) setWriting(calm() ? null : s.id);
  }
  return (
    <>
      <div className="mh">
        <h2>Method</h2>
        <button
          className="link"
          onClick={() => {
            setWriting(null);
            show(all ? [] : r.steps.map((s) => s.id));
          }}
        >
          {all ? "Hide all steps" : "Show all steps"}
        </button>
      </div>
      <ol className="meth">
        {r.steps.map((s, i) => {
          const on = open.includes(s.id);
          return (
            <li key={s.id} className={`${on ? "on" : ""}${writing === s.id ? " writing" : ""}`}>
              <h3>
                <button className="sth" aria-expanded={on} aria-controls={`st-${i}`} onClick={() => press(s)}>
                  <span className="n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="stt">{s.t || `Step ${i + 1}`}</span>
                  {s.m > 0 && <span className="stm">{duration(s.m)}</span>}
                  <Icon name="down" />
                </button>
              </h3>
              <div className="stb" id={`st-${i}`}>
                <div className="sti">
                  {writing === s.id ? <Written text={s.x} onDone={() => setWriting(null)} /> : <p>{s.x}</p>}
                  <div className="aft">
                    <StepNeeds recipe={r} step={s} k={k} />
                    {s.m > 0 && (
                      <button
                        className="chip"
                        onClick={() => {
                          startTimer(s.t || `${r.title}, step ${i + 1}`, s.m, r.id, i);
                          toast(`${duration(s.m)} timer started`);
                        }}
                      >
                        <Icon name="clock" />
                        Start {duration(s.m)} timer
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function StepNeeds({ recipe: r, step: s, k }: { recipe: Recipe; step: Step; k: number }) {
  const list = r.ing.filter((g) => s.use[g.id]);
  if (!list.length) return null;
  return (
    <ul className="need" aria-label="For this step">
      {list.map((g) => {
        const q = times(g.q, s.use[g.id] * k);
        return (
          <li key={g.id}>
            {q != null && (
              <>
                <b>{amount(q, g.u)}</b>{" "}
              </>
            )}
            {nameFor(g, q).split(",")[0]}
          </li>
        );
      })}
    </ul>
  );
}

/** When each word starts and how long it takes, in milliseconds. A long step is sped up to about four seconds. */
function planWriting(text: string) {
  let t = 80;
  const words = text.split(/\s+/).map((w) => {
    const word = { w, at: t, takes: Math.max(70, w.length * 27) };
    t = word.at + word.takes + (/[.,;:]$/.test(w) ? 110 : 26);
    return word;
  });
  const f = Math.min(1, 4200 / t);
  return { words: words.map((x) => ({ w: x.w, at: x.at * f, takes: x.takes * f })), length: t * f };
}

/** The instruction being written by hand, with a pen at the tip. Screen readers get the whole sentence at once. */
function Written({ text, onDone }: { text: string; onDone: () => void }) {
  const plan = useMemo(() => planWriting(text), [text]);
  const line = useRef<HTMLSpanElement>(null);
  const pen = useRef<SVGSVGElement>(null);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    const words = [...(line.current?.children ?? [])] as HTMLElement[];
    let start = 0;
    let at = 0;
    let frame = requestAnimationFrame(function write(now) {
      start ||= now;
      const e = now - start;
      while (at < words.length - 1 && e >= plan.words[at + 1].at) words[at++].style.clipPath = "none";
      const part = Math.max(0, Math.min(1, (e - plan.words[at].at) / plan.words[at].takes));
      const w = words[at];
      w.style.clipPath = `inset(-20% ${100 - 100 * part}% -20% 0)`;
      if (pen.current)
        pen.current.style.transform = `translate(${w.offsetLeft + w.offsetWidth * part}px,${w.offsetTop + w.offsetHeight * 0.8 - 34 + Math.sin(e / 42) * 3.5}px) rotate(${Math.sin(e / 90) * 4}deg)`;
      if (e < plan.length + 120) frame = requestAnimationFrame(write);
      else done.current();
    });
    return () => cancelAnimationFrame(frame);
  }, [plan]);
  return (
    <>
      <p>
        <span className="sr">{text}</span>
        <span aria-hidden="true" ref={line}>
          {plan.words.flatMap(({ w }, i) => [
            i ? " " : "",
            <span key={i} className="w">
              {w}
            </span>,
          ])}
        </span>
      </p>
      <svg className="pen" ref={pen} viewBox="0 0 34 34" aria-hidden="true">
        <path d="M2 32 7 19 24 2l8 8-17 17Z" fill="var(--act2)" />
        <path d="M2 32 7 19l8 8Z" fill="var(--ink)" />
      </svg>
    </>
  );
}
