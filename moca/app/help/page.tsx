import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { InfoPage } from "@/components/info/info-page";
import { RestoreSamples } from "@/components/info/restore-samples";

export const metadata: Metadata = {
  title: "Help",
  description: "How to add recipes, change servings, use Cook Mode and keep your recipes safe.",
};

const HELP: [string, [string, ReactNode][]][] = [
  [
    "Your recipes",
    [
      [
        "How do I add a recipe?",
        <p key="a">
          Choose{" "}
          <Link className="link" href="/recipes/new">
            New recipe
          </Link>
          . It needs a name, one ingredient and one step. Everything else is optional, and a half-finished
          recipe is kept on your device until you save or discard it.
        </p>,
      ],
      [
        "Can I change one of the sample recipes?",
        <p key="a">
          Yes. Open it and choose Edit. Your version takes its place, and no other recipe changes.
        </p>,
      ],
      [
        "I deleted something by mistake. Can I get it back?",
        <p key="a">
          Press Undo in the message that appears right after you delete. Once that message is gone, the recipe
          can’t be recovered.
        </p>,
      ],
      [
        "How do collections work?",
        <p key="a">
          Open a recipe and choose Collections to put it in one or start a new one. You’ll find them all under{" "}
          <Link className="link" href="/saved">
            Saved
          </Link>
          . Deleting a collection never deletes its recipes.
        </p>,
      ],
    ],
  ],
  [
    "Cooking",
    [
      [
        "What happens when I change the servings?",
        <p key="a">
          Every amount is worked out again from the original, then rounded to something you can measure. The
          recipe itself doesn’t change. Cooking times are written for the original amount, so check a larger
          or smaller dish as you go.
        </p>,
      ],
      [
        "Do timers keep running if I move to another step?",
        <p key="a">
          Yes, and you can run several at once. They also survive a refresh. Keep MOCA open to hear them ring,
          because a closed page can’t make a sound.
        </p>,
      ],
      [
        "Why does my screen still turn off in Cook Mode?",
        <p key="a">
          Not every browser allows a page to keep the screen on, and battery saver can block it. The sun
          button at the top of Cook Mode shows whether it is working. If it isn’t, turn off auto-lock while
          you cook.
        </p>,
      ],
    ],
  ],
  [
    "Your things",
    [
      [
        "Where are my recipes kept?",
        <p key="a">
          In the browser you’re using now. They won’t show up on another device or in another browser, and
          clearing this browser’s data removes them. There’s more in{" "}
          <Link className="link" href="/privacy">
            Privacy
          </Link>
          .
        </p>,
      ],
      [
        "How do I change the colours?",
        <p key="a">
          Open{" "}
          <Link className="link" href="/account">
            your profile
          </Link>{" "}
          to pick a theme and choose light, dark or the same as your device.
        </p>,
      ],
      [
        "How do I bring back the sample recipes?",
        <div key="a">
          <p>
            This starts MOCA over. Your own recipes, photos, collections and saved list are replaced by the
            samples, and it can’t be undone.
          </p>
          <RestoreSamples />
        </div>,
      ],
    ],
  ],
];

export default function Page() {
  return (
    <InfoPage title="Help" intro="Short answers, for when your hands are floury.">
      {HELP.map(([group, questions]) => (
        <section key={group}>
          <h2>{group}</h2>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              {answer}
            </details>
          ))}
        </section>
      ))}
    </InfoPage>
  );
}
