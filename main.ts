import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ Bought trail shoes, trekking poles, and a headlamp for 'weekend hikes,' then drove to the bakery at the trailhead; summit: croissant.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(review);
