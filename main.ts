import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My AI calls every idea I have 'brilliant,' so I asked a second AI to check — it called that idea brilliant too.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) throw new Error(`entry must be 1-140 characters, got ${chars}`);
  if (/[\r\n]/.test(text) || text.trim() !== text) throw new Error("entry must be one trimmed line");
}
assertGate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${[...line].length} characters to entry.txt`);
