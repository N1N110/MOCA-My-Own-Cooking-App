"use client";

import { useState, type ComponentProps } from "react";

export function Field({
  id,
  label,
  error,
  ...input
}: { id: string; label: string; error?: string } & ComponentProps<"input">) {
  return (
    <div className="f">
      <label htmlFor={id}>{label}</label>
      <input
        className="in"
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-e`}
        {...input}
      />
      <span className="err" id={`${id}-e`} role="alert">
        {error}
      </span>
    </div>
  );
}

export function PasswordField({
  id,
  label = "Password",
  hint,
  error,
  autoComplete,
}: {
  id: string;
  label?: string;
  hint?: boolean;
  error?: string;
  autoComplete: string;
}) {
  const [shown, setShown] = useState(false);
  return (
    <div className="f">
      <label htmlFor={id}>{label}</label>
      <span className="pw">
        <input
          className="in"
          id={id}
          name={id}
          type={shown ? "text" : "password"}
          autoComplete={autoComplete}
          maxLength={80}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-e${hint ? ` ${id}-h` : ""}`}
        />
        <button type="button" className="link" aria-pressed={shown} onClick={() => setShown(!shown)}>
          {shown ? "Hide" : "Show"}
        </button>
      </span>
      {hint && <span id={`${id}-h`}>At least 8 characters.</span>}
      <span className="err" id={`${id}-e`} role="alert">
        {error}
      </span>
    </div>
  );
}

/** Shown until Supabase is connected, so nobody types a real password into a form that goes nowhere. */
export function NotYet() {
  return (
    <p className="pre">
      <b>Accounts aren’t switched on yet.</b> Nothing you type here is sent or kept, so please don’t use a
      real password.
    </p>
  );
}
