"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useAccount } from "@/lib/account";
import { matches, timeText } from "@/lib/recipes";
import { useMoca, useReady } from "@/lib/store";
import { Icon } from "@/components/shared/icon";
import { Photo } from "@/components/shared/recipe-bits";

function greeting() {
  const h = new Date().getHours();
  return h < 5 || h >= 18 ? "Good evening" : h < 12 ? "Good morning" : "Good afternoon";
}

export function Greeting() {
  const ready = useReady();
  const account = useAccount();
  const { recipes } = useMoca();
  const router = useRouter();
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const q = text.trim();
  const hits = q ? recipes.filter((r) => matches(r, q)).slice(0, 4) : [];

  useEffect(() => {
    const away = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", away);
    return () => document.removeEventListener("click", away);
  }, []);

  function search(e: FormEvent) {
    e.preventDefault();
    router.push(q ? `/recipes?q=${encodeURIComponent(q)}` : "/recipes");
  }
  return (
    <section className="greet dark">
      <div className="wrap">
        <div>
          <h1>{ready && `${greeting()}${account ? `, ${account.name}` : ""}. `}What’s cooking?</h1>
          <p>Your recipes, scaled to the people at the table and laid out one step at a time.</p>
        </div>
        <div
          className="seek"
          ref={box}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
        >
          <form onSubmit={search} role="search">
            <Icon name="search" />
            <input
              id="seek"
              type="search"
              placeholder="Try coconut, Mexican or eggs"
              aria-label="Search your recipes"
              autoComplete="off"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setOpen(true);
              }}
            />
            <button className="btn">Search</button>
          </form>
          <div id="hits">
            {open && q && (
              <div className="hits">
                {hits.map((r) => (
                  <Link key={r.id} href={`/recipes/${r.id}`}>
                    <Photo recipe={r} />
                    <span>{r.title}</span>
                    <span>{timeText(r)}</span>
                  </Link>
                ))}
                {!hits.length && <p>No recipes use “{q}”.</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
