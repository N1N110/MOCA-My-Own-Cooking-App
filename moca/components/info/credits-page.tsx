import { CREDITS } from "@/lib/data/photo-credits";
import { SAMPLE } from "@/lib/data/sample-recipes";
import { InfoPage } from "./info-page";

export function CreditsPage() {
  const drawn = SAMPLE.filter((r) => r.art).map((r) => r.title);
  return (
    <InfoPage title="Photo credits" intro="The people whose photographs make the food look this good.">
      <h2>Wikimedia Commons</h2>
      <p>Each photo has been cropped, and the cropped copies keep the same licence.</p>
      <ul className="cr">
        {Object.entries(CREDITS).map(([img, [who, licence, licenceUrl, page]]) => (
          <li key={img}>
            <a className="inl" href={page} target="_blank" rel="noopener">
              {SAMPLE.find((r) => r.img === img)?.title}
            </a>
            <span>
              {who},{" "}
              {licenceUrl ? (
                <a href={licenceUrl} target="_blank" rel="noopener">
                  {licence}
                </a>
              ) : (
                licence
              )}
            </span>
          </li>
        ))}
      </ul>
      <h2>Public domain</h2>
      <p>
        The other photos come from the public-domain collections Chowdown, based.cooking and Public Domain
        Recipes. The Caribbean map uses Natural Earth outlines.
      </p>
      <h2>Drawn for MOCA</h2>
      <p>{drawn.join(", ")}.</p>
    </InfoPage>
  );
}
