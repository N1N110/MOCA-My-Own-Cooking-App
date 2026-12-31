import type { Metadata } from "next";
import { LibraryFromUrl } from "@/components/recipes/library";

export const metadata: Metadata = { title: "Recipes" };

export default function Page() {
  return <LibraryFromUrl />;
}
