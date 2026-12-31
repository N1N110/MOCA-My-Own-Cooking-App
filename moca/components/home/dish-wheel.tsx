"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { calm } from "@/lib/motion";
import { cuisineName, duration, kitchenTime, waitText } from "@/lib/recipes";
import { yieldText } from "@/lib/scale";
import type { Recipe } from "@/lib/types";
import { Icon } from "../icon";
import {
  cssVars,
  FavoriteButton,
  Ingredients,
  Level,
  Plate,
  ServingStepper,
  useServings,
} from "../recipe-bits";

const TINTS = [
  "var(--act)",
  "var(--ring,var(--hi))",
  "color-mix(in srgb,var(--surface),var(--act) 38%)",
  "color-mix(in srgb,var(--act),var(--hi) 55%)",
];
const tint = (i: number) => TINTS[i % TINTS.length];

/** Splits a title so its last words can be set large. */
function halves(title: string) {
  const words = title.trim().split(/\s+/);
  const n = words.length > 3 ? 2 : 1;
  return words.length < 2 ? ["", title] : [words.slice(0, -n).join(" "), words.slice(-n).join(" ")];
}

/** The dish to come back to when someone returns to the home page. */
let lastDish = "";

export function DishWheel({ dishes }: { dishes: Recipe[] }) {
  const n = dishes.length;
  const [wheel, setWheel] = useState(() => {
    const cur = Math.max(
      0,
      dishes.findIndex((r) => r.id === lastDish),
    );
    // The big plate sits at angle 0. The previous dish waits a quarter turn away.
    return {
      cur,
      angle: 0,
      spokes: [
        { i: (cur - 1 + n) % n, at: 90 },
        { i: cur, at: 0 },
      ].slice(n > 1 ? 0 : 1),
    };
  });
  // The words change halfway through a turn, so they trail the wheel by a moment.
  const [shown, setShown] = useState(wheel.cur);
  const [swapping, setSwapping] = useState(false);
  const waits = useRef<number[]>([]);
  const thumbs = useRef<HTMLDivElement>(null);
  const glide = useRef<HTMLSpanElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const { cur } = wheel;

  useEffect(() => () => waits.current.forEach(clearTimeout), []);

  // Keep the chosen dish in the middle of the row underneath.
  const first = useRef(true);
  useEffect(() => {
    const mark = (jump: boolean) => {
      const row = thumbs.current;
      const button = row?.querySelectorAll("button")[cur];
      if (!row || !button || !glide.current) return;
      glide.current.style.transition = jump ? "none" : "";
      glide.current.style.transform = `translateX(${button.offsetLeft}px)`;
      row.scrollTo({
        left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2,
        behavior: jump || calm() ? "auto" : "smooth",
      });
    };
    mark(first.current);
    first.current = false;
    const resized = () => mark(true);
    addEventListener("resize", resized);
    return () => removeEventListener("resize", resized);
  }, [cur]);

  function turn(to: number) {
    if (n < 2) return;
    const d = to < cur ? -1 : 1;
    const next = (to + n) % n;
    if (next === cur) return;
    lastDish = dishes[next].id;
    const angle = wheel.angle - 90 * d;
    const put = [{ i: next, at: angle }];
    if (d < 0) put.push({ i: (next - 1 + n) % n, at: angle + 90 });
    setWheel({
      cur: next,
      angle,
      spokes: [...wheel.spokes.filter((s) => !put.some((p) => p.at === s.at)), ...put],
    });
    setSwapping(true);
    waits.current.forEach(clearTimeout);
    const fast = calm();
    waits.current = [
      window.setTimeout(
        () => {
          setShown(next);
          setSwapping(false);
        },
        fast ? 0 : 470,
      ),
      window.setTimeout(
        () =>
          setWheel((w) => ({ ...w, spokes: w.spokes.filter((s) => s.at === angle || s.at === angle + 90) })),
        fast ? 0 : 1050,
      ),
    ];
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const to = cur + (e.key === "ArrowLeft" ? -1 : 1);
    turn(to);
    thumbs.current?.querySelectorAll("button")[(to + n) % n]?.focus({ preventScroll: true });
  }
  function onTouchEnd(e: TouchEvent) {
    if (!touch.current) return;
    const x = e.changedTouches[0].clientX - touch.current[0];
    const y = e.changedTouches[0].clientY - touch.current[1];
    touch.current = null;
    if (Math.abs(x) > 50 && Math.abs(y) < 60) turn(cur - Math.sign(x));
  }
  const swipe = {
    onTouchStart: (e: TouchEvent) => {
      touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
    },
    onTouchEnd,
  };

  const r = dishes[shown];
  const [start, end] = halves(r.title);
  return (
    <section className={swapping ? "stage swap" : "stage"} id="stage" aria-label="Browse your dishes">
      <div className="sgx">
        <div className="sg">
          <div className="wheel" id="wheel" style={{ transform: `rotate(${-wheel.angle}deg)` }} {...swipe}>
            {wheel.spokes.map((s) => (
              <div
                className="spoke"
                key={`${s.at}:${dishes[s.i].id}`}
                data-a={s.at}
                style={{ transform: `rotate(${s.at}deg)`, ...cssVars({ "--tint": tint(s.i) }) }}
              >
                <svg viewBox="-115 -115 230 230" aria-hidden="true">
                  <circle r="100" pathLength="360" strokeDasharray="90 270" />
                </svg>
                <div className="dish">
                  <Plate recipe={dishes[s.i]} />
                </div>
              </div>
            ))}
          </div>
          <div className="ttl" id="ttl" aria-live="polite" {...swipe}>
            <p className="kick">
              {r.from || cuisineName(r) || r.cat}, dish {shown + 1} of {n}
            </p>
            <h2 className={r.title.length > 27 ? "long" : undefined}>
              <Link href={`/recipes/${r.id}`} aria-label={r.title}>
                {start && <span>{start}</span>}
                <b>{end}</b>
              </Link>
            </h2>
            <div className="go">
              <Link className="btn" href={`/recipes/${r.id}/cook`}>
                <Icon name="play" />
                Start cooking
              </Link>
              <Link className="btn ghost" href={`/recipes/${r.id}`}>
                View recipe
              </Link>
            </div>
          </div>
          <div className="picks">
            <button className="ib" onClick={() => turn(cur - 1)} aria-label="Previous dish">
              <Icon name="left" />
            </button>
            <div className="thumbs" id="thumbs" ref={thumbs} onKeyDown={onKeyDown}>
              <span className="glide" ref={glide} />
              {dishes.map((x, i) => (
                <button key={x.id} onClick={() => turn(i)} aria-current={i === cur ? "true" : undefined}>
                  <Plate recipe={x} small />
                  <span style={{ position: "relative" }}>{x.title}</span>
                </button>
              ))}
            </div>
            <button className="ib" onClick={() => turn(cur + 1)} aria-label="Next dish">
              <Icon name="right" />
            </button>
          </div>
          <div className="next" id="next" aria-hidden="true">
            {n > 1 && <Plate recipe={dishes[(shown + 1) % n]} />}
          </div>
          <DishInfo recipe={r} tint={tint(shown)} />
        </div>
      </div>
    </section>
  );
}

