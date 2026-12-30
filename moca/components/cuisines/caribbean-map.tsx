"use client";

import { useState, type MouseEvent } from "react";
import { MAP } from "@/lib/caribbean-map";
import { cuisineById, newest } from "@/lib/recipes";
import type { Recipe } from "@/lib/types";
import { MiniRecipe } from "../recipe-bits";

const REACH = 24;

/** Choose an island, see its dishes. The names below the map do the same job for keyboards and screen readers. */
export function CaribbeanMap({ recipes, start }: { recipes: Recipe[]; start: string }) {
  const islands = cuisineById("caribbean")!.from.filter(
    (c) => MAP.pts[c] && recipes.some((r) => r.from === c),
  );
  const [picked, setPicked] = useState(start || "Jamaica");
  const isle = islands.includes(picked) ? picked : islands[0];
  if (!isle) return null;

  /** Small islands sit close together, so the nearest pin wins, and then the land that was pressed. */
  function press(e: MouseEvent<SVGSVGElement>) {
    const matrix = e.currentTarget.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const [near] = islands
      .map((c) => ({ c, far: Math.hypot(MAP.pts[c][0] - p.x, MAP.pts[c][1] - p.y) }))
      .sort((a, b) => a.far - b.far);
    const land = (e.target as Element).getAttribute("data-isle");
    if (near.far <= REACH) setPicked(near.c);
    else if (land && islands.includes(land)) setPicked(land);
  }
  return (
    <>
      <div className="map">
        <svg viewBox="60 14 700 480" aria-hidden="true" onClick={press}>
          <path className="land" d={MAP.land} />
          {Object.entries(MAP.isl).map(([name, d]) => (
            <path
              key={name}
              className={name === isle ? "isl on" : "isl"}
              data-isle={name}
              data-act={islands.includes(name) ? "isle" : undefined}
              d={d}
            />
          ))}
          {islands.map((c) => (
            <circle
              key={c}
              className="hit"
              data-act="isle"
              cx={MAP.pts[c][0]}
              cy={MAP.pts[c][1]}
              r={REACH}
              fill="transparent"
            />
          ))}
          {islands.map((c) => (
            <g
              key={c}
              className="pin"
              data-act="isle"
              data-on={c === isle ? "" : undefined}
              transform={`translate(${MAP.pts[c].join(" ")})`}
            >
              <circle className="dot" r={c === isle ? 11 : 7} />
            </g>
          ))}
        </svg>
        <div className="names" role="group" aria-label="Islands">
          {islands.map((c) => (
            <button key={c} className="chip" aria-pressed={c === isle} onClick={() => setPicked(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="isd" aria-live="polite">
        <h3 className="h">{isle}</h3>
        {newest(recipes)
          .filter((r) => r.from === isle)
          .slice(0, 3)
          .map((r) => (
            <MiniRecipe key={r.id} recipe={r} meal />
          ))}
      </div>
    </>
  );
}
