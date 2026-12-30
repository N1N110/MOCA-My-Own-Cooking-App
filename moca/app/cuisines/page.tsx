import type { Metadata } from "next";
import { CuisinesPage } from "@/components/cuisines/cuisines-page";

export const metadata: Metadata = { title: "Cuisines" };

export default function Page() {
  return <CuisinesPage />;
}
