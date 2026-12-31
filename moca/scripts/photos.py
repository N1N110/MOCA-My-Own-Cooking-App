"""Run after adding or changing a photo in public/img:  python scripts/photos.py   (needs Pillow)

Makes the small copy of every dish on its plate (plate-NAME-s.jpg), for the row of little plates, and
lib/photo-tones.ts: each photo as a 12 pixel sketch of its own colours. The sketch holds the place while a photo
loads and is the frost behind captions, so no page has to blur a photo live.
"""

import base64
import io
import pathlib

from PIL import Image, ImageEnhance

root = pathlib.Path(__file__).resolve().parent.parent
img = root / "public" / "img"
tones = {}
for f in sorted(img.glob("*.jpg")):
    if f.stem.startswith("plate-"):
        if not f.stem.endswith("-s"):
            small = Image.open(f).convert("RGB").resize((260, 260), Image.LANCZOS)
            small.save(img / f"{f.stem}-s.jpg", quality=82, optimize=True)
    elif not f.stem.endswith("-s"):
        sketch = ImageEnhance.Color(Image.open(f).convert("RGB").resize((12, 12), Image.BOX)).enhance(1.35)
        out = io.BytesIO()
        sketch.save(out, "WEBP", quality=70, method=6)
        tones[f.stem] = base64.b64encode(out.getvalue()).decode()

lines = "\n".join(f'  {k if k.isidentifier() else repr(k)}: "{v}",' for k, v in tones.items())
(root / "lib" / "photo-tones.ts").write_text(
    f"""import type {{ CSSProperties }} from "react";
import type {{ Recipe }} from "./types";

// Made by scripts/photos.py. Each photo as a 12 pixel sketch of its own colours.
// prettier-ignore
const TONES: Record<string, string> = {{
{lines}
}};

/** Sets --tone to a dish's colours. A photo you added yourself has no sketch, so it gets the plain sheet colour. */
export function toneOf(r: Recipe): CSSProperties | undefined {{
  const tone = TONES[r.img];
  return tone ? ({{ "--tone": `url(data:image/webp;base64,${{tone}})` }} as CSSProperties) : undefined;
}}
""",
    encoding="utf-8",
)
print(len(tones), "photos")
