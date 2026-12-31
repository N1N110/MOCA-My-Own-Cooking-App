"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ComponentProps, type DragEvent, type FormEvent } from "react";
import { CUISINES } from "@/lib/cuisines";
import {
  blankDraft,
  blankIngredient,
  blankStep,
  check,
  cuisineForPlace,
  newId,
  toDraft,
  toRecipe,
  type Problem,
} from "@/lib/draft";
import { lastLibrary } from "@/lib/last-library";
import { calm } from "@/lib/motion";
import { photoUrl, placesIn } from "@/lib/recipes";
import { SAMPLE } from "@/lib/sample-recipes";
import { shrinkPhoto } from "@/lib/shrink-photo";
import {
  findRecipe,
  getState,
  saveRecipe,
  update,
  useMoca,
  useReady,
  type Draft,
  type DraftIngredient,
  type DraftStep,
} from "@/lib/store";
import { CATS, type Recipe } from "@/lib/types";
import { useBodyClass } from "@/lib/use-body-class";
import { Ask, toast } from "../feedback";
import { Icon } from "../icon";
import { MissingRecipe } from "./missing-recipe";

export function RecipeForm({ id }: { id?: string }) {
  const { recipes } = useMoca();
  const ready = useReady();
  if (!ready) return null; // the draft and your own recipes are only known in the browser
  const recipe = id ? recipes.find((r) => r.id === id) : undefined;
  if (id && !recipe) return <MissingRecipe />;
  return <Form key={id ?? "new"} recipe={recipe} />;
}

const PARTS = [
  ["fs-dish", "The dish"],
  ["fs-time", "Time and servings"],
  ["fs-ing", "Ingredients"],
  ["fs-meth", "Method"],
];

