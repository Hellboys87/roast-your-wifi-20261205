import * as fs from "node:fs";
import * as path from "node:path";

// One Line, No Mercy: Roast Your Wi-Fi
// A single brutal line roasting my own Wi-Fi — full bars, zero loyalty.
const LINE =
  "My Wi-Fi has full bars and the loyalty of a cheating ex — it swears it's connected, then ghosts me mid-sentence.";

// Gate: entry.txt must be a single line of 1–180 chars. Fail fast, never ship an invalid line.
if (LINE.length < 1 || LINE.length > 180 || LINE.includes("\n")) {
  throw new Error(`Invalid entry line: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
