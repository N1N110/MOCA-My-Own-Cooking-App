"use client";

import Link from "next/link";
import {
  useCallback,
  useState,
  ViewTransition,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import { PLATES } from "@/lib/data/plates";
import { toneOf } from "@/lib/data/photo-tones";
import { cuisineName, isPhotoData, photoUrl, timeText } from "@/lib/recipes";
import { calm } from "@/lib/motion";
import { amount, nameFor, times, yieldText } from "@/lib/scale";
import { setServings, toggleFavorite, useMoca } from "@/lib/store";
import { LEVELS, type Ingredient, type Recipe } from "@/lib/types";
import { toast } from "./feedback";
import { Icon } from "./icon";

const CARD = "(max-width: 760px) 48vw, 340px";

const TOOLS = ["fork", "knife", "spoon", "woodspoon", "whisk", "cloche"];

export function Photo({
  recipe: r,
  big,
  wide,
  alt = "",
}: {
  recipe: Recipe;
  big?: boolean;
  wide?: string;
  alt?: string;
}) {
  const src = photoUrl(r, big);
  const [done, setDone] = useState("");
  const [failed, setFailed] = useState("");
  const ref = useCallback(
    (img: HTMLImageElement | null) => {
      if (img?.complete && img.naturalWidth) setDone(src);
    },
    [src],
  );
  if (!src || failed === src)
    return (
      <span className="ph">
        <span className="none">
          <Icon name="plate" />
        </span>
      </span>
    );
  return (
    <span className="ph" style={done === src ? undefined : toneOf(r)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- the photos are already cut to two sizes */}
      <img
        ref={ref}
        src={src}
        alt={alt}
        srcSet={wide && !isPhotoData(src) ? `${src} 640w, ${photoUrl(r, true)} 1200w` : undefined}
        sizes={wide}
        decoding="async"
        loading={big ? undefined : "lazy"}
        style={{ objectPosition: r.pos ?? "50% 50%" }}
        onLoad={() => setDone(src)}
        onError={() => setFailed(src)}
      />
      <svg className="cut" viewBox="0 0 100 100" aria-hidden="true">
        {TOOLS.map((t) => (
          <use key={t} className={t} href={`#${t}`} />
        ))}
      </svg>
    </span>
  );
}

export function Plate({ recipe: r, small }: { recipe: Recipe; small?: boolean }) {
  const kind = PLATES[r.img];
  const known = kind != null;
  return (
    <span className={kind === "own" ? "pl" : "pl rim"}>
      {r.img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={known ? `/img/plate-${r.img}${small ? "-s" : ""}.jpg` : photoUrl(r, !small)}
          alt=""
          draggable={false}
          style={known ? undefined : { objectPosition: r.pos ?? "50% 50%" }}
        />
      ) : (
        <span className="none">
          <Icon name="plate" />
        </span>
      )}
    </span>
  );
}

function Dots({ n, className, children }: { n: number; className: string; children: ReactNode }) {
  return (
    <span className={className}>
      <i aria-hidden="true">
        {[1, 2, 3].map((k) => (
          <b key={k} className={k <= n ? "on" : undefined} />
        ))}
      </i>
      {children}
    </span>
  );
}
export const Level = ({ n }: { n: number }) => (
  <Dots n={n} className="lvl">
    {LEVELS[n]}
  </Dots>
);
export const Heat = ({ n }: { n: number }) => (
  <Dots n={n} className="heat">
    {["No heat", "Mild", "Warm", "Hot"][n]}
  </Dots>
);
export const TotalTime = ({ recipe }: { recipe: Recipe }) => (
  <span>
    <Icon name="clock" />
    {timeText(recipe)}
  </span>
);

const HOP = [
  { transform: "none" },
  { transform: "scale(1.15, 0.8)", offset: 0.15 },
  { transform: "translateY(-11px) rotate(200deg) scale(1.12)", offset: 0.5 },
  { transform: "rotate(360deg) scale(1.12, 0.86)", offset: 0.8 },
  { transform: "rotate(360deg)" },
];

