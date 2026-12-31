import Link from "next/link";
import { Empty } from "@/components/shared/recipe-bits";

export function MissingRecipe() {
  return (
    <div className="wrap s" style={{ paddingBlock: 60 }}>
      <Empty
        icon="plate"
        title="That recipe isn’t here"
        text="It may have been deleted, or saved in a different browser."
      >
        <Link className="btn" href="/recipes">
          Go to your recipes
        </Link>
      </Empty>
    </div>
  );
}
