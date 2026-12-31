import type { Metadata } from "next";
import Link from "next/link";
import { Empty } from "@/components/shared/recipe-bits";

export const metadata: Metadata = { title: "That link didn’t work" };

export default function Page() {
  return (
    <div className="wrap s" style={{ paddingBlock: 60 }}>
      <Empty
        icon="user"
        title="That link didn’t work"
        text="It may have expired or already been used. Sign in, or ask for a new link."
      >
        <Link className="btn" href="/auth/login">
          Go to sign in
        </Link>
      </Empty>
    </div>
  );
}
