import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const entry = "I added it because writing four lines myself felt risky, but outsourcing them to a stranger's unmaintained package is apparently architecture.";
const maxLength = 200;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (entry.length < 1 || entry.length > maxLength) {
  throw new Error(`Entry must be 1-${maxLength} characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}

await mkdir(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
await writeFile(outputPath, entry + "\n", "utf8");

const readBack = await readFile(outputPath, "utf8");
if (readBack !== entry + "\n") {
  throw new Error("Read-back verification failed");
}

console.log(entry);
console.log(`Characters: ${entry.length}/${maxLength}`);
