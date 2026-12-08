import { describe, it, expect } from "vitest";
import { Blockchain } from "../../src/blockchain/blockchain.js";
import { calculateHash } from "../../src/blockchain/block.js";

describe("Blockchain initialization", () => {
  it("should initialize the chain with a valid genesis block", () => {
    const blockchain = new Blockchain();

    expect(blockchain.chain).toHaveLength(1);

    const genesis = blockchain.chain[0];

    expect(genesis.index).toBe(0);
    expect(genesis.previousHash).toBe("0");
    expect(genesis.transactions).toEqual([]);
    expect(genesis.hash).toBe(calculateHash(genesis));
  });

  it("should initialize with no pending transactions", () => {
    const blockchain = new Blockchain();

    expect(blockchain.pendingTransactions).toEqual([]);
  });
});