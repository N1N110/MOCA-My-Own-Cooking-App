"use client";

import { useState } from "react";
import { restoreSamples } from "@/lib/store";
import { Ask, toast } from "@/components/shared/feedback";

export function RestoreSamples() {
  const [asking, setAsking] = useState(false);
  return (
    <>
      <button className="btn ghost" onClick={() => setAsking(true)}>
        Restore sample recipes
      </button>
      {asking && (
        <Ask
          title="Restore the sample recipes?"
          text="This replaces your recipes, photos, collections and saved list in this browser with the original samples."
          yes="Restore samples"
          onYes={() => {
            restoreSamples();
            toast("Sample recipes restored");
          }}
          onClose={() => setAsking(false)}
        />
      )}
    </>
  );
}
