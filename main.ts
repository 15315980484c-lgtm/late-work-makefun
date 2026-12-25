import { mkdirSync, writeFileSync } from "node:fs";

export const LINE =
  "Sorry I'm 17 minutes late, Dana — the 7:42 train skipped my stop, I sprinted 6 blocks, and my client shoes filed an HR complaint.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", { mode: 0o644 });
} catch {
  // Output directory may be unavailable during local runs; the line still prints.
}

console.log(LINE);
