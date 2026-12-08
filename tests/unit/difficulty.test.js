import { describe, it, expect, vi, afterEach } from "vitest";
import { Blockchain } from "../../src/blockchain/blockchain.js";
import { Block } from "../../src/blockchain/block.js";

describe("Mining difficulty configuration", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("should use difficulty 1 in the test environment", () => {
    vi.stubEnv("NODE_ENV", "test");

    const blockchain = new Blockchain();
    const mineSpy = vi.spyOn(Block.prototype, "mineBlock");

    blockchain.minePendingTransactions();

    expect(mineSpy).toHaveBeenCalledWith(1);
    expect(blockchain.difficulty).toBe(1);
  });

  it("should use difficulty 2 in the production environment", () => {
    vi.stubEnv("NODE_ENV", "production");

    const blockchain = new Blockchain();
    const mineSpy = vi.spyOn(Block.prototype, "mineBlock");

    blockchain.minePendingTransactions();

    expect(mineSpy).toHaveBeenCalledWith(2);
    expect(blockchain.difficulty).toBe(2);
  });
});
