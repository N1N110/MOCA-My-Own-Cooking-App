import type { Metadata } from "next";
import { Suspense } from "react";
import { SavedFromUrl, SavedPage } from "@/components/recipes/saved-page";

export const metadata: Metadata = { title: "Saved" };

export default function Page() {
  return (
    <Suspense fallback={<SavedPage id="" />}>
      <SavedFromUrl />
    </Suspense>
  );
}
