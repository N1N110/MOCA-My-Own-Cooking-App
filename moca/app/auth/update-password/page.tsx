import type { Metadata } from "next";
import { UpdatePassword } from "@/components/auth/update-password";

export const metadata: Metadata = { title: "New password" };

export default function Page() {
  return <UpdatePassword />;
}
