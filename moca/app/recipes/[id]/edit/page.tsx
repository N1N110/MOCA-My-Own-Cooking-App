import type { Metadata } from "next";
import { RecipeForm } from "@/components/recipes/recipe-form";
import { SAMPLE } from "@/lib/data/sample-recipes";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => SAMPLE.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const r = SAMPLE.find((x) => x.id === id);
  // Recipes you add live in your browser, so the server only knows the names of the samples.
  return { title: r ? `Edit ${r.title}` : "Edit recipe" };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <RecipeForm id={id} />;
}
