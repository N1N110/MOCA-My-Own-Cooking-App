import type { Metadata } from "next";
import { RecipeForm } from "@/components/recipes/recipe-form";

export const metadata: Metadata = { title: "New recipe" };

export default function Page() {
  return <RecipeForm />;
}
