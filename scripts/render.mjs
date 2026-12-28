// render.mjs — turns a piece of HTML into a picture with headless Chrome. Shared by the
// scripts that draw pictures: og-cards.mjs and solution-pictures.mjs.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const CHROME =
  process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

export function requireChrome() {
  if (fs.existsSync(CHROME)) return;
  console.error(`Chrome not found at ${CHROME}. Set CHROME_PATH to override.`);
  process.exit(1);
}

// Fonts are inlined as data URIs. Headless Chrome renders a file:// page, and a
// file:// @font-face request is blocked by default — embedding sidesteps the flag
// and makes the temp file self-contained.
export function fontFace(family, file, weightRange) {
  const b64 = fs.readFileSync(path.join(ROOT, "assets", "fonts", file)).toString("base64");
  return `@font-face{font-family:"${family}";font-weight:${weightRange};font-display:block;
    src:url(data:font/woff2;base64,${b64}) format("woff2");}`;
}

/** Writes `html` beside the picture's temp files and saves what Chrome draws as `png`. */
export function screenshot({ html, htmlPath, png, width, height }) {
  fs.writeFileSync(htmlPath, html, "utf8");
  execFileSync(
    CHROME,
    [
      "--headless",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${width},${height}`,
      `--screenshot=${png}`,
      `file://${htmlPath}`,
    ],
    { stdio: "pipe" }
  );
}
