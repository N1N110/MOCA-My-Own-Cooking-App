import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FromAddress } from "@/components/from-address";
import { CuisineFromUrl, CuisinePage } from "@/components/cuisines/cuisine-page";
import { CUISINES } from "@/lib/cuisines";
import { cuisineById } from "@/lib/recipes";

type Props = { params: Promise<{ id: string }> };

// There are only these cuisines. Any other address is a missing page.
export const dynamicParams = false;
export const generateStaticParams = () => CUISINES.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = cuisineById((await params).id);
  return { title: c?.name, description: c?.line };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!cuisineById(id)) notFound();
  return (
    <FromAddress plain={<CuisinePage id={id} />}>
      <CuisineFromUrl id={id} />
    </FromAddress>
  );
}
