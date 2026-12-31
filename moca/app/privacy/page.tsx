import type { Metadata } from "next";
import { InfoPage } from "@/components/info/info-page";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What MOCA keeps, where it is kept and how to remove it.",
};

// This has to stay true. Update it before accounts, analytics or any other outside service is switched on.
export default function Page() {
  return (
    <InfoPage
      title="Privacy"
      intro="Your recipes are yours. Here is what MOCA keeps, and where."
      updated="30 December 2026"
    >
      <h2>What you add stays with you</h2>
      <p>
        Your recipes, photos, collections, saved list, servings, timers and chosen theme are stored in the
        browser you use. MOCA doesn’t send them to us or to anyone else, and nobody using another device can
        see them.
      </p>
      <p>
        Anyone who uses the same browser on the same device can open them, so take care on a shared computer.
      </p>
      <h2>No accounts yet</h2>
      <p>
        You can’t create an account at the moment, so MOCA doesn’t collect your name, email address or
        password. This page will be updated before accounts open.
      </p>
      <h2>No ads and no tracking</h2>
      <p>MOCA has no advertising, no analytics and no tracking cookies.</p>
      <h2>What other services can see</h2>
      <p>
        MOCA’s lettering is loaded from Google Fonts, so Google receives your IP address and basic browser
        details when a page loads. The company that hosts MOCA also receives the address of each page you
        open, as with any website. That can include words you search for on the Recipes page.
      </p>
      <p>
        Photo credits link to Wikimedia Commons and to licence pages, which have their own privacy policies.
      </p>
      <h2>Removing your data</h2>
      <p>
        Delete a recipe from its own page, or clear this site’s data in your browser’s settings to remove
        everything. We have no copy, so we can’t restore it for you.
      </p>
    </InfoPage>
  );
}
