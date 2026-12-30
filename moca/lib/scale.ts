import type { Ingredient } from "./types";

// Serving maths. Everything here works from the original amounts and never changes them.

const FRACTIONS: [number, string][] = [
  [0, ""],
  [0.125, "⅛"],
  [0.25, "¼"],
  [1 / 3, "⅓"],
  [0.5, "½"],
  [2 / 3, "⅔"],
  [0.75, "¾"],
  [1, ""],
];
const PLURAL = ["clove", "slice", "cup", "tin", "can", "bunch", "sprig", "handful", "stick"];

function fraction(q: number) {
  const whole = Math.floor(q + 1e-6);
  const rest = q - whole;
  const best = FRACTIONS.reduce((a, c) => (Math.abs(c[0] - rest) < Math.abs(a[0] - rest) ? c : a));
  const w = best[0] === 1 ? whole + 1 : whole;
  return (w ? String(w) : "") + best[1] || "⅛";
}

/** 1500, "g" becomes "1.5 kg". 0.5, "tsp" becomes "½ tsp". */
export function amount(q: number | null, u: string) {
  if (q == null) return "";
  if (u === "g" || u === "ml") {
    if (q >= 1000) return `${+(q / 1000).toFixed(2)} ${u === "g" ? "kg" : q === 1000 ? "litre" : "litres"}`;
    return `${q >= 20 ? Math.round(q / 5) * 5 : Math.max(1, Math.round(q))} ${u}`;
  }
  const n = q >= 20 ? String(Math.round(q)) : fraction(q);
  const unit = u && q > 1.05 && PLURAL.includes(u) ? u + (u === "bunch" ? "es" : "s") : u;
  return unit ? `${n} ${unit}` : n;
}

export const nameFor = (g: Ingredient, q: number | null) => (g.s && q != null && q <= 1.05 ? g.s : g.n);

export const times = (q: number | null, k: number) => (q == null ? null : q * k);

/** "4 servings", "1 serving". */
export const yieldText = (n: number, unit: string) =>
  `${n} ${n === 1 ? unit.replace(/(sandwich)es$/, "$1").replace(/s$/, "") : unit}`;

/** Reads what someone types: 250, 1.5, 1,5, 1/2, 1 ½. Empty is null, anything else unreadable is NaN. */
export function parseQuantity(text: string): number | null {
  const t = text.trim().replace(",", ".");
  if (!t) return null;
  let sum = 0;
  for (const part of t
    .replace(/([¼½¾⅓⅔⅛])/g, " $1")
    .trim()
    .split(/\s+/)) {
    const sign = FRACTIONS.find((f) => f[1] && f[1] === part);
    const slash = part.match(/^(\d+)\/(\d+)$/);
    const v = sign ? sign[0] : slash ? +slash[1] / +slash[2] : +part;
    if (!Number.isFinite(v)) return NaN;
    sum += v;
  }
  return sum;
}
