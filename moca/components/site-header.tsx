"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PALETTES } from "@/lib/palettes";
import { update, useMoca, useReady } from "@/lib/store";
import { calm } from "@/lib/motion";
import { useAccount } from "@/lib/account";
import { Icon } from "./icon";
import { Logo } from "./logo";

const section = (path: string) =>
  path === "/" ? "/" : path === "/recipes/new" ? "/recipes/new" : `/${path.split("/")[1]}`;

function Palettes() {
  const { palette } = useMoca();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      box.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div className="pm" ref={box}>
      <button
        className="ib"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="palpop"
        aria-label="Colour palette"
      >
        <Icon name="palette" />
      </button>
      <div className="palpop" id="palpop" role="group" aria-label="Colour palette" hidden={!open}>
        {PALETTES.map((p) => (
          <button
            key={p.id}
            className="pb"
            data-f={p.face}
            aria-pressed={palette === p.id}
            onClick={() => update({ palette: p.id })}
          >
            <span className="sw" aria-hidden="true">
              {p.dots.map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </span>
            <span>{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

const watchDark = (f: () => void) => {
  const m = matchMedia("(prefers-color-scheme:dark)");
  m.addEventListener("change", f);
  return () => m.removeEventListener("change", f);
};

const MODES = [
  ["light", "sun", "Light mode"],
  ["dark", "moon", "Dark mode"],
  ["system", "system", "System mode, same as your device"],
] as const;

function Modes() {
  const { mode, palette } = useMoca();
  const ready = useReady();
  const systemDark = useSyncExternalStore(
    watchDark,
    () => matchMedia("(prefers-color-scheme:dark)").matches,
    () => false,
  );
  const drawn = useRef("");
  useEffect(() => {
    const paint = () => window.mocaPaint?.(palette, mode);
    const look = `${palette} ${mode} ${systemDark}`;
    // Colors melt into each other when someone changes them, but not when the page first opens.
    if (ready && drawn.current && drawn.current !== look && document.startViewTransition && !calm()) {
      const root = document.documentElement;
      root.classList.add("repaint");
      document.startViewTransition(paint).finished.finally(() => root.classList.remove("repaint"));
    } else paint();
    if (ready) drawn.current = look;
  }, [palette, mode, systemDark, ready]);
  return (
    <div className="modes" role="group" aria-label="Appearance">
      {MODES.map(([m, icon, label]) => (
        <button
          key={m}
          onClick={() => update({ mode: m })}
          aria-pressed={ready && mode === m}
          aria-label={label}
          title={label}
        >
          <Icon name={icon} />
        </button>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const path = usePathname();
  const at = section(path);
  const router = useRouter();
  const account = useAccount();
  // On the Recipes page this jumps to the search box. Anywhere else it opens that page with the box ready.
  function find() {
    if (path === "/recipes") document.getElementById("lq")?.focus();
    else router.push("/recipes?find=1");
  }
  const cur = (href: string) => (at === href ? "page" : undefined);
  return (
    <header id="top">
      <div className="wrap dark">
        <Link className="logo" href="/" aria-label="MOCA, home">
          <Logo />
        </Link>
        <nav aria-label="Main">
          <Link href="/" aria-current={cur("/")}>
            Home
          </Link>
          <Link href="/cuisines" aria-current={cur("/cuisines")}>
            Cuisines
          </Link>
          <Link href="/recipes" aria-current={cur("/recipes")}>
            Recipes
          </Link>
          <Link href="/saved" aria-current={cur("/saved")}>
            Saved
          </Link>
        </nav>
        <button className="ib" onClick={find} aria-label="Search recipes">
          <Icon name="search" />
        </button>
        <Palettes />
        <Modes />
        <Link
          className="ib me"
          href={account ? "/account" : "/auth/login"}
          aria-label={account ? "Your account" : "Sign in"}
          aria-current={at === "/account" || at === "/auth" ? "page" : undefined}
        >
          {account ? <b>{account.name[0]?.toUpperCase()}</b> : <Icon name="user" />}
        </Link>
        <Link className="btn" href="/recipes/new">
          <Icon name="plus" />
          <span>New recipe</span>
        </Link>
      </div>
    </header>
  );
}

/** The bar at the bottom of the screen on phones. */
export function TabBar() {
  const at = section(usePathname());
  return (
    <nav id="tabs" aria-label="Main">
      {[
        ["/", "Home", "home"],
        ["/cuisines", "Cuisines", "globe"],
        ["/recipes", "Recipes", "book"],
        ["/saved", "Saved", "heart"],
        ["/recipes/new", "New", "plus"],
      ].map(([href, label, icon]) => (
        <Link
          key={href}
          href={href}
          className={label.toLowerCase()}
          aria-current={at === href ? "page" : undefined}
        >
          <Icon name={icon} />
          {label}
        </Link>
      ))}
    </nav>
  );
}
