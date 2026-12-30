"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { hasEnvVars } from "@/lib/env";
import { calm } from "@/lib/motion";
import { photoUrl } from "@/lib/recipes";
import { useMoca } from "@/lib/store";
import { createClient } from "@/lib/supabase/client";
import { toast } from "../feedback";
import { Logo } from "../logo";
import { Plate } from "../recipe-bits";
import { Field, NotYet, PasswordField } from "./fields";

type Side = "signin" | "signup";
type Errors = Record<string, string>;
const PATH: Record<Side, string> = { signin: "/auth/login", signup: "/auth/sign-up" };
const NO_ACCOUNTS = "Accounts aren’t switched on yet, so nothing was sent.";

/** One full page holds both forms. The panel slides across and its plate rolls with it, uncovering the other form. */
export function AuthPage() {
  const side: Side = usePathname() === PATH.signup ? "signup" : "signin";
  const [resetting, setResetting] = useState(false);
  const { recipes } = useMoca();
  const page = useRef<HTMLDivElement>(null);
  const dish = recipes.find((r) => r.id === "jerk-chicken") ?? recipes.find((r) => r.img);

  // Put the cursor in the form that has just been uncovered, but not when the page first opens.
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    const field = side === "signup" ? "#up-name" : resetting ? "#re-mail" : "#in-mail";
    page.current?.querySelector<HTMLElement>(field)?.focus({ preventScroll: true });
  }, [side, resetting]);

  function go(to: Side, reset = false) {
    setResetting(reset);
    window.history.replaceState(null, "", PATH[to]);
    window.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" });
    moved.current = true;
  }
  return (
    <div className="au" id="au" data-k={side} ref={page}>
      <div className="aut">
        <Link className="logo" href="/" aria-label="MOCA, home">
          <Logo />
        </Link>
        <Link className="link" href="/">
          Keep browsing
        </Link>
      </div>
      <div className="seg2" role="group" aria-label="Sign in or create an account">
        <i />
        <button aria-pressed={side === "signin"} onClick={() => go("signin")}>
          Sign in
        </button>
        <button aria-pressed={side === "signup"} onClick={() => go("signup")}>
          Create account
        </button>
      </div>
      <section className="as asi" inert={side !== "signin"}>
        {resetting ? (
          <ResetForm onBack={() => go("signin")} />
        ) : (
          <SignInForm onForgot={() => go("signin", true)} />
        )}
      </section>
      <section className="as asu" inert={side !== "signup"}>
        <SignUpForm onHaveAccount={() => go("signin")} />
      </section>
      <aside className="ov dark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {dish && <img className="ovb" src={photoUrl(dish, true)} alt="" />}
        <div className="roll">{dish && <Plate recipe={dish} />}</div>
        <div className="say2 s-signin" inert={side !== "signin"}>
          <h2>New here?</h2>
          <p>Make a cookbook that’s yours, and keep every recipe private to you.</p>
          <button className="btn ghost" onClick={() => go("signup")}>
            Create an account
          </button>
        </div>
        <div className="say2 s-signup" inert={side !== "signup"}>
          <h2>Cooked here before?</h2>
          <p>Sign in and your recipes will be where you left them.</p>
          <button className="btn ghost" onClick={() => go("signin")}>
            Sign in
          </button>
        </div>
      </aside>
    </div>
  );
}

/** Checks the fields, then runs `send`. `send` returns a message when something went wrong. */
function useAuthForm(send: (value: (name: string) => string) => Promise<string | void>) {
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? "");
    const found: Errors = {};
    for (const name of data.keys()) {
      const v = value(name);
      if (name.endsWith("-name") && !v.trim()) found[name] = "Tell us what to call you.";
      if (name.endsWith("-mail") && !/^\S+@\S+\.\S+$/.test(v.trim()))
        found[name] = "Enter an email address, such as name@example.com.";
      if (name.endsWith("-pass") && !v) found[name] = "Enter a password.";
      else if (name === "up-pass" && v.length < 8) found[name] = "Use at least 8 characters.";
    }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.querySelector<HTMLElement>(`#${first}`)?.focus();
    if (!hasEnvVars) return setErrors({ form: NO_ACCOUNTS });
    setBusy(true);
    const problem = await send(value).catch(
      () => "MOCA couldn’t reach the server. Check your connection and try again.",
    );
    setBusy(false);
    if (problem) setErrors({ form: problem });
  }
  return {
    errors,
    busy,
    submit,
    formError: (
      <span className="err" role="alert">
        {errors.form}
      </span>
    ),
  };
}

