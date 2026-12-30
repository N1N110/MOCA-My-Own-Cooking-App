"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useAccount } from "@/lib/account";
import { useMoca } from "@/lib/store";
import { createClient } from "@/lib/supabase/client";
import { toast } from "../feedback";
import { Field } from "./fields";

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
      <h1>Your account</h1>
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
              <p>What you add is kept in this browser.</p>
              <Link className="btn" href="/auth/login">
                Sign in
              </Link>
            </>
          )}
        </section>
        <section className="sheet">
          <h2>Your cookbook</h2>
          <dl className="facts">
            {facts.map(([label, n, href]) => (
              <div key={label}>
                <dt>
                  <Link className="link" href={href}>
                    {label}
                  </Link>
                </dt>
                <dd>{n}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      {account && (
        <button className="btn ghost" onClick={signOut}>
          Sign out
        </button>
      )}
    </div>
  );
}
