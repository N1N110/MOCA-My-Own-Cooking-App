"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { hasEnvVars } from "@/lib/env";
import { createClient } from "@/lib/supabase/client";
import { toast } from "../feedback";
import { NotYet, PasswordField } from "./fields";

/** Where the link in the reset email leads. */
export function UpdatePassword() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("new-pass"));
    if (password.length < 8) return setError("Use at least 8 characters.");
    if (!hasEnvVars) return setError("Accounts aren’t switched on yet, so nothing was sent.");
    setBusy(true);
    const { error: problem } = await createClient().auth.updateUser({ password });
    setBusy(false);
    if (problem) return setError(problem.message);
    toast("Password changed");
    router.replace("/");
  }
  return (
    <div className="wrap me-p">
      <h1>Choose a new password</h1>
      {!hasEnvVars && <NotYet />}
      <section className="sheet">
        <form onSubmit={save} noValidate>
          <PasswordField id="new-pass" label="New password" hint autoComplete="new-password" error={error} />
          <button className="btn" disabled={busy}>
            Save password
          </button>
        </form>
      </section>
    </div>
  );
}
