import type { Metadata } from "next";
import { AboutPage } from "@/components/info/about-page";

export const metadata: Metadata = { title: "About", description: "What MOCA is and what it does for you." };

export default function Page() {
  return <AboutPage />;
}