function DishInfo({ recipe: r, tint: colour }: { recipe: Recipe; tint: string }) {
  const [tab, setTab] = useState<"overview" | "ingredients">("overview");
  const { n, k } = useServings(r);
  return (
    <div className="info" id="info" style={cssVars({ "--tint": colour })}>
      <div className="tl" role="tablist" aria-label="Dish details">
        {(["overview", "ingredients"] as const).map((v) => (
          <button
            key={v}
            role="tab"
            id={`tab-${v}`}
            aria-selected={tab === v}
            aria-controls="pane"
            onClick={() => setTab(v)}
          >
            {v === "overview" ? "Overview" : "Ingredients"}
          </button>
        ))}
      </div>
      <div className="pane" id="pane" key={tab} role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {tab === "overview" ? (
          <>
            <div className="badge">
              <i />
              <span>{duration(kitchenTime(r))}</span>
            </div>
            {waitText(r) && <p className="wait">plus {waitText(r)}</p>}
            <Level n={r.level} />
            <p className="desc">{r.desc}</p>
            <div className="end">
              <FavoriteButton recipe={r} />
              <span>Makes {yieldText(n, r.unit)}</span>
            </div>
          </>
        ) : (
          <>
            <ServingStepper recipe={r} />
            <Ingredients list={r.ing} k={k} focusable />
          </>
        )}
      </div>
    </div>
  );
}