export function FavoriteButton({ recipe: r }: { recipe: Recipe }) {
  const { favorites } = useMoca();
  function press(e: MouseEvent<HTMLElement>) {
    if (!calm()) e.currentTarget.firstElementChild?.animate(HOP, { duration: 700, easing: "ease-out" });
    if (toggleFavorite(r.id)) toast("Added to Saved");
    else toast("Removed from Saved", "Undo", () => toggleFavorite(r.id));
  }
  return (
    <button
      className="ib fav"
      onClick={press}
      aria-pressed={favorites.includes(r.id)}
      aria-label={`Save ${r.title}`}
    >
      <Icon name="heart" />
    </button>
  );
}

export function useServings(r: Recipe) {
  const n = useMoca().servings[r.id] ?? r.serves;
  return { n, k: n / r.serves };
}

export function ServingStepper({ recipe: r }: { recipe: Recipe }) {
  const { n } = useServings(r);
  return (
    <div className="step">
      <button
        className="ib"
        onClick={() => setServings(r, n - 1)}
        disabled={n <= 1}
        aria-label={`Fewer ${r.unit}`}
      >
        <Icon name="minus" />
      </button>
      <output aria-live="polite">{yieldText(n, r.unit)}</output>
      <button className="ib" onClick={() => setServings(r, n + 1)} aria-label={`More ${r.unit}`}>
        <Icon name="plus" />
      </button>
    </div>
  );
}

export function Ingredients({ list, k, focusable }: { list: Ingredient[]; k: number; focusable?: boolean }) {
  return (
    <ul className="ings" {...(focusable ? { tabIndex: 0, "aria-label": "Ingredients" } : {})}>
      {list.map((g) => {
        const q = times(g.q, k);
        return (
          <li key={g.id}>
            <b>{amount(q, g.u) || "To taste"}</b>
            <span>{nameFor(g, q)}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Carries a dish's photo from its card to its own page. Use it once per dish on a page. */
export const Travels = ({ recipe, children }: { recipe: Recipe; children: ReactNode }) => (
  <ViewTransition name={`dish-${recipe.id}`} share="dish" default="none">
    {children}
  </ViewTransition>
);

export function RecipeTile({ recipe: r, travels }: { recipe: Recipe; travels?: boolean }) {
  const origin = r.from || cuisineName(r);
  return (
    <article className="card gc">
      {travels ? (
        <Travels recipe={r}>
          <Photo recipe={r} wide={CARD} />
        </Travels>
      ) : (
        <Photo recipe={r} wide={CARD} />
      )}
      <div className="cap">
        {origin && <p className="org">{origin}</p>}
        <h3>
          <Link href={`/recipes/${r.id}`}>{r.title}</Link>
        </h3>
        <div className="meta">
          <TotalTime recipe={r} />
          <Level n={r.level} />
        </div>
      </div>
      <FavoriteButton recipe={r} />
    </article>
  );
}

export function RecipeRow({ recipe: r, children }: { recipe: Recipe; children?: ReactNode }) {
  return (
    <article className="card">
      <div>
        <Photo recipe={r} />
      </div>
      <div>
        <h3>
          <Link href={`/recipes/${r.id}`}>{r.title}</Link>
        </h3>
        <p>{r.desc}</p>
        {children}
      </div>
      <div className="meta">
        <TotalTime recipe={r} />
        <Level n={r.level} />
        <span className="amt">{yieldText(r.serves, r.unit)}</span>
      </div>
      <FavoriteButton recipe={r} />
    </article>
  );
}

export function MiniRecipe({ recipe: r, meal }: { recipe: Recipe; meal?: boolean }) {
  return (
    <article className="mini">
      <Photo recipe={r} />
      <div>
        <h3>
          <Link href={`/recipes/${r.id}`}>{r.title}</Link>
        </h3>
        <div className="meta">
          {meal && <span>{r.cat}</span>}
          <TotalTime recipe={r} />
        </div>
      </div>
    </article>
  );
}

export function Trio({ recipes }: { recipes: Recipe[] }) {
  return (
    <span className="trio" aria-hidden="true">
      {recipes.map((r) => (
        <Plate key={r.id} recipe={r} />
      ))}
    </span>
  );
}

export function Empty({
  icon,
  title,
  text,
  children,
}: {
  icon: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="empty">
      <Icon name={icon} big />
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  );
}

export const cssVars = (vars: Record<`--${string}`, string | number>) => vars as CSSProperties;
