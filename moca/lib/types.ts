export const CATS = ["Breakfast", "Lunch", "Dinner", "Baking", "Dessert"] as const;
export type Cat = (typeof CATS)[number];
export const LEVELS = ["", "Easy", "Medium", "Hard"];

export type Ingredient = {
  id: string;
  /** Quantity for the original servings. Null means "to taste". */
  q: number | null;
  u: string;
  n: string;
  s?: string;
};

export type Step = {
  id: string;
  t: string;
  x: string;
  /** Timer in minutes. 0 means no timer. */
  m: number;
  /** Which ingredients this step uses, and what share of each (1 = all of it). */
  use: Record<string, number>;
};

export type Recipe = {
  id: string;
  title: string;
  desc: string;
  cat: Cat;
  from?: string;
  cui?: string;
  level: number;
  prep: number;
  cook: number;
  /** Waiting, such as marinating. Never part of the cooking time shown. */
  rest: number;
  wait?: Wait;
  serves: number;
  unit: string;
  img: string;
  pos?: string;
  art?: number;
  added: number;
  ing: Ingredient[];
  steps: Step[];
};

export type Cuisine = {
  id: string;
  name: string;
  short?: string;
  heat: number;
  first: string;
  covers: string[];
  from: string[];
  line: string;
  intro: string;
  taste: string;
  keep: string;
};

export type Palette = {
  id: string;
  name: string;
  face: string;
  act: string;
  hi: string;
  ground: string;
  surface: string;
  deep: string;
  dots: string[];
  all: Record<string, string>;
  light: Record<string, string>;
  dark: Record<string, string>;
};

export type Collection = { id: string; name: string; ids: string[] };

export type Timer = {
  id: string;
  label: string;
  total: number;
  left: number;
  /** When it finishes, in milliseconds. 0 while paused, so a refresh never loses time. */
  end: number;
  done?: boolean;
  recipeId?: string;
  step?: number;
};

export type Wait = "marinade" | "soak" | "rise" | "chill" | "cooling";
