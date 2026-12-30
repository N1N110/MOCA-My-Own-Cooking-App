"use client";

import { useState } from "react";
import { getState, nameProblem, setCollections, uid, useMoca } from "@/lib/store";
import type { Recipe } from "@/lib/types";
import { Ask, toast } from "../feedback";

function NameField({
  label = "Name",
  value = "",
  placeholder,
  error,
}: {
  label?: string;
  value?: string;
  placeholder?: string;
  error: string;
}) {
  return (
    <div className="f">
      <label htmlFor="cn">{label}</label>
      <input
        className="in"
        id="cn"
        name="name"
        maxLength={40}
        defaultValue={value}
        placeholder={placeholder}
        autoComplete="off"
        aria-invalid={error ? true : undefined}
        aria-describedby="cn-e"
      />
      <span className="err" id="cn-e">
        {error}
      </span>
    </div>
  );
}
const typed = (form: HTMLFormElement) => String(new FormData(form).get("name")).trim();

/** One dialog for a new collection and for renaming one. */
export function NameCollection({
  rename,
  onDone,
  onClose,
}: {
  rename?: { id: string; name: string };
  onDone?: (id: string) => void;
  onClose: () => void;
}) {
  const [error, setError] = useState("");
  function save(form: HTMLFormElement) {
    const name = typed(form);
    const problem = nameProblem(name, rename?.id);
    if (problem) {
      setError(problem);
      form.querySelector("input")?.focus();
      return false;
    }
    const id = rename?.id ?? uid();
    setCollections((list) =>
      rename ? list.map((c) => (c.id === id ? { ...c, name } : c)) : [...list, { id, name, ids: [] }],
    );
    onDone?.(id);
  }
  return (
    <Ask
      title={rename ? "Rename this collection" : "New collection"}
      yes={rename ? "Save name" : "Create collection"}
      onYes={save}
      onClose={onClose}
    >
      <NameField value={rename?.name} placeholder="Sunday cooking" error={error} />
    </Ask>
  );
}

/** Tick the collections a recipe belongs in, or start a new one with it. */
export function PickCollections({ recipe: r, onClose }: { recipe: Recipe; onClose: () => void }) {
  const { collections } = useMoca();
  const [error, setError] = useState("");
  function save(form: HTMLFormElement) {
    const name = typed(form);
    const problem = name ? nameProblem(name) : "";
    if (problem) {
      setError(problem);
      form.querySelector<HTMLInputElement>("#cn")?.focus();
      return false;
    }
    const ticked = new FormData(form).getAll("in");
    setCollections((list) => [
      ...list.map((c) => {
        const want = ticked.includes(c.id);
        if (want === c.ids.includes(r.id)) return c;
        return { ...c, ids: want ? [...c.ids, r.id] : c.ids.filter((x) => x !== r.id) };
      }),
      ...(name ? [{ id: uid(), name, ids: [r.id] }] : []),
    ]);
    const n = getState().collections.filter((c) => c.ids.includes(r.id)).length;
    toast(n ? `In ${n} ${n === 1 ? "collection" : "collections"}` : "Not in any collection");
  }
  return (
    <Ask title="Add to collections" yes="Done" onYes={save} onClose={onClose}>
      <div className="cks">
        {collections.map((c) => (
          <label key={c.id}>
            <input type="checkbox" name="in" value={c.id} defaultChecked={c.ids.includes(r.id)} />
            {c.name}
          </label>
        ))}
      </div>
      <NameField label="Or start a new one" error={error} />
    </Ask>
  );
}
