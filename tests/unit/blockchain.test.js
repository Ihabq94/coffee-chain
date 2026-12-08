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
describe("Pending transactions", () => {
  it("should add a coffee transaction to pending transactions", () => {
    const blockchain = new Blockchain();

    const transaction = {
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "COFFEE-001",
      weightKg: 50,
    };

    blockchain.addTransaction(transaction);

    expect(blockchain.pendingTransactions).toHaveLength(1);
    expect(blockchain.pendingTransactions[0]).toEqual(transaction);
    expect(blockchain.chain).toHaveLength(1);
  });
});
