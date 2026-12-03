import JSZip from "jszip";
import fs from "fs";
import path from "path";
import { getWpCoreFiles } from "./wpCoreFiles.ts";
import { getWpCssAndJs } from "./wpCssAndJs.ts";
import { getWpWidgetsPart1 } from "./wpWidgetsPart1.ts";
import { getWpWidgetsPart2 } from "./wpWidgetsPart2.ts";
import { getWpWidgetsPart3 } from "./wpWidgetsPart3.ts";
import {
  getElementorTemplateMap,
  getDemoPartsMap,
  getWpTemplatesAndImporter,
} from "./wpElementorTemplates.ts";

let cachedZipBuffer: Buffer | null = null;

export async function buildArkaWpThemeZip(projectRoot: string): Promise<Buffer> {
  if (process.env.NODE_ENV === "production" && cachedZipBuffer) {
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
    ...getWpWidgetsPart3(),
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

  const zipBuf = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });

  if (process.env.NODE_ENV === "production") {
    cachedZipBuffer = zipBuf;
  }

  return zipBuf;
}

export function getSingleElementorTemplate(
  demoKey: string,
  part?: string
): { filename: string; json: string } | null {
  if (part) {
    const partsMap = getDemoPartsMap();
    const demoParts = partsMap[demoKey as keyof typeof partsMap];
    if (demoParts && Object.prototype.hasOwnProperty.call(demoParts, part)) {
      return {
        filename: `arka-elementor-${demoKey}-${part}.json`,
        json: demoParts[part as keyof typeof demoParts],
      };
    }
    return null;
  }
  const templates = getElementorTemplateMap();
  if (!Object.prototype.hasOwnProperty.call(templates, demoKey)) {
    return null;
  }
  return {
    filename: `arka-elementor-${demoKey}.json`,
    json: templates[demoKey],
  };
}
