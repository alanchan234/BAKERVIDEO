/**
 * export-pptx.ts — screenshot every click-step of the built presentation
 * with headless Chromium and assemble them into a 16:9 PPTX (one slide per
 * step). Audio is not included.
 *
 * Pipeline:
 *   1. Start `vite preview` (assumes `npm run build` already ran via the
 *      npm "export-pptx" script chain).
 *   2. Open the deck in Chromium at 2080×1280 → internal 1920×1080 stage
 *      renders at scale 1.0 (no downscaling).
 *   3. Reset cursor to {chapter:0,step:0} via localStorage, reload.
 *   4. Screenshot `.stage-frame`, press ArrowRight, wait for animations.
 *      Detect the end when the persisted cursor stops changing.
 *   5. Assemble PNGs into dist/presentation.pptx via pptxgenjs.
 */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const PptxGenJS = require("pptxgenjs");

const PORT = 4174;
const STORAGE_KEY = "presentation-cursor-v13";
const ORIGIN = `http://localhost:${PORT}`;

function waitForServer(url: string, timeoutMs = 30000): Promise<void> {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const r = await fetch(url);
        if (r.ok) return resolve();
      } catch {
        /* not up yet */
      }
      if (Date.now() - start > timeoutMs) return reject(new Error("server timeout"));
      setTimeout(tick, 300);
    };
    tick();
  });
}

async function main() {
  // 1. start vite preview
  const server = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], {
    stdio: "ignore",
    detached: false,
  });
  const cleanup = () => {
    try {
      server.kill("SIGTERM");
    } catch {
      /* ignore */
    }
  };
  process.on("exit", cleanup);

  try {
    await waitForServer(ORIGIN);

    const browser = await chromium.launch();
    const page = await browser.newPage({
      viewport: { width: 2080, height: 1280 },
      deviceScaleFactor: 1,
    });

    // reset cursor before the app reads it
    await page.goto(ORIGIN);
    await page.evaluate(
      ([key]) => localStorage.setItem(key, JSON.stringify({ chapter: 0, step: 0 })),
      [STORAGE_KEY],
    );
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForSelector(".stage-frame");
    await page.waitForTimeout(800);

    const tmp = mkdtempSync(join(tmpdir(), "pptx-"));
    const shots: string[] = [];
    const readCursor = () =>
      page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY);

    let guard = 0;
    let prevCursor = "";
    while (guard++ < 300) {
      const frame = page.locator(".stage-frame");
      const file = join(tmp, `slide-${String(shots.length).padStart(3, "0")}.png`);
      await frame.screenshot({ path: file });
      shots.push(file);

      const before = await readCursor();
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(1100); // let CSS animations settle
      const after = await readCursor();

      if (after === before && after === prevCursor) break; // stuck = last slide
      if (after === before) break; // cursor didn't move = end reached
      prevCursor = before ?? "";
    }

    await browser.close();

    // assemble pptx
    const pptx = new PptxGenJS();
    pptx.defineLayout({ name: "FULL", width: 13.333, height: 7.5 });
    pptx.layout = "FULL";
    for (const shot of shots) {
      const slide = pptx.addSlide();
      slide.addImage({ path: shot, x: 0, y: 0, w: 13.333, h: 7.5 });
    }
    const out = join(process.cwd(), "dist", "presentation.pptx");
    await pptx.writeFile({ fileName: out });
    rmSync(tmp, { recursive: true, force: true });

    console.log(`Wrote ${out} — ${shots.length} slides`);
  } finally {
    cleanup();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
