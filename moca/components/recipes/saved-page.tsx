"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useFlow } from "@/lib/flow";
import { newest } from "@/lib/recipes";
import { yieldText } from "@/lib/scale";
import { setCollections, update, useMoca } from "@/lib/store";
import type { Collection, Recipe } from "@/lib/types";
import { Ask, toast } from "../feedback";
import { FromAddress } from "../from-address";
import { Icon } from "../icon";
import { Empty, FavoriteButton, Level, Plate, RecipeRow, TotalTime, useServings } from "../recipe-bits";
import { NameCollection } from "./collections";

const dishes = (n: number) => `${n} ${n === 1 ? "dish" : "dishes"}`;
const open = (id: string) => window.history.replaceState(null, "", id ? `/saved?c=${id}` : "/saved");

const FromUrl = () => <SavedPage id={useSearchParams().get("c") ?? ""} />;

export function SavedFromUrl() {
  return (
    <FromAddress plain={<SavedPage id="" />}>
      <FromUrl />
    </FromAddress>
  );
}

function SavedPage({ id }: { id: string }) {
  const { recipes, favorites, collections, savedView } = useMoca();
  const [asking, setAsking] = useState<"new" | "rename" | "delete" | null>(null);
  const inside = (c: Collection) => c.ids.flatMap((x) => recipes.find((r) => r.id === x) ?? []);
  const c = collections.find((x) => x.id === id);
  const favs = newest(recipes).filter((r) => favorites.includes(r.id));
  const list = c ? inside(c) : favs;
  const close = () => setAsking(null);
  const rows = savedView === "list" && list.length > 0;
  const shown = useFlow<HTMLDivElement>(`${savedView} ${c?.id} ${list.map((r) => r.id).join()}`);

  function takeOut(from: Collection, r: Recipe) {
    const at = from.ids.indexOf(r.id);
    const change = (f: (ids: string[]) => string[]) =>
      setCollections((all) => all.map((x) => (x.id === from.id ? { ...x, ids: f(x.ids) } : x)));
    change((ids) => ids.filter((x) => x !== r.id));
    toast(`Taken out of ${from.name}`, "Undo", () =>
      change((ids) => (ids.includes(r.id) ? ids : ids.toSpliced(at, 0, r.id))),
    );
  }
  function remove(gone: Collection) {
    const at = collections.indexOf(gone);
    setCollections((all) => all.filter((x) => x.id !== gone.id));
    open("");
    toast("Collection deleted", "Undo", () => setCollections((all) => all.toSpliced(at, 0, gone)), 9000);
  }
  return (
    <>
      <section className="svh">
        <div className="wrap">
          <h1>Saved</h1>
          <p>The dishes you’d cook again, and the collections you sort them into.</p>
          <div className="shelf" role="group" aria-label="Collections">
            <button aria-pressed={!c} onClick={() => open("")}>
              <b>All saved</b>
              <span>{dishes(favs.length)}</span>
            </button>
            {collections.map((x) => (
              <button key={x.id} aria-pressed={c === x} onClick={() => open(x.id)}>
                <b>{x.name}</b>
                <span>{dishes(inside(x).length)}</span>
              </button>
            ))}
            <button className="add" onClick={() => setAsking("new")}>
              <Icon name="plus" />
              <b>New collection</b>
            </button>
          </div>
          {c && (
            <div className="colh">
              <h2>{c.name}</h2>
              <div className="acts">
                <button className="link" onClick={() => setAsking("rename")}>
                  <Icon name="edit" />
                  Rename
                </button>
                <button className="link" onClick={() => setAsking("delete")}>
                  <Icon name="trash" />
                  Delete
                </button>
              </div>
            </div>
          )}
          {list.length > 0 && (
            <div className="svt">
              <span className="count" role="status">
                {dishes(list.length)}
              </span>
              <span className="seg" role="group" aria-label="Layout">
                <button
                  aria-pressed={!rows}
                  aria-label="Cards"
                  onClick={() => update({ savedView: "cards" })}
                >
                  <Icon name="grid" />
                </button>
                <button aria-pressed={rows} aria-label="List" onClick={() => update({ savedView: "list" })}>
                  <Icon name="list" />
                </button>
              </span>
            </div>
          )}
        </div>
      </section>
      <div className={rows ? "wrap" : "wrap svb"} key={rows ? "list" : "cards"}>
        <div className={rows ? "rows" : "svc"} ref={shown}>
          {list.map((r) => {
            const Row = rows ? SavedLine : SavedRow;
            return <Row key={r.id} recipe={r} collection={c} onTakeOut={c && (() => takeOut(c, r))} />;
          })}
        </div>
        {!list.length &&
          (c ? (
            <Empty
              icon="book"
              title="Nothing in here yet"
              text="Open a recipe and choose Collections to add it."
            >
              <Link className="btn" href="/recipes">
                Browse recipes
              </Link>
            </Empty>
          ) : (
            <Empty
              icon="heart"
              title="Nothing saved yet"
              text="Tap the heart on a recipe to keep it here for next time."
            >
              <Link className="btn" href="/recipes">
                Browse recipes
              </Link>
            </Empty>
          ))}
      </div>
      {asking === "new" && <NameCollection onDone={open} onClose={close} />}
      {asking === "rename" && c && <NameCollection rename={c} onClose={close} />}
      {asking === "delete" && c && (
        <Ask
          title="Delete this collection?"
          text={`${c.name} will go, but its recipes stay in your cookbook.`}
          yes="Delete collection"
          onYes={() => remove(c)}
          onClose={close}
        />
      )}
    </>
  );
}

type Saved = { recipe: Recipe; collection?: Collection; onTakeOut?: () => void };

function Actions({ recipe: r, collection, onTakeOut }: Saved) {
  return (
    <div className="svgo">
      <Link className="btn" href={`/recipes/${r.id}/cook`}>
        <Icon name="play" />
        Start cooking
      </Link>
      {onTakeOut && (
        <button
          className="link"
          onClick={onTakeOut}
          aria-label={`Take ${r.title} out of ${collection?.name}`}
        >
          Take out
        </button>
      )}
    </div>
  );
}

const SavedLine = (saved: Saved) => (
  <RecipeRow recipe={saved.recipe}>
    <Actions {...saved} />
  </RecipeRow>
);

function SavedRow(saved: Saved) {
  const { recipe: r } = saved;
  const { n } = useServings(r);
  return (
    <article className="sv">
      <Plate recipe={r} />
      <div className="tx">
        <h2>
          <Link href={`/recipes/${r.id}`}>{r.title}</Link>
        </h2>
        <div className="meta">
          <TotalTime recipe={r} />
          <Level n={r.level} />
          <span>{yieldText(n, r.unit)}</span>
        </div>
        <p>{r.desc}</p>
        <Actions {...saved} />
      </div>
      <FavoriteButton recipe={r} />
    </article>
  );
}
