import Link from "next/link";
import { Empty } from "@/components/shared/recipe-bits";

export default function NotFound() {
  return (
    <div className="wrap s" style={{ paddingBlock: 60 }}>
      <Empty
        icon="plate"
        title="There’s no page here"
        text="The address may be mistyped, or the page has moved."
      >
        <Link className="btn" href="/">
          Go home
        </Link>
      </Empty>
    </div>
  );
}
