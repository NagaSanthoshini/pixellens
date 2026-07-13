import sharp from "sharp";

export async function extractColors(file: File) {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const { data, info } = await sharp(buffer)
    .resize(120, 120, {
      fit: "inside",
    })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const colorMap = new Map<string, number>();

  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const rr = Math.round(r / 16) * 16;
    const gg = Math.round(g / 16) * 16;
    const bb = Math.round(b / 16) * 16;

    const hex =
      "#" +
      [rr, gg, bb]
        .map((v) => v.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase();

    colorMap.set(hex, (colorMap.get(hex) ?? 0) + 1);
  }

  const palette = [...colorMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([hex]) => hex);

  return {
    primary: palette[0] ?? "#000000",
    secondary: palette[1] ?? "#000000",
    tertiary: palette[2] ?? "#000000",
    others: palette.slice(3, 10),
  };
}
