"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { photoUrl } from "@/lib/recipes";
import { useMoca } from "@/lib/store";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** What the glass sits on: palette shapes everywhere, tinted by the dish itself on recipe pages and in Cook Mode. */
export function Scene() {
  const [, area, id] = usePathname().split("/");
  const { recipes } = useMoca();
  const r = area === "recipes" && id ? recipes.find((x) => x.id === decodeURIComponent(id)) : undefined;
  return (
    <div id="scene" aria-hidden="true">
      <svg className="wide" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <circle className="s3" cx="1150" cy="150" r="330" />
        <circle className="s1" cx="130" cy="960" r="290" />
        <circle className="s2" cx="1310" cy="690" r="210" />
        <circle className="s4" cx="1310" cy="690" r="128" />
        <path
          className="own own-matcha"
          d="M0 900V820a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0a40 28.8 0 0 1 80 0V900Z"
        />
        <g className="own own-supper">
          {[258, 274, 290, 306, 322].map((r) => (
            <circle key={r} cx="130" cy="960" r={r} />
          ))}
        </g>
        <g className="own own-garden">
          <path
            className="c"
            d="M1520 130C1521 230 1431 320 1326 383C1221 447 1087 499 996 448C906 397 873 255 874 130C875 5 912 -130 1001 -179C1091 -229 1219 -179 1323 -117C1426 -56 1519 30 1520 130Z"
          />
          <path
            className="b"
            d="M1496 790C1468 861 1421 936 1358 945C1295 954 1225 896 1179 834C1133 772 1101 692 1127 634C1153 576 1234 553 1308 545C1382 537 1460 544 1498 593C1535 642 1524 720 1496 790Z"
          />
          <path
            className="a"
            d="M233 1038C183 1088 85 1083 4 1059C-78 1035 -159 987 -174 919C-190 852 -134 777 -75 721C-15 665 57 621 123 639C188 657 230 732 252 812C274 891 283 989 233 1038Z"
          />
          <path
            className="d"
            d="M350 850C329 858 304 861 291 849C277 838 277 813 280 792C284 771 292 751 308 744C325 738 345 747 362 760C379 773 397 792 394 810C391 828 370 842 350 850Z"
          />
        </g>
      </svg>
      <svg className="tall" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
        <circle className="s3" cx="330" cy="130" r="190" />
        <circle className="s1" cx="30" cy="720" r="135" style={{ strokeWidth: 46 }} />
        <circle className="s2" cx="372" cy="520" r="96" />
        <circle className="s4" cx="372" cy="520" r="56" />
        <path
          className="own own-matcha"
          d="M0 844V770a21.6667 15.6 0 0 1 43.3333 0a21.6667 15.6 0 0 1 43.3333 0a21.6667 15.6 0 0 1 43.3333 0a21.6667 15.6 0 0 1 43.3333 0a21.6667 15.6 0 0 1 43.3333 0a21.6667 15.6 0 0 1 43.3333 0a21.6667 15.6 0 0 1 43.3333 0a21.6667 15.6 0 0 1 43.3333 0a21.6667 15.6 0 0 1 43.3333 0V844Z"
        />
        <g className="own own-supper">
          {[121, 130, 139, 148].map((r) => (
            <circle key={r} cx="30" cy="720" r={r} />
          ))}
        </g>
        <g className="own own-garden">
          <path
            className="c"
            d="M525 120C525 176 475 226 417 262C358 297 283 326 232 298C182 269 163 190 164 120C165 50 185 -25 235 -53C285 -80 357 -53 415 -18C473 16 525 64 525 120Z"
          />
          <path
            className="b"
            d="M460 562C448 594 426 628 398 632C369 636 338 610 317 582C296 553 281 517 293 491C305 465 342 454 375 451C409 447 444 451 461 473C478 495 473 530 460 562Z"
          />
          <path
            className="a"
            d="M110 833C84 859 33 856 -9 844C-52 831 -94 806 -102 771C-110 736 -81 697 -50 668C-19 638 19 615 53 625C87 634 109 673 120 715C132 756 136 807 110 833Z"
          />
          <path
            className="d"
            d="M149 813C139 817 128 818 122 813C115 808 115 796 117 786C118 777 122 767 130 764C138 761 147 765 155 771C163 777 171 786 170 795C169 803 159 810 149 813Z"
          />
        </g>
      </svg>
      <div id="amb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {r?.img && <img src={photoUrl(r)} alt="" />}
      </div>
    </div>
  );
}

/** Page-wide behaviour that belongs to no single component. Draws nothing. */
export function PageEffects() {
  const path = usePathname();
  useBrowserLayoutEffect(() => window.mocaPage?.(path), [path]);

  useEffect(() => {
    // The header turns to frosted glass once something scrolls behind it.
    const under = () => document.documentElement.classList.toggle("under", scrollY > 6);
    under();
    addEventListener("scroll", under, { passive: true });
    return () => removeEventListener("scroll", under);
  }, []);
  return null;
}
