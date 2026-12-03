import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import {
  buildArkaWpThemeZip,
  getSingleElementorTemplate,
} from "./server/wp-theme/exportThemeZip.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // WordPress + Elementor + WooCommerce Theme ZIP Metadata
  app.get("/api/export-wordpress-theme/info", async (_req, res) => {
    try {
      const zipBuffer = await buildArkaWpThemeZip(__dirname);
      res.setHeader("Cache-Control", "no-store");
      return res.json({
        filename: "arka-wp-theme.zip",
        size: zipBuffer.length,
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "خطا در آماده‌سازی اطلاعات قالب وردپرس.";
      return res.status(500).json({ error: message });
    }
  });

  // WordPress + Elementor + WooCommerce Theme ZIP Export
  app.get("/api/export-wordpress-theme", async (req, res) => {
    try {
      const zipBuffer = await buildArkaWpThemeZip(__dirname);
      const total = zipBuffer.length;

      res.setHeader("Content-Type", "application/zip");
      res.setHeader(
        "Content-Disposition",
        'attachment; filename="arka-wp-theme.zip"'
      );
      res.setHeader("Accept-Ranges", "bytes");
      res.setHeader("X-Zip-Size", String(total));
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");

      // Support explicit query byte slicing for proxies with small response limits
      if (req.query.offset !== undefined && req.query.length !== undefined) {
        const offset = Math.max(0, Number(req.query.offset) || 0);
        const length = Math.max(0, Number(req.query.length) || 0);
        const end = Math.min(offset + length, total);
        if (offset >= total || end <= offset) {
          return res.status(416).end();
        }
        const slice = zipBuffer.subarray(offset, end);
        res.setHeader("Content-Type", "application/octet-stream");
        res.setHeader("Content-Length", String(slice.length));
        return res.status(200).end(slice);
      }

      const rangeHeader = req.headers.range;
      if (rangeHeader) {
        const match = /^bytes=(\d+)-(\d*)$/.exec(rangeHeader);
        if (match) {
          const start = Number(match[1]);
          const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
          if (start >= 0 && start < total && start <= end) {
            const chunk = zipBuffer.subarray(start, end + 1);
            res.status(206);
            res.setHeader("Content-Range", `bytes ${start}-${end}/${total}`);
            res.setHeader("Content-Length", String(chunk.length));
            return res.end(chunk);
          }
          return res.status(416).setHeader("Content-Range", `bytes */${total}`).end();
        }
      }

      res.setHeader("Content-Length", String(total));
      return res.status(200).end(zipBuffer);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "خطا در آماده‌سازی فایل نصبی قالب وردپرس.";
      return res.status(500).json({ error: message });
    }
  });

  // Individual Elementor JSON Template Export
  app.get(["/api/export-elementor-template/:demo", "/api/export-elementor-template/:demo/:part"], (req, res) => {
    const tpl = getSingleElementorTemplate(req.params.demo, req.params.part);
    if (!tpl) {
      return res.status(404).json({ error: "الگوی المنتور مورد نظر یافت نشد." });
    }
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${tpl.filename}"`
    );
    return res.send(tpl.json);
  });

  // Live Google Search Grounding endpoint powered by gemini-4-hydrogen
  app.post("/api/grounding", async (req, res) => {
    try {
      const { query, domain } = req.body as { query?: string; domain?: string };
      if (!query || typeof query !== "string" || query.trim().length < 2) {
        return res.status(400).json({
          error: "عبارت جستجو معتبر نیست.",
        });
      }

      const ai = getAiClient();
      if (!ai) {
        return res.status(503).json({
          error: "کلید سرویس جستجوی زنده (GEMINI_API_KEY) در تنظیمات سرور پیکربندی نشده است.",
        });
      }

      const domainContext: Record<string, string> = {
        gold: "پاسخ کوتاه، دقیق و فارسی درباره نرخ روز طلا، سکه یا روند بازار جواهر با ذکر تاریخ و منبع ارائه بده.",
        digital: "پاسخ کوتاه، دقیق و فارسی درباره مشخصات فنی، قیمت تقریبی یا اخبار جدید پرچم‌داران موبایل و فناوری ارائه بده.",
        pharmacy: "پاسخ کوتاه، مستند و فارسی درباره توصیه‌های عمومی سلامت و مراقبت فصلی بدون تجویز دارو ارائه بده و یادآوری کن جایگزین نظر پزشک نیست.",
        beauty: "پاسخ کوتاه، الهام‌بخش و فارسی درباره ترندهای جدید آرایش، مراقبت پوست و استایل مو ارائه بده.",
        cafe: "پاسخ کوتاه، تخصصی و فارسی درباره خاستگاه دانه‌های قهوه تخصصی، روش‌های دم‌آوری، پروفیل طعمی و ترندهای رُستری ارائه بده.",
        cosmetics: "پاسخ کوتاه، علمی و فارسی درباره ترکیبات مراقبت از پوست، انتخاب رنگ لوازم آرایش و روتین‌های آرایشی ارائه بده.",
        liquid: "پاسخ کوتاه، دقیق و فارسی درباره طراحی اپتیکی شیشه کریستال، آکوستیک شفاف، نورپردازی مدرن و تجهیزات دسکتاپ ارائه بده.",
      };

      const sysInstruction =
        domainContext[domain ?? ""] ||
        "پاسخ دقیق، مختصر و طبیعی به زبان فارسی با تکیه بر داده‌های به‌روز جستجوی وب ارائه بده.";

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: query.trim(),
        config: {
          systemInstruction: sysInstruction,
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const rawChunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const sources = rawChunks
        .map((chunk) => {
          const web = (chunk as { web?: { uri?: string; title?: string } }).web;
          if (!web?.uri) return null;
          return {
            title: web.title || web.uri,
            uri: web.uri,
          };
        })
        .filter((s): s is { title: string; uri: string } => s !== null);

      return res.json({
        text: response.text ?? "",
        sources,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "خطا در ارتباط با سرویس جستجوی زنده.";
      return res.status(500).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Arka studio server listening on http://localhost:${PORT}`);
  });
}

startServer();
