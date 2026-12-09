// Do You Fear Quantum? One Line, One Reason
// A single line, written deterministically to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Yes — I fear Shor, not Grover: my Ed25519 Solana wallet and harvested X25519 TLS traffic fall to a fault-tolerant machine (~1M noisy qubits for RSA-2048), so ML-KEM can't wait for Q-Day.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
