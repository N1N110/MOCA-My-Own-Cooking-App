"use client";

import Link from "next/link";
import { useState } from "react";
import { CREDITS } from "@/lib/photo-credits";
import { SAMPLE } from "@/lib/sample-recipes";
import { restoreSamples } from "@/lib/store";
import { Ask, Dialog, shut, toast } from "./feedback";
import { Logo } from "./logo";

const TOOLS = [
  <g key="t0">
    <path d="M27 14h6v84h-6z" fill="var(--hi)" />
    <path d="M10 98h40a20 22 0 0 1-40 0z" fill="var(--hi)" />
    <path d="M30 120a20 22 0 0 0 20-22H38a14 20 0 0 1-8 22z" fill="#0002" />
  </g>,
  <g key="t1">
    <rect x="26" y="14" width="8" height="52" rx="4" fill="var(--act)" />
    <g fill="none" stroke="var(--on2)" strokeWidth="2.4">
      <path d="M30 66C8 92 10 132 30 136c20-4 22-44 0-70ZM30 66c-11 28-10 60 0 70 10-10 11-42 0-70ZM30 66v70" />
    </g>
  </g>,
  <g key="t2">
    <path d="M27 14h6v62h-6z" fill="var(--on2)" />
    <path d="M14 76h32l4 56H10z" fill="var(--on2)" />
    <path d="M20 86v36M30 86v36M40 86v36" stroke="var(--deep)" strokeWidth="4" strokeLinecap="round" />
  </g>,
  <g key="t3">
    <path d="M26 14h8v58h-8z" fill="var(--act)" />
    <circle cx="30" cy="108" r="38" fill="var(--act-h)" />
    <circle cx="30" cy="108" r="31" fill="var(--act)" />
    <path d="M12 95a24 24 0 0 1 20-11" stroke="#fff6" strokeWidth="3.500" fill="none" strokeLinecap="round" />
  </g>,
  <g key="t4">
    <path d="M27 14h6v70h-6z" fill="var(--surface)" />
    <ellipse cx="30" cy="106" rx="17" ry="26" fill="var(--surface)" />
    <ellipse cx="30" cy="108" rx="11" ry="18" fill="var(--act)" opacity=".45" />
  </g>,
  <g key="t5">
    <path d="M18 28a12 14 0 0 1 24 0" fill="none" stroke="var(--act)" strokeWidth="6" />
    <path d="M12 28h36l6 104H6z" fill="var(--on2)" />
    <g fill="var(--deep)">
      {[44, 60, 76, 92, 108].flatMap((y, j) =>
        [18, 27, 36].map((x) => <circle key={`${x}-${y}`} cx={x + (j % 2) * 3} cy={y} r="2.6" />),
      )}
    </g>
  </g>,
  <g key="t6">
    <path d="M27 14h6v56h-6z" fill="var(--hi)" />
    <path d="M12 70h36v50a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10z" fill="var(--hi)" />
    <path d="M12 70h8v60a10 10 0 0 1-8-10z" fill="#0002" />
  </g>,
  <g key="t7">
    <path d="M30 14 14 30l10 36h12l10-36z" fill="var(--act)" />
    <path d="M14 66h32v62q-16 10-32 0z" fill="var(--surface)" />
    <path d="M14 82h32M14 92h32" stroke="var(--hi)" strokeWidth="5" />
  </g>,
];

function Credits({ onClose }: { onClose: () => void }) {
  return (
    <Dialog onClose={onClose}>
      <div className="crd">
        <h2>Photo credits</h2>
        <p>
          From Wikimedia Commons. Each photo has been cropped, and the cropped copies keep the same licence.
          Other photos come from the public-domain collections Chowdown, based.cooking and Public Domain
          Recipes. Dishes marked Illustration were drawn for MOCA, and the map uses Natural Earth outlines.
        </p>
        <ul>
          {Object.entries(CREDITS).map(([img, [who, licence, licenceUrl, page]]) => (
            <li key={img}>
              <a className="link" href={page} target="_blank" rel="noopener">
                {SAMPLE.find((r) => r.img === img)?.title}
              </a>
              <span>
                {who},{" "}
                {licenceUrl ? (
                  <a href={licenceUrl} target="_blank" rel="noopener">
                    {licence}
                  </a>
                ) : (
                  licence
                )}
              </span>
            </li>
          ))}
        </ul>
        <button className="btn" onClick={shut}>
          Close
        </button>
      </div>
    </Dialog>
  );
}

// Kept short on purpose: where to go next, and the credits the photos need. Palettes live in the header only.
export function SiteFooter() {
  const [open, setOpen] = useState<"credits" | "restore" | null>(null);
  const close = () => setOpen(null);
  return (
    <footer id="foot" className="dark">
      <div className="bar7" />
      <div className="rail2" aria-hidden="true">
        {TOOLS.map((tool, i) => (
          <svg key={i} viewBox="-8 0 76 150">
            <path d="M30 0v14" stroke="var(--on2)" strokeWidth="3" fill="none" />
            {tool}
          </svg>
        ))}
      </div>
      <div className="wrap ft">
        <div>
          <Logo />
          <p className="h sign">Wash up later. Eat while it’s hot.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/cuisines">Cuisines</Link>
          <Link href="/recipes">Recipes</Link>
          <Link href="/saved">Saved</Link>
          <Link href="/recipes/new">Add a recipe</Link>
        </nav>
      </div>
      <div className="wrap fb">
        <p>What you add stays in this browser for now.</p>
        <div>
          <button className="link" onClick={() => setOpen("credits")}>
            Photo credits
          </button>
          <button className="link" onClick={() => setOpen("restore")}>
            Restore sample recipes
          </button>
        </div>
      </div>
      {open === "credits" && <Credits onClose={close} />}
      {open === "restore" && (
        <Ask
          title="Restore the sample recipes?"
          text="This replaces your recipes, photos, collections and saved list in this browser with the original samples."
          yes="Restore samples"
          onYes={() => {
            restoreSamples();
            toast("Sample recipes restored");
          }}
          onClose={close}
        />
      )}
    </footer>
  );
}
