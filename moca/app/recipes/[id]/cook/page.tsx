import type { Metadata } from "next";
import { CookPage } from "@/components/cook/cook-mode";
import { SAMPLE } from "@/lib/data/sample-recipes";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => SAMPLE.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const r = SAMPLE.find((x) => x.id === id);
  // Recipes you add live in your browser, so the server only knows the names of the samples.
  return { title: r ? `Cooking ${r.title}` : "Cook Mode" };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <CookPage id={id} />;
}
