import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import { calculateHash, Block } from "../../src/blockchain/block.js";

describe("Block hashing", () => {
  it("should generate the correct SHA-256 hash", () => {
    const block = {
      index: 1,
      timestamp: 1000,
      transactions: [],
      previousHash: "0",
      nonce: 0,
    };

    const expectedHash = createHash("sha256")
      .update('[1,1000,[],"0",0]')
      .digest("hex");

    expect(calculateHash(block)).toBe(expectedHash);
  });
});
describe("Proof-of-Work mining", () => {
  it("should mine a block with a hash matching the difficulty", () => {
    const block = new Block({
      index: 1,
      timestamp: 1000,
      transactions: [],
      previousHash: "0",
    });

    block.mineBlock(1);

    expect(block.hash.startsWith("0")).toBe(true);
    expect(block.hash).toBe(calculateHash(block));
    expect(block.nonce).toBeGreaterThan(0);
  });
});