import type { ReactNode } from "react";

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
