import fg from "fast-glob";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const assetsRoot = path.resolve("src/assets");
const sourcePattern = "**/*.{png,PNG,jpg,JPG,jpeg,JPEG}";

async function isCurrent(source, output) {
  try {
    const [sourceStat, outputStat] = await Promise.all([
      fs.stat(source),
      fs.stat(output),
    ]);

    return outputStat.mtimeMs >= sourceStat.mtimeMs;
  } catch {
    return false;
  }
}

async function convertToWebp(source) {
  const output = source.replace(/\.(png|jpe?g)$/i, ".webp");

  if (await isCurrent(source, output)) {
    return { output, status: "unchanged" };
  }

  await sharp(source)
    .rotate()
    .webp({
      quality: 92,
      alphaQuality: 100,
      effort: 6,
      smartSubsample: true,
    })
    .toFile(output);

  return { output, status: "converted" };
}

async function run() {
  const sources = await fg(sourcePattern, {
    cwd: assetsRoot,
    absolute: true,
    onlyFiles: true,
  });

  if (!sources.length) {
    console.log("WebP: dönüştürülecek PNG/JPG bulunamadı.");
    return;
  }

  const results = await Promise.all(sources.map(convertToWebp));
  const converted = results.filter(({ status }) => status === "converted");

  for (const { output } of converted) {
    console.log(`WebP oluşturuldu: ${path.relative(process.cwd(), output)}`);
  }

  console.log(
    `WebP hazır: ${sources.length} kaynak, ${converted.length} yeni/güncellenmiş dosya.`,
  );
}

run().catch((error) => {
  console.error("WebP dönüşümü başarısız:", error);
  process.exitCode = 1;
});
