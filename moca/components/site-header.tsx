"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAccount } from "@/lib/account";
import { Icon } from "./icon";
import { Logo } from "./logo";

const section = (path: string) =>
  path === "/" ? "/" : path === "/recipes/new" ? "/recipes/new" : `/${path.split("/")[1]}`;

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
        <Link
          className="ib me"
          href="/account"
          aria-label="Your profile"
          aria-current={at === "/account" ? "page" : undefined}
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
        ["/account", "Profile", "user"],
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
