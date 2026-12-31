import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info/info-page";

export const metadata: Metadata = { title: "Terms", description: "The short, plain rules for using MOCA." };

export default function Page() {
  return (
    <InfoPage
      title="Terms"
      intro="The short version of what you can expect from MOCA, and what we ask of you."
      updated="30 December 2026"
    >
      <h2>Using MOCA</h2>
      <p>
        MOCA is free to use for planning and cooking your own meals. Please don’t use it to break the law or
        to interfere with how it works for other people.
      </p>
      <h2>Your recipes</h2>
      <p>The recipes and photos you add belong to you. Only add photos and text you have the right to use.</p>
      <h2>Our recipes and photos</h2>
      <p>
        Photographs belong to the people who took them and are used under the licences listed in{" "}
        <Link className="link" href="/credits">
          Photo credits
        </Link>
        . Check the licence before you reuse one.
      </p>
      <h2>Cook with care</h2>
      <p>
        Recipes are a guide. Check every ingredient against your own allergies and diet, because MOCA doesn’t
        mark allergens. Make sure meat, fish and eggs are cooked through, and watch the food as well as the
        timer. MOCA can’t give medical or nutrition advice.
      </p>
      <h2>Keep your own copy</h2>
      <p>
        Your recipes are stored in your browser, as{" "}
        <Link className="link" href="/privacy">
          Privacy
        </Link>{" "}
        explains. Clearing your browser’s data removes them, so write down anything you couldn’t bear to lose.
      </p>
      <h2>Changes</h2>
      <p>
        MOCA is offered as it is and will keep changing. If these terms change, the date on this page changes
        too.
      </p>
    </InfoPage>
  );
}
