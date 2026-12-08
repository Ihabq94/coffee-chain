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
export class Block {
  constructor({ index, timestamp, transactions, previousHash }) {
    this.index = index;
    this.timestamp = timestamp;
    this.transactions = transactions;
    this.previousHash = previousHash;
    this.nonce = 0;
    this.hash = calculateHash(this);
  }

  mineBlock(difficulty) {
    const target = "0".repeat(difficulty);

    while (!this.hash.startsWith(target)) {
      this.nonce++;
      this.hash = calculateHash(this);
    }
  }
}
