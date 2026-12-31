import type { Metadata } from "next";
import { SavedFromUrl } from "@/components/recipes/saved-page";

export const metadata: Metadata = { title: "Saved" };

export default function Page() {
  return <SavedFromUrl />;
}
