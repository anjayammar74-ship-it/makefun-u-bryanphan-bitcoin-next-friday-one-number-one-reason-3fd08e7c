// Bitcoin Next Friday: One Number, One Reason
// Spot checked Sun 2026-12-13 11:36 WIB: CoinGecko $47,980; Coinbase $47,987.355.
// Call: a modest trim, not a crash — three central-bank hikes land inside
// roughly 24 hours (BoE + ECB Thu Dec 17, BOJ Fri Dec 18 Tokyo) on top of
// Friday triple-witching, so leveraged longs de-risk into thin
// pre-Christmas liquidity instead of chasing $48k.

const line =
  "BTC $46,840 Fri Dec 18: BoE+ECB hike Thu, BOJ to 1.50% Fri into triple-witching — 3 hikes in 24h force longs to trim; void above $49,500 Thu.";

// Single exact number + one dated catalyst + one invalidation, per gate.
// program/v1 contract: write the text to /output/entry.txt (mode 0644);
// fall back to ./output/entry.txt only where /output is not writable
// (local testing outside the sandbox).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function outDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const target = join(outDir(), "entry.txt");
writeFileSync(target, line + "\n", "utf8");
chmodSync(target, 0o644);
