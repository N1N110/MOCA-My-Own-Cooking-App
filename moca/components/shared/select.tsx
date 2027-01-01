"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "./icon";

export function Select({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id?: string;
  label?: string;
  value: string;
  options: [value: string, text: string][];
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [place, setPlace] = useState("");
  const root = useRef<HTMLSpanElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const uid = useId();
  const chosen = Math.max(
    0,
    options.findIndex(([v]) => v === value),
  );

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("pointerdown", away, true);
    return () => removeEventListener("pointerdown", away, true);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function show(at = chosen) {
    const box = root.current!.getBoundingClientRect();
    const height = Math.min(options.length * 46 + 20, 340);
    const up = box.bottom + height > innerHeight - 90 && box.top - height > 90;
    const end = box.left + 230 > innerWidth;
    setPlace(`${up ? "up" : ""}${end ? " end" : ""}`);
    setActive(at);
    setOpen(true);
  }
  function pick(i: number) {
    setOpen(false);
    if (options[i][0] !== value) onChange(options[i][0]);
  }
  function find(key: string) {
    const now = Date.now();
    typed.current = {
      text: (now - typed.current.at < 700 ? typed.current.text : "") + key.toLowerCase(),
      at: now,
    };
    return options.findIndex(([, t]) => t.toLowerCase().startsWith(typed.current.text));
  }
  function onKeyDown(e: KeyboardEvent) {
    const last = options.length - 1;
    const to = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: last }[e.key];
    if (e.key === "Tab") return setOpen(false);
    if (e.key === "Escape" && open) {
      e.preventDefault();
      return setOpen(false);
    }
    if (e.key === "Enter" || (e.key === " " && Date.now() - typed.current.at > 700)) {
      e.preventDefault();
      return open ? pick(active) : show();
    }
    if (to !== undefined) {
      e.preventDefault();
      return open ? setActive(Math.min(last, Math.max(0, to))) : show();
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const i = find(e.key);
      if (i >= 0) return open ? setActive(i) : show(i);
    }
  }

  return (
    <span className="sel" ref={root}>
      <button
        type="button"
        id={id}
        className="selb"
        role="combobox"
        aria-label={label && `${label}: ${options[chosen]?.[1]}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${uid}list` : undefined}
        aria-activedescendant={open ? `${uid}${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        {options[chosen]?.[1]}
      </button>
      {open && (
        <ul className={`opts ${place}`} id={`${uid}list`} role="listbox" aria-label={label} ref={list}>
          {options.map(([v, text], i) => (
            <li
              key={v}
              id={`${uid}${i}`}
              role="option"
              aria-selected={i === chosen}
              className={i === active ? "at" : undefined}
              onPointerMove={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => pick(i)}
            >
              {text}
              {i === chosen && <Icon name="heart" />}
            </li>
          ))}
        </ul>
      )}
    </span>
  );
}
