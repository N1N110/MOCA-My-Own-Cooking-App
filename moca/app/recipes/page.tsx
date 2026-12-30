import type { Metadata } from "next";
import { Suspense } from "react";
import { Library, LibraryFromUrl } from "@/components/recipes/library";

export const metadata: Metadata = { title: "Recipes" };

export default function Page() {
  // The filters are only known in the browser, so the page arrives unfiltered and settles straight away.
  return (
    <Suspense fallback={<Library search="" />}>
      <LibraryFromUrl />
    </Suspense>
  );
}
