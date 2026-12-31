import type { ReactNode } from "react";

/** The quiet pages behind the footer: a title that stays in view, and one readable column beside it. */
export function InfoPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <article className="wrap ip">
      <header>
        <h1>{title}</h1>
        <p>{intro}</p>
        {updated && <p className="when">Last updated {updated}</p>}
      </header>
      <div className="sheet">{children}</div>
    </article>
  );
}
