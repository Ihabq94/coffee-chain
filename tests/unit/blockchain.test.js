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
describe("Mining pending transactions", () => {
  it("should mine pending transactions and add a new block", () => {
    const blockchain = new Blockchain();

    const transaction1 = {
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "COFFEE-001",
      weightKg: 50,
    };

    const transaction2 = {
      sender: "Roastery",
      recipient: "Cafe",
      batchId: "COFFEE-002",
      weightKg: 75,
    };

    blockchain.addTransaction(transaction1);
    blockchain.addTransaction(transaction2);

    const newBlock = blockchain.minePendingTransactions();

    expect(blockchain.chain).toHaveLength(2);
    expect(newBlock.index).toBe(1);
    expect(newBlock.transactions).toEqual([transaction1, transaction2]);
    expect(newBlock.previousHash).toBe(blockchain.chain[0].hash);
    expect(newBlock.hash.startsWith("0")).toBe(true);
    expect(newBlock.hash).toBe(calculateHash(newBlock));
    expect(blockchain.chain[1]).toBe(newBlock);
    expect(blockchain.pendingTransactions).toEqual([]);
  });
});
describe("Blockchain validation", () => {
  function createMinedBlockchain() {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "COFFEE-001",
      weightKg: 50,
    });

    blockchain.minePendingTransactions();

    return blockchain;
  }

  it("should return true for a valid blockchain", () => {
    const blockchain = createMinedBlockchain();

    expect(blockchain.isChainValid()).toBe(true);
  });

  it("should detect tampered transaction data", () => {
    const blockchain = createMinedBlockchain();

    blockchain.chain[1].transactions[0].weightKg = 999;

    expect(blockchain.isChainValid()).toBe(false);
  });

  it("should detect an invalid previous hash", () => {
    const blockchain = createMinedBlockchain();

    const block = blockchain.chain[1];
    block.previousHash = "invalid-hash";
    block.hash = calculateHash(block);
    block.mineBlock(2);
    // Recalculate the hash to isolate the broken chain link.
    expect(block.hash).toBe(calculateHash(block));

    expect(blockchain.isChainValid()).toBe(false);
  });
});
