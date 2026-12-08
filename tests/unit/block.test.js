import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import { calculateHash } from "../../src/blockchain/block.js";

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
