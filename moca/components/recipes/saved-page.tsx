"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useFlow } from "@/lib/flow";
import { newest } from "@/lib/recipes";
import { yieldText } from "@/lib/scale";
import { setCollections, update, useMoca } from "@/lib/store";
import type { Collection, Recipe } from "@/lib/types";
import { Ask, toast } from "../feedback";
import { FromAddress } from "../from-address";
import { Icon } from "../icon";
import {
  Empty,
  FavoriteButton,
  Level,
  Photo,
  RecipeRow,
  TotalTime,
  Travels,
  useServings,
} from "../recipe-bits";
import { NameCollection } from "./collections";

const dishes = (n: number) => `${n} ${n === 1 ? "dish" : "dishes"}`;
const FromUrl = () => <SavedPage id={useSearchParams().get("c") ?? ""} />;

export function SavedFromUrl() {
  return (
    <FromAddress plain={<SavedPage id="" />}>
      <FromUrl />
    </FromAddress>
  );
}

function SavedPage({ id: address }: { id: string }) {
  const [id, setId] = useState(address);
  // Follow the address when a link changes it. After a press it runs a moment behind, so wait until it has caught up.
  useEffect(() => {
    if ((new URLSearchParams(window.location.search).get("c") ?? "") === address) setId(address);
  }, [address]);
  const { recipes, favorites, collections, savedView } = useMoca();
  const [asking, setAsking] = useState<"new" | "rename" | "delete" | null>(null);
  const inside = (c: Collection) => c.ids.flatMap((x) => recipes.find((r) => r.id === x) ?? []);
  const c = collections.find((x) => x.id === id);
  const favs = newest(recipes).filter((r) => favorites.includes(r.id));
  const list = c ? inside(c) : favs;
  const close = () => setAsking(null);
  const open = (to: string) => {
    setId(to);
    window.history.replaceState(null, "", to ? `/saved?c=${to}` : "/saved");
  };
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
          <div className="svt">
            <div>
              <h1>Saved</h1>
              <p role="status">
                {c
                  ? `${dishes(list.length)} in ${c.name}.`
                  : favs.length
                    ? `${dishes(favs.length)} you’d cook again.`
                    : "The dishes you’d cook again, all in one place."}
              </p>
            </div>
            {list.length > 0 && (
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
            )}
          </div>
          <div className="shelf" role="group" aria-label="Collections">
            <button aria-pressed={!c} onClick={() => open("")}>
              <b>All saved</b>
              <span aria-label={dishes(favs.length)}>{favs.length}</span>
            </button>
            {collections.map((x) => (
              <button key={x.id} aria-pressed={c === x} onClick={() => open(x.id)}>
                <b>{x.name}</b>
                <span aria-label={dishes(inside(x).length)}>{inside(x).length}</span>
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
        </div>
      </section>
      <div className={rows ? "wrap" : "wrap svb"} key={rows ? "list" : "cards"}>
        <div className={rows ? "rows" : "svc"} ref={shown}>
          {list.map((r) => {
            const Row = rows ? SavedLine : SavedCard;
            return <Row key={r.id} recipe={r} collection={c} onTakeOut={c && (() => takeOut(c, r))} />;
          })}
          {!rows && !c && list.length > 0 && (
            <Link className="more" href="/recipes">
              <Icon name="heart" />
              Find another dish to save
            </Link>
          )}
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

/** A photo on top, everything about the dish on its own solid panel below it. */
function SavedCard(saved: Saved) {
  const { recipe: r } = saved;
  const { n } = useServings(r);
  return (
    <article className="card gc svd">
      <Travels recipe={r}>
        <Photo recipe={r} wide="(max-width: 760px) 92vw, 400px" />
      </Travels>
      <div className="tx">
        <h3>
          <Link href={`/recipes/${r.id}`}>{r.title}</Link>
        </h3>
        <div className="meta">
          <TotalTime recipe={r} />
          <Level n={r.level} />
          <span>{yieldText(n, r.unit)}</span>
        </div>
        <Actions {...saved} />
      </div>
      <FavoriteButton recipe={r} />
    </article>
  );
}
