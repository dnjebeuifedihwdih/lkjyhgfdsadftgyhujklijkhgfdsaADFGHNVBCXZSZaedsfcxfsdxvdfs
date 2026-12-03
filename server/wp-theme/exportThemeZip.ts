import JSZip from "jszip";
import fs from "fs";
import path from "path";
import { getWpCoreFiles } from "./wpCoreFiles.ts";
import { getWpCssAndJs } from "./wpCssAndJs.ts";
import { getWpWidgetsPart1 } from "./wpWidgetsPart1.ts";
import { getWpWidgetsPart2 } from "./wpWidgetsPart2.ts";
import {
  getElementorTemplateMap,
  getWpTemplatesAndImporter,
} from "./wpElementorTemplates.ts";

let cachedZipBuffer: Buffer | null = null;

export async function buildArkaWpThemeZip(projectRoot: string): Promise<Buffer> {
  if (cachedZipBuffer) {
    return cachedZipBuffer;
  }

  const zip = new JSZip();
  const rootFolder = zip.folder("arka-wp-theme");
  if (!rootFolder) {
    throw new Error("Failed to initialize theme zip folder.");
  }

  const textFiles: Record<string, string> = {
    ...getWpCoreFiles(),
    ...getWpCssAndJs(),
    ...getWpWidgetsPart1(),
    ...getWpWidgetsPart2(),
    ...getWpTemplatesAndImporter(),
  };

  for (const [relativePath, content] of Object.entries(textFiles)) {
    rootFolder.file(relativePath, content);
  }

  // Bundle all local image assets dynamically from src/assets/images into assets/images/
  const imagesDir = path.resolve(projectRoot, "src/assets/images");
  if (fs.existsSync(imagesDir)) {
    const entries = fs.readdirSync(imagesDir);
    for (const file of entries) {
      if (/\.(jpe?g|png|webp|svg)$/i.test(file)) {
        const buf = fs.readFileSync(path.join(imagesDir, file));
        rootFolder.file(`assets/images/${file}`, buf);
      }
    }
  }

  cachedZipBuffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });

  return cachedZipBuffer;
}

export function getSingleElementorTemplate(
  demoKey: string
): { filename: string; json: string } | null {
  const templates = getElementorTemplateMap();
  if (!Object.prototype.hasOwnProperty.call(templates, demoKey)) {
    return null;
  }
  return {
    filename: `arka-elementor-${demoKey}.json`,
    json: templates[demoKey],
  };
}