function Form({ recipe }: { recipe?: Recipe }) {
  const key = recipe?.id ?? "new";
  const router = useRouter();
  const { recipes } = useMoca();
  // A half-finished recipe is kept in the browser, so leaving the page by accident loses nothing.
  const [original] = useState(() => (recipe ? toDraft(recipe) : blankDraft()));
  const [d, setD] = useState<Draft>(() => {
    const { draft } = getState();
    return draft?.key === key ? draft.data : original;
  });
  const [problems, setProblems] = useState<Problem[]>([]);
  const [kept, setKept] = useState(true);
  const [asking, setAsking] = useState(false);
  const focusNext = useRef("");
  const saved = useRef(false);
  const dirty = JSON.stringify(d) !== JSON.stringify(original);
  useBodyClass("has-save");

  useEffect(() => {
    if (!focusNext.current) return;
    document.getElementById(focusNext.current)?.focus();
    focusNext.current = "";
  });

  function change(part: Partial<Draft> | ((d: Draft) => Partial<Draft>)) {
    const next = { ...d, ...(typeof part === "function" ? part(d) : part) };
    setD(next);
    setKept(
      update({ draft: JSON.stringify(next) === JSON.stringify(original) ? null : { key, data: next } }),
    );
  }
  const setIng = (id: string, part: Partial<DraftIngredient>) =>
    change({ ing: d.ing.map((g) => (g.id === id ? { ...g, ...part } : g)) });
  const setStep = (id: string, part: Partial<DraftStep>) =>
    change({ steps: d.steps.map((s) => (s.id === id ? { ...s, ...part } : s)) });

  function removeIngredient(i: number) {
    const gone = d.ing[i].id;
    const next = d.ing[i + 1] ?? d.ing[i - 1];
    focusNext.current = next ? `r-${next.id}` : "add-ing";
    change({
      ing: d.ing.filter((g) => g.id !== gone),
      steps: d.steps.map((s) => ({
        ...s,
        use: Object.fromEntries(Object.entries(s.use).filter(([k]) => k !== gone)),
      })),
    });
  }
  function moveUp(i: number) {
    const steps = [...d.steps];
    [steps[i - 1], steps[i]] = [steps[i], steps[i - 1]];
    focusNext.current = `t-${steps[i - 1].id}`;
    change({ steps });
  }
  function onPlace(from: string) {
    change({ from, cui: d.cui || cuisineForPlace(from) });
  }

  function save(e: FormEvent) {
    e.preventDefault();
    if (saved.current) return; // a second press on Save can arrive before the page changes
    const found = check(d);
    setProblems(found);
    if (found.length) {
      const field = document.getElementById(found[0].field);
      field?.focus();
      field?.scrollIntoView({ block: "center" });
      return;
    }
    saved.current = true;
    const id = recipe?.id ?? newId(d.title, (x) => Boolean(findRecipe(x)) || SAMPLE.some((r) => r.id === x));
    const stored = saveRecipe(toRecipe(d, id, recipe?.added ?? Date.now()));
    toast(
      stored
        ? "Recipe saved"
        : "Saved for now, but this browser’s storage is full or blocked. It will be lost when you close the page.",
      undefined,
      undefined,
      stored ? 5000 : 9000,
    );
    router.replace(`/recipes/${id}`);
  }
  function leave() {
    saved.current = true;
    update({ draft: null });
    router.replace(recipe ? `/recipes/${recipe.id}` : lastLibrary());
  }

  const error = (where: Problem["where"]) => (
    <span className="err" id={`e-${where}`} role="alert">
      {problems.find((p) => p.where === where)?.text}
    </span>
  );
  const bad = (field: string) => (problems.some((p) => p.field === field) ? { "aria-invalid": true } : {});
  const text = (
    k: "title" | "prep" | "cook" | "rest" | "serves" | "unit",
    label: string,
    more: ComponentProps<"input"> = {},
  ) => (
    <div className="f">
      <label htmlFor={`f-${k}`}>{label}</label>
      <input
        className="in"
        id={`f-${k}`}
        value={d[k]}
        onChange={(e) => change({ [k]: e.target.value })}
        {...bad(`f-${k}`)}
        {...more}
      />
      {k === "title" && error("title")}
    </div>
  );
  const number = { type: "number", min: 0, inputMode: "numeric", placeholder: "0" } as const;
  const choice = (k: "cat" | "level" | "cui", label: string, options: [string, string][]) => (
    <div className="f">
      <label htmlFor={`f-${k}`}>{label}</label>
      <span className="sel">
        <select id={`f-${k}`} value={d[k]} onChange={(e) => change({ [k]: e.target.value })}>
          {options.map(([v, t]) => (
            <option key={v} value={v}>
              {t}
            </option>
          ))}
        </select>
      </span>
    </div>
  );
  const done = [
    d.title.trim(),
    +d.prep + +d.cook > 0,
    d.ing.some((g) => g.n.trim()),
    d.steps.some((s) => s.x.trim()),
  ];
  const named = d.ing.filter((g) => g.n.trim());

  return (
    <>
      <form className="wrap form" onSubmit={save} noValidate>
        <aside className="fi">
          <h1>{recipe ? "Edit recipe" : "New recipe"}</h1>
          <nav aria-label="Parts of the recipe">
            {PARTS.map(([id, label], i) => (
              <button key={id} type="button" className={done[i] ? "ok" : undefined} onClick={() => goTo(id)}>
                <i>
                  <Icon name="check" />
                </i>
                {label}
              </button>
            ))}
          </nav>
        </aside>
        <div className="fm">
          <section id="fs-dish">
            <h2>The dish</h2>
            <div className="fd">
              <div>
                {text("title", "Recipe name", { maxLength: 80 })}
                <div className="f">
                  <label htmlFor="f-desc">Description</label>
                  <textarea
                    className="in"
                    id="f-desc"
                    rows={4}
                    maxLength={280}
                    value={d.desc}
                    onChange={(e) => change({ desc: e.target.value })}
                  />
                </div>
                <div className="r2">
                  {choice(
                    "cat",
                    "Meal",
                    CATS.map((c) => [c, c]),
                  )}
                  {choice("level", "Difficulty", [
                    ["1", "Easy"],
                    ["2", "Medium"],
                    ["3", "Hard"],
                  ])}
                </div>
                <div className="r2">
                  {choice("cui", "Cuisine", [
                    ["", "Not set"],
                    ...CUISINES.map((c): [string, string] => [c.id, c.name]),
                  ])}
                  <div className="f">
                    <label htmlFor="f-from">Country or island</label>
                    <input
                      className="in"
                      id="f-from"
                      maxLength={40}
                      placeholder="Jamaica"
                      list="places"
                      autoComplete="off"
                      value={d.from}
                      onChange={(e) => onPlace(e.target.value)}
                    />
                    <datalist id="places">
                      {[...new Set([...CUISINES.flatMap((c) => c.from), ...placesIn(recipes)])]
                        .sort()
                        .map((c) => (
                          <option key={c} value={c} />
                        ))}
                    </datalist>
                  </div>
                </div>
              </div>
              <PhotoField
                draft={d}
                onChange={(img) => change((now) => ({ ...now, img, art: 0, pos: "50% 50%" }))}
              />
            </div>
          </section>

          <section id="fs-time">
            <h2>Time and servings</h2>
            <div className="r3">
              {text("prep", "Prep, min", number)}
              {text("cook", "Cook, min", number)}
              {text("rest", "Waiting, min", number)}
            </div>
            <div className="r2">
              {text("serves", "Makes", { type: "number", min: 1, inputMode: "numeric" })}
              {text("unit", "Counted in", { maxLength: 20, placeholder: "servings" })}
            </div>
            {error("time")}
          </section>

          <section id="fs-ing">
            <h2>Ingredients</h2>
            <div id="ings">
              {d.ing.map((g, i) => (
                <div className="irow" key={g.id}>
                  <input
                    className="in"
                    id={`q-${g.id}`}
                    value={g.q}
                    placeholder="250"
                    aria-label="Quantity"
                    inputMode="decimal"
                    onChange={(e) => setIng(g.id, { q: e.target.value })}
                    {...bad(`q-${g.id}`)}
                  />
                  <input
                    className="in"
                    id={`u-${g.id}`}
                    value={g.u}
                    placeholder="g"
                    aria-label="Unit"
                    list="units"
                    maxLength={20}
                    onChange={(e) => setIng(g.id, { u: e.target.value })}
                  />
                  <input
                    className="in"
                    id={`n-${g.id}`}
                    value={g.n}
                    placeholder="Ingredient"
                    maxLength={120}
                    aria-label="Ingredient"
                    onChange={(e) => setIng(g.id, { n: e.target.value, s: undefined })}
                    {...bad(`n-${g.id}`)}
                  />
                  <button
                    type="button"
                    className="ib"
                    id={`r-${g.id}`}
                    onClick={() => removeIngredient(i)}
                    aria-label={`Remove ${g.n || "ingredient"}`}
                  >
                    <Icon name="x" />
                  </button>
                </div>
              ))}
              <datalist id="units">
                {["g", "ml", "tsp", "tbsp", "cup", "clove", "slice"].map((u) => (
                  <option key={u} value={u} />
                ))}
              </datalist>
            </div>
            {error("ing")}
            <button
              type="button"
              className="btn ghost"
              id="add-ing"
              onClick={() => {
                const g = blankIngredient();
                focusNext.current = `q-${g.id}`;
                change({ ing: [...d.ing, g] });
              }}
            >
              <Icon name="plus" />
              Add ingredient
            </button>
          </section>

          <section id="fs-meth">
            <h2>Method</h2>
            <div id="stps">
              {d.steps.map((s, i) => (
                <div className="srow" key={s.id}>
                  <div className="hd">
                    <span className="h">Step {i + 1}</span>
                    <button
                      type="button"
                      className="ib"
                      disabled={!i}
                      style={i ? undefined : { visibility: "hidden" }}
                      onClick={() => moveUp(i)}
                      aria-label={`Move step ${i + 1} up`}
                    >
                      <Icon name="up" />
                    </button>
                    <button
                      type="button"
                      className="ib"
                      onClick={() => {
                        focusNext.current = "add-step";
                        change({ steps: d.steps.filter((x) => x.id !== s.id) });
                      }}
                      aria-label={`Remove step ${i + 1}`}
                    >
                      <Icon name="x" />
                    </button>
                  </div>
                  <input
                    className="in"
                    id={`t-${s.id}`}
                    value={s.t}
                    maxLength={80}
                    placeholder="Short title, such as Toast the rice"
                    aria-label="Step title"
                    style={{ marginBottom: 8 }}
                    onChange={(e) => setStep(s.id, { t: e.target.value })}
                  />
                  <textarea
                    className="in"
                    id={`x-${s.id}`}
                    rows={3}
                    maxLength={900}
                    placeholder="What to do"
                    aria-label="Instruction"
                    value={s.x}
                    onChange={(e) => setStep(s.id, { x: e.target.value })}
                    {...bad(`x-${s.id}`)}
                  />
                  <div className="tm">
                    <Icon name="clock" />
                    <label htmlFor={`m-${s.id}`}>Timer</label>
                    <input
                      className="in"
                      id={`m-${s.id}`}
                      type="number"
                      min={0}
                      placeholder="0"
                      inputMode="numeric"
                      value={s.m}
                      onChange={(e) => setStep(s.id, { m: e.target.value })}
                    />
                    <span>min</span>
                  </div>
                  <div>
                    {named.length ? (
                      <>
                        <span className="lb">Used in this step</span>
                        <div className="uses">
                          {named.map((g) => (
                            <button
                              key={g.id}
                              type="button"
                              className="chip"
                              aria-pressed={Boolean(s.use[g.id])}
                              onClick={() => {
                                const use = { ...s.use };
                                if (use[g.id]) delete use[g.id];
                                else use[g.id] = 1;
                                setStep(s.id, { use });
                              }}
                            >
                              {g.n.split(",")[0]}
                            </button>
                          ))}
                        </div>
                      </>
                    ) : (
                      <span>Add ingredients above to link them to this step.</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {error("steps")}
            <button
              type="button"
              className="btn ghost"
              id="add-step"
              onClick={() => {
                const s = blankStep();
                focusNext.current = `t-${s.id}`;
                change({ steps: [...d.steps, s] });
              }}
            >
              <Icon name="plus" />
              Add step
            </button>
          </section>
        </div>
        <div className="savebar">
          <span id="dst">
            {dirty &&
              (kept
                ? "Draft kept on this device"
                : "This browser can’t keep your draft, so save before you leave")}
          </span>
          <button type="button" className="btn ghost" onClick={() => (dirty ? setAsking(true) : leave())}>
            Cancel
          </button>
          <button className="btn">Save recipe</button>
        </div>
      </form>
      {/* Outside the form, because a form inside another form breaks both. */}
      {asking && (
        <Ask
          title="Discard your changes?"
          text="What you’ve typed since the last save will be lost."
          yes="Discard changes"
          onYes={leave}
          onClose={() => setAsking(false)}
        />
      )}
    </>
  );
}

function goTo(id: string) {
  const part = document.getElementById(id);
  part?.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
  part?.querySelector<HTMLElement>("input,textarea")?.focus({ preventScroll: true });
}

function PhotoField({ draft, onChange }: { draft: Draft; onChange: (img: string) => void }) {
  const [over, setOver] = useState(false);
  const [error, setError] = useState("");
  async function take(file?: File) {
    if (!file) return;
    setError("");
    setOver(true);
    try {
      onChange(await shrinkPhoto(file));
    } catch (e) {
      setError((e as Error).message);
    }
    setOver(false);
  }
  const drag = (on: boolean) => (e: DragEvent) => {
    e.preventDefault();
    setOver(on);
  };
  return (
    <div className="f">
      <span className="lb">Photo</span>
      <label
        className={over ? "drop over" : "drop"}
        id="drop"
        onDragOver={drag(true)}
        onDragLeave={drag(false)}
        onDrop={(e) => {
          drag(false)(e);
          void take(e.dataTransfer.files[0]);
        }}
      >
        {draft.img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoUrl(draft, true)} alt="Recipe photo" />
        ) : (
          <span>
            <Icon name="photo" />
            <b>Add a photo</b>
            <br />
            Drop one here or choose a file
          </span>
        )}
        <input
          type="file"
          id="f-img"
          accept="image/*"
          aria-label={draft.img ? "Replace photo" : "Add a photo"}
          onChange={(e) => {
            void take(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </label>
      {draft.img && (
        <button type="button" className="link" id="imgrm" onClick={() => onChange("")}>
          Remove photo
        </button>
      )}
      <span className="err" role="alert">
        {error}
      </span>
    </div>
  );
}
