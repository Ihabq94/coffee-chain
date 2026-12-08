import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "../../src/app.js";
import { Blockchain } from "../../src/blockchain/blockchain.js";

describe("GET /blockchain", () => {
  it("should return the blockchain with its genesis block", async () => {
    const app = createApp();

    const response = await request(app).get("/blockchain");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].index).toBe(0);
    expect(response.body[0].previousHash).toBe("0");
  });

  it("should return the entire blockchain including mined blocks", async () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "COFFEE-001",
      weightKg: 50,
    });

    blockchain.minePendingTransactions();

    const app = createApp(blockchain);
    const response = await request(app).get("/blockchain");

    expect(response.status).toBe(200);
    expect(response.body).toEqual(blockchain.chain);
  });
});
describe("POST /transactions", () => {
  it("should accept and store a new coffee transaction", async () => {
    const blockchain = new Blockchain();
    const app = createApp(blockchain);

    const transaction = {
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "COFFEE-001",
      weightKg: 50,
    };

    const response = await request(app).post("/transactions").send(transaction);

    expect(response.status).toBe(201);
    expect(response.body).toEqual(transaction);
    expect(blockchain.pendingTransactions).toHaveLength(1);
    expect(blockchain.pendingTransactions[0]).toEqual(transaction);
    expect(blockchain.chain).toHaveLength(1);
  });
});
