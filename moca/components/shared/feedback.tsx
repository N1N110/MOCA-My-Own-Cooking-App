"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";

type Toast = { text: string; label?: string; action?: () => unknown; ms: number; n: number };
let show: ((t: Toast) => void) | null = null;
let count = 0;

export function toast(text: string, label?: string, action?: () => unknown, ms = 5000) {
  show?.({ text, label, action, ms, n: ++count });
}

export function Toaster() {
  const [t, setT] = useState<Toast | null>(null);
  useEffect(() => {
    show = setT;
    return () => {
      show = null;
    };
  }, []);
  useEffect(() => {
    if (!t) return;
    const id = setTimeout(() => setT(null), t.ms);
    return () => clearTimeout(id);
  }, [t]);
  return (
    <div id="toast" role="status" aria-live="polite">
      {t && (
        <div>
          <span>{t.text}</span>
          {t.label && (
            <button
              onClick={() => {
                setT(null);
                t.action?.();
              }}
            >
              {t.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Dialog({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog id="dlg" ref={ref} onClose={onClose}>
      {children}
    </dialog>
  );
}

const shut = (e: MouseEvent<HTMLElement>) => e.currentTarget.closest("dialog")?.close();

export function Ask({
  title,
  text,
  yes,
  onYes,
  onClose,
  children,
}: {
  title: string;
  text?: string;
  yes: string;
  onYes: (form: HTMLFormElement) => boolean | void;
  onClose: () => void;
  children?: ReactNode;
}) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dialog = e.currentTarget.closest("dialog");
    if (onYes(e.currentTarget) === false) return;
    dialog?.close();
    onClose();
  }
  return (
    <Dialog onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        {children}
        <div className="pair">
          <button type="button" className="btn ghost" onClick={shut}>
            Cancel
          </button>
          <button className="btn">{yes}</button>
        </div>
      </form>
    </Dialog>
  );
}
