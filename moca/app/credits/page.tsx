import type { Metadata } from "next";
import { CreditsPage } from "@/components/info/credits-page";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Who took the photographs in MOCA.",
};

export default function Page() {
  return <CreditsPage />;
}
