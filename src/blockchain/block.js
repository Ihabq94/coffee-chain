import { createHash } from "node:crypto";

export function calculateHash(block) {
  const data = JSON.stringify([
    block.index,
    block.timestamp,
    block.transactions,
    block.previousHash,
    block.nonce,
  ]);

  return createHash("sha256").update(data).digest("hex");
}
