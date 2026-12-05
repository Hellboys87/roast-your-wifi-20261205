import * as fs from "node:fs";
import * as path from "node:path";

// One Line, No Mercy: Roast Your Wi-Fi
// A single brutal line roasting my own Wi-Fi — full bars, zero loyalty.
const LINE =
  "My Wi-Fi has full bars and the loyalty of a cheating ex — it shows up, does nothing, and ghosts me mid-sentence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
