"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useAccount } from "@/lib/account";
import { useMoca } from "@/lib/store";
import { createClient } from "@/lib/supabase/client";
import { ModePicker, ThemePicker } from "../appearance";
import { toast } from "../feedback";
import { Icon } from "../icon";
import { Field } from "./fields";

const MORE = [
  ["Help", "/help"],
  ["About MOCA", "/about"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Photo credits", "/credits"],
];

/** Who you are, what you have, and how MOCA looks. The look works without signing in. */
export function AccountPage() {
  const account = useAccount();
  const { recipes, favorites, collections } = useMoca();
  const router = useRouter();

  async function rename(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("me-n")).trim();
    const { error } = await createClient().auth.updateUser({ data: { name } });
    toast(error ? "Your name couldn’t be saved. Try again." : "Name saved");
  }
  async function signOut() {
    await createClient().auth.signOut();
    router.replace("/");
    router.refresh();
    toast("Signed out");
  }
  const facts: [string, number, string][] = [
    ["Recipes", recipes.length, "/recipes"],
    ["Saved", recipes.filter((r) => favorites.includes(r.id)).length, "/saved"],
    ["Collections", collections.length, "/saved"],
  ];
  return (
    <div className="wrap me-p">
      <h1>{account ? `Hi, ${account.name}` : "Your profile"}</h1>
      <div className="mg">
        <section className="sheet">
          {account ? (
            <>
              <h2>Your name</h2>
              <form key={account.name} onSubmit={rename} noValidate>
                <Field
                  id="me-n"
                  label="What should MOCA call you?"
                  maxLength={40}
                  defaultValue={account.name}
                  autoComplete="given-name"
                />
                <button className="btn">Save name</button>
              </form>
            </>
          ) : (
            <>
              <h2>You’re not signed in</h2>
              <p>What you add and choose is kept in this browser.</p>
              <div className="opt">
                <Link className="btn" href="/auth/login">
                  Sign in
                </Link>
                <Link className="btn ghost" href="/auth/sign-up">
                  Create account
                </Link>
              </div>
            </>
          )}
        </section>
        <section className="sheet">
          <h2>Your cookbook</h2>
          <dl className="facts">
            {facts.map(([label, n, href]) => (
              <div key={label}>
                <dt>
                  <Link className="inl" href={href}>
                    {label}
                  </Link>
                </dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
          <Link className="btn ghost" href="/recipes/new">
            <Icon name="plus" />
            Add a recipe
          </Link>
        </section>
        <section className="sheet wide" id="look">
          <h2>How MOCA looks</h2>
          <div className="look">
            <div>
              <h3>Appearance</h3>
              <ModePicker />
              <p>System follows your phone or computer.</p>
            </div>
            <div>
              <h3>Theme</h3>
              <ThemePicker />
            </div>
          </div>
        </section>
        <nav className="sheet wide more" aria-label="More about MOCA">
          {MORE.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
              <Icon name="right" />
            </Link>
          ))}
        </nav>
      </div>
      {account && (
        <button className="btn ghost" onClick={signOut}>
          Sign out
        </button>
      )}
    </div>
  );
}
