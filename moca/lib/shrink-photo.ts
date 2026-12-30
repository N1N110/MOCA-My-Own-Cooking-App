"use client";

/** Makes a photo small enough to keep: at most 1000 pixels on its longest side, as a JPG. */
export async function shrinkPhoto(file: File): Promise<string> {
  if (!file.type.startsWith("image/"))
    throw new Error("That file isn’t an image. Choose a JPG, PNG or WebP.");
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, 1000 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * k);
    canvas.height = Math.round(img.height * k);
    const draw = canvas.getContext("2d")!;
    draw.fillStyle = "#fff";
    draw.fillRect(0, 0, canvas.width, canvas.height);
    draw.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.78);
  } catch {
    throw new Error("This photo couldn’t be read. Try a JPG or PNG.");
  } finally {
    URL.revokeObjectURL(url);
  }
}
