"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useBrowserLayoutEffect } from "@/lib/flow";
import { usePointerLight } from "@/lib/pointer";
import { photoUrl } from "@/lib/recipes";
import { useMoca } from "@/lib/store";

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
        <g className="own own-violet">
          <path className="p" d="M1300 60C1393 219 1321 548 1200 611C1109 509 1157 176 1300 60Z" />
          <path className="q" d="M1300 60C1305 244 1085 498 948 496C917 363 1119 94 1300 60Z" />
          <path className="p" d="M1300 60C1216 224 901 341 782 274C819 142 1125 3 1300 60Z" />
          <path className="q" d="M1300 60C1148 164 815 116 743 -1C838 -99 1174 -74 1300 60Z" />
          <path className="p" d="M1300 60C1117 78 848 -123 840 -260C971 -301 1254 -118 1300 60Z" />
          <path className="l" d="M60 960C-5 838 59 594 152 550C217 629 171 877 60 960Z" />
          <path className="l" d="M60 960C69 822 251 647 353 659C367 760 198 947 60 960Z" />
          <path className="l" d="M60 960C139 847 386 793 467 856C426 950 184 1021 60 960Z" />
        </g>
        <g className="own own-banquet">
          <path className="o" d="M1190 190C1183 319 1019 429 926 387C912 286 1065 160 1190 190Z" />
          <path className="o" d="M1330 420C1391 520 1324 687 1233 704C1171 635 1221 462 1330 420Z" />
          <path className="o" d="M240 800C239 675 392 559 485 594C504 691 363 822 240 800Z" />
          <path className="o" d="M120 700C49 617 86 453 168 424C235 478 215 645 120 700Z" />
          <path
            className="v"
            d="M1308 234A60 60 0 0 1 1410 200A60 60 0 0 1 1506 248A60 60 0 0 1 1540 350A60 60 0 0 1 1492 446A60 60 0 0 1 1390 480A60 60 0 0 1 1294 432A60 60 0 0 1 1260 330A60 60 0 0 1 1308 234Z"
          />
          <path
            className="v in"
            d="M1299 338A49 49 0 0 1 1339 260A49 49 0 0 1 1424 242A49 49 0 0 1 1492 298A49 49 0 0 1 1490 385A49 49 0 0 1 1421 439A49 49 0 0 1 1336 418A49 49 0 0 1 1299 338Z"
          />
          <path
            className="v in"
            d="M1353 384A36 36 0 0 1 1338 322A36 36 0 0 1 1385 277A36 36 0 0 1 1447 296A36 36 0 0 1 1462 358A36 36 0 0 1 1415 403A36 36 0 0 1 1353 384Z"
          />
          <path
            className="v in"
            d="M1397 371A20 20 0 0 1 1370 347A20 20 0 0 1 1384 314A20 20 0 0 1 1420 317A20 20 0 0 1 1428 352A20 20 0 0 1 1397 371Z"
          />
          <path
            className="r"
            d="M1291 -73A77 77 0 0 1 1398 14A77 77 0 0 1 1413 151A77 77 0 0 1 1326 258A77 77 0 0 1 1189 273A77 77 0 0 1 1082 186A77 77 0 0 1 1067 49A77 77 0 0 1 1154 -58A77 77 0 0 1 1291 -73Z"
          />
          <path
            className="r in"
            d="M1172 -10A63 63 0 0 1 1284 -22A63 63 0 0 1 1363 58A63 63 0 0 1 1349 170A63 63 0 0 1 1253 229A63 63 0 0 1 1148 191A63 63 0 0 1 1111 84A63 63 0 0 1 1172 -10Z"
          />
          <path
            className="r in"
            d="M1160 80A46 46 0 0 1 1217 21A46 46 0 0 1 1297 40A46 46 0 0 1 1320 120A46 46 0 0 1 1263 179A46 46 0 0 1 1183 160A46 46 0 0 1 1160 80Z"
          />
          <path
            className="r in"
            d="M1205 118A26 26 0 0 1 1212 72A26 26 0 0 1 1258 65A26 26 0 0 1 1279 106A26 26 0 0 1 1247 139A26 26 0 0 1 1205 118Z"
          />
          <path
            className="w"
            d="M1521 61A45 45 0 0 1 1512 141A45 45 0 0 1 1449 191A45 45 0 0 1 1369 182A45 45 0 0 1 1319 119A45 45 0 0 1 1328 39A45 45 0 0 1 1391 -11A45 45 0 0 1 1471 -2A45 45 0 0 1 1521 61Z"
          />
          <path
            className="w in"
            d="M1453 22A37 37 0 0 1 1494 73A37 37 0 0 1 1479 137A37 37 0 0 1 1420 166A37 37 0 0 1 1361 137A37 37 0 0 1 1346 73A37 37 0 0 1 1387 22A37 37 0 0 1 1453 22Z"
          />
          <path
            className="w in"
            d="M1404 44A27 27 0 0 1 1452 54A27 27 0 0 1 1467 99A27 27 0 0 1 1436 136A27 27 0 0 1 1388 126A27 27 0 0 1 1373 81A27 27 0 0 1 1404 44Z"
          />
          <path
            className="w in"
            d="M1400 79A15 15 0 0 1 1425 67A15 15 0 0 1 1443 87A15 15 0 0 1 1430 111A15 15 0 0 1 1403 106A15 15 0 0 1 1400 79Z"
          />
          <path
            className="v"
            d="M165 792A56 56 0 0 1 259 760A56 56 0 0 1 348 805A56 56 0 0 1 380 899A56 56 0 0 1 335 988A56 56 0 0 1 241 1020A56 56 0 0 1 152 975A56 56 0 0 1 120 881A56 56 0 0 1 165 792Z"
          />
          <path
            className="v in"
            d="M156 888A45 45 0 0 1 193 816A45 45 0 0 1 273 799A45 45 0 0 1 335 851A45 45 0 0 1 334 932A45 45 0 0 1 269 982A45 45 0 0 1 190 962A45 45 0 0 1 156 888Z"
          />
          <path
            className="v in"
            d="M207 931A33 33 0 0 1 193 873A33 33 0 0 1 236 832A33 33 0 0 1 293 849A33 33 0 0 1 307 907A33 33 0 0 1 264 948A33 33 0 0 1 207 931Z"
          />
          <path
            className="v in"
            d="M247 918A19 19 0 0 1 222 896A19 19 0 0 1 235 865A19 19 0 0 1 269 868A19 19 0 0 1 276 901A19 19 0 0 1 247 918Z"
          />
          <path
            className="r"
            d="M105 677A69 69 0 0 1 201 754A69 69 0 0 1 213 875A69 69 0 0 1 136 971A69 69 0 0 1 15 983A69 69 0 0 1 -81 906A69 69 0 0 1 -93 785A69 69 0 0 1 -16 689A69 69 0 0 1 105 677Z"
          />
          <path
            className="r in"
            d="M-0 732A56 56 0 0 1 99 722A56 56 0 0 1 169 793A56 56 0 0 1 157 892A56 56 0 0 1 72 945A56 56 0 0 1 -22 911A56 56 0 0 1 -54 816A56 56 0 0 1 -0 732Z"
          />
          <path
            className="r in"
            d="M-12 813A41 41 0 0 1 39 759A41 41 0 0 1 111 777A41 41 0 0 1 132 847A41 41 0 0 1 81 901A41 41 0 0 1 9 883A41 41 0 0 1 -12 813Z"
          />
          <path
            className="r in"
            d="M29 846A23 23 0 0 1 35 805A23 23 0 0 1 76 798A23 23 0 0 1 95 835A23 23 0 0 1 66 865A23 23 0 0 1 29 846Z"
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
        <g className="own own-violet">
          <path className="p" d="M380 20C434 114 392 307 321 345C268 285 296 89 380 20Z" />
          <path className="q" d="M380 20C383 128 253 278 173 277C155 199 274 40 380 20Z" />
          <path className="p" d="M380 20C330 116 145 185 75 146C97 69 277 -13 380 20Z" />
          <path className="q" d="M380 20C290 81 94 52 52 -16C108 -73 306 -59 380 20Z" />
          <path className="p" d="M380 20C272 30 114 -89 109 -169C186 -192 352 -85 380 20Z" />
          <path className="l" d="M10 860C-24 793 11 660 60 636C95 679 69 814 10 860Z" />
          <path className="l" d="M10 860C16 785 115 690 170 695C177 750 84 852 10 860Z" />
          <path className="l" d="M10 860C54 799 189 770 233 803C210 853 78 892 10 860Z" />
        </g>
        <g className="own own-banquet">
          <path className="o" d="M290 170C293 244 206 317 150 298C136 241 216 160 290 170Z" />
          <path className="o" d="M90 700C96 634 183 581 230 604C235 656 154 718 90 700Z" />
          <path
            className="v"
            d="M336 194A32 32 0 0 1 389 176A32 32 0 0 1 440 202A32 32 0 0 1 458 255A32 32 0 0 1 432 306A32 32 0 0 1 379 324A32 32 0 0 1 328 298A32 32 0 0 1 310 245A32 32 0 0 1 336 194Z"
          />
          <path
            className="v in"
            d="M331 249A26 26 0 0 1 352 208A26 26 0 0 1 397 198A26 26 0 0 1 432 228A26 26 0 0 1 432 274A26 26 0 0 1 395 302A26 26 0 0 1 350 291A26 26 0 0 1 331 249Z"
          />
          <path
            className="v in"
            d="M359 273A19 19 0 0 1 351 240A19 19 0 0 1 376 217A19 19 0 0 1 409 227A19 19 0 0 1 417 260A19 19 0 0 1 392 283A19 19 0 0 1 359 273Z"
          />
          <path
            className="v in"
            d="M383 266A11 11 0 0 1 368 254A11 11 0 0 1 376 236A11 11 0 0 1 395 238A11 11 0 0 1 399 256A11 11 0 0 1 383 266Z"
          />
          <path
            className="r"
            d="M363 -21A43 43 0 0 1 423 27A43 43 0 0 1 431 103A43 43 0 0 1 383 163A43 43 0 0 1 307 171A43 43 0 0 1 247 123A43 43 0 0 1 239 47A43 43 0 0 1 287 -13A43 43 0 0 1 363 -21Z"
          />
          <path
            className="r in"
            d="M297 14A35 35 0 0 1 359 7A35 35 0 0 1 403 52A35 35 0 0 1 396 114A35 35 0 0 1 342 147A35 35 0 0 1 284 125A35 35 0 0 1 264 66A35 35 0 0 1 297 14Z"
          />
          <path
            className="r in"
            d="M290 64A26 26 0 0 1 322 31A26 26 0 0 1 367 42A26 26 0 0 1 380 86A26 26 0 0 1 348 119A26 26 0 0 1 303 108A26 26 0 0 1 290 64Z"
          />
          <path
            className="r in"
            d="M316 85A14 14 0 0 1 319 60A14 14 0 0 1 345 55A14 14 0 0 1 357 78A14 14 0 0 1 339 97A14 14 0 0 1 316 85Z"
          />
          <path
            className="r"
            d="M40 662A39 39 0 0 1 95 706A39 39 0 0 1 102 776A39 39 0 0 1 58 831A39 39 0 0 1 -12 838A39 39 0 0 1 -67 794A39 39 0 0 1 -74 724A39 39 0 0 1 -30 669A39 39 0 0 1 40 662Z"
          />
          <path
            className="r in"
            d="M-21 694A32 32 0 0 1 36 688A32 32 0 0 1 77 729A32 32 0 0 1 70 786A32 32 0 0 1 21 816A32 32 0 0 1 -33 796A32 32 0 0 1 -52 742A32 32 0 0 1 -21 694Z"
          />
          <path
            className="r in"
            d="M-27 740A24 24 0 0 1 2 709A24 24 0 0 1 43 719A24 24 0 0 1 55 760A24 24 0 0 1 26 791A24 24 0 0 1 -15 781A24 24 0 0 1 -27 740Z"
          />
          <path
            className="r in"
            d="M-4 759A13 13 0 0 1 -0 736A13 13 0 0 1 23 732A13 13 0 0 1 34 753A13 13 0 0 1 17 770A13 13 0 0 1 -4 759Z"
          />
          <path
            className="v"
            d="M83 767A27 27 0 0 1 130 751A27 27 0 0 1 173 773A27 27 0 0 1 189 820A27 27 0 0 1 167 863A27 27 0 0 1 120 879A27 27 0 0 1 77 857A27 27 0 0 1 61 810A27 27 0 0 1 83 767Z"
          />
          <path
            className="v in"
            d="M79 814A22 22 0 0 1 97 778A22 22 0 0 1 136 770A22 22 0 0 1 167 796A22 22 0 0 1 166 836A22 22 0 0 1 134 860A22 22 0 0 1 96 850A22 22 0 0 1 79 814Z"
          />
          <path
            className="v in"
            d="M104 835A16 16 0 0 1 97 807A16 16 0 0 1 118 786A16 16 0 0 1 146 795A16 16 0 0 1 153 823A16 16 0 0 1 132 844A16 16 0 0 1 104 835Z"
          />
          <path
            className="v in"
            d="M124 829A9 9 0 0 1 111 818A9 9 0 0 1 118 803A9 9 0 0 1 134 804A9 9 0 0 1 138 821A9 9 0 0 1 124 829Z"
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
  usePointerLight();
  // The browser's own Back and Forward skip page transitions, so they get a short fade instead.
  const back = useRef(false);
  useEffect(() => {
    const gone = () => (back.current = true);
    addEventListener("popstate", gone);
    return () => removeEventListener("popstate", gone);
  }, []);
  useBrowserLayoutEffect(() => {
    if (back.current) document.getElementById("app")?.animate({ opacity: [0, 1] }, 260);
    back.current = false;
  }, [path]);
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