const mail = { type: "email", inputMode: "email", maxLength: 120, autoComplete: "email" } as const;

function SignInForm({ onForgot }: { onForgot: () => void }) {
  const router = useRouter();
  const { errors, busy, submit, formError } = useAuthForm(async (v) => {
    const { error } = await createClient().auth.signInWithPassword({
      email: v("in-mail").trim(),
      password: v("in-pass"),
    });
    if (error)
      return error.code === "email_not_confirmed"
        ? "Confirm your email first. The link is in your inbox."
        : "That email and password don’t match an account.";
    router.replace("/");
    router.refresh();
    toast("Signed in");
  });
  return (
    <form onSubmit={submit} noValidate>
      <h1>Welcome back</h1>
      <p>Sign in to find your recipes on any device.</p>
      <Field id="in-mail" label="Email" {...mail} error={errors["in-mail"]} />
      <PasswordField id="in-pass" autoComplete="current-password" error={errors["in-pass"]} />
      {formError}
      <button className="btn" disabled={busy}>
        {busy ? "Signing in" : "Sign in"}
      </button>
      <button type="button" className="link" onClick={onForgot}>
        Forgot your password?
      </button>
      {!hasEnvVars && <NotYet />}
    </form>
  );
}

function SignUpForm({ onHaveAccount }: { onHaveAccount: () => void }) {
  const [sent, setSent] = useState(false);
  const router = useRouter();
  const { errors, busy, submit, formError } = useAuthForm(async (v) => {
    const { data, error } = await createClient().auth.signUp({
      email: v("up-mail").trim(),
      password: v("up-pass"),
      options: { data: { name: v("up-name").trim() }, emailRedirectTo: `${location.origin}/` },
    });
    if (error) return error.message;
    if (!data.session) return setSent(true); // Supabase is waiting for the email to be confirmed
    router.replace("/");
    router.refresh();
  });
  if (sent)
    return (
      <CheckEmail text="Open the link we sent to finish creating your account." onBack={onHaveAccount} />
    );
  return (
    <form onSubmit={submit} noValidate>
      <h1>Start your cookbook</h1>
      <p>Your recipes stay private to you.</p>
      <Field
        id="up-name"
        label="Your name"
        type="text"
        maxLength={40}
        autoComplete="given-name"
        error={errors["up-name"]}
      />
      <Field id="up-mail" label="Email" {...mail} error={errors["up-mail"]} />
      <PasswordField id="up-pass" hint autoComplete="new-password" error={errors["up-pass"]} />
      {formError}
      <button className="btn" disabled={busy}>
        {busy ? "Creating your account" : "Create account"}
      </button>
      {!hasEnvVars && <NotYet />}
    </form>
  );
}

function ResetForm({ onBack }: { onBack: () => void }) {
  const [sent, setSent] = useState(false);
  const { errors, busy, submit, formError } = useAuthForm(async (v) => {
    const { error } = await createClient().auth.resetPasswordForEmail(v("re-mail").trim(), {
      redirectTo: `${location.origin}/auth/update-password`,
    });
    if (error) return error.message;
    setSent(true);
  });
  if (sent)
    return (
      <CheckEmail
        text="If that address has an account, a link to choose a new password is on its way."
        onBack={onBack}
      />
    );
  return (
    <form onSubmit={submit} noValidate>
      <h1>Reset your password</h1>
      <p>Enter your email and we’ll send a link to choose a new one.</p>
      <Field id="re-mail" label="Email" {...mail} error={errors["re-mail"]} />
      {formError}
      <button className="btn" disabled={busy}>
        {busy ? "Sending" : "Send reset link"}
      </button>
      <button type="button" className="link" onClick={onBack}>
        Back to sign in
      </button>
      {!hasEnvVars && <NotYet />}
    </form>
  );
}

function CheckEmail({ text, onBack }: { text: string; onBack: () => void }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h1>Check your email</h1>
      <p role="status">{text}</p>
      <button type="button" className="btn" onClick={onBack}>
        Back to sign in
      </button>
    </form>
  );
}
