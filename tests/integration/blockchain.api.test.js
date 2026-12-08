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
describe("POST /mine", () => {
  it("should mine pending transactions and return the new block", async () => {
    const blockchain = new Blockchain();
    const app = createApp(blockchain);

    const transaction = {
      sender: "Coffee Farm",
      recipient: "Roastery",
      batchId: "COFFEE-001",
      weightKg: 50,
    };

    await request(app).post("/transactions").send(transaction).expect(201);

    const response = await request(app).post("/mine");

    expect(response.status).toBe(201);
    expect(response.body.index).toBe(1);
    expect(response.body.transactions).toEqual([transaction]);
    expect(response.body.previousHash).toBe(blockchain.chain[0].hash);
    expect(response.body.hash.startsWith("0")).toBe(true);
    expect(blockchain.chain).toHaveLength(2);
    expect(response.body).toEqual(blockchain.chain[1]);
    expect(blockchain.pendingTransactions).toEqual([]);
    expect(blockchain.isChainValid()).toBe(true);
  });
});
describe("Transaction input validation", () => {
  const validTransaction = {
    sender: "Coffee Farm",
    recipient: "Roastery",
    batchId: "COFFEE-001",
    weightKg: 50,
  };

  it.each([
    ["missing sender", { sender: undefined }],
    ["empty recipient", { recipient: " " }],
    ["missing batchId", { batchId: undefined }],
    ["invalid batchId type", { batchId: 123 }],
    ["missing weight", { weightKg: undefined }],
    ["zero weight", { weightKg: 0 }],
    ["negative weight", { weightKg: -10 }],
    ["invalid weight type", { weightKg: "50" }],
  ])("should reject a transaction with %s", async (_, changes) => {
    const blockchain = new Blockchain();
    const app = createApp(blockchain);

    const response = await request(app)
      .post("/transactions")
      .send({ ...validTransaction, ...changes });

    expect(response.status).toBe(400);
    expect(response.body.error).toEqual(expect.any(String));
    expect(blockchain.pendingTransactions).toHaveLength(0);
  });
});
describe("Mining error handling", () => {
  it("should reject mining when there are no pending transactions", async () => {
    const blockchain = new Blockchain();
    const app = createApp(blockchain);

    const response = await request(app).post("/mine");

    expect(response.status).toBe(400);
    expect(response.body.error).toEqual(expect.any(String));
    expect(blockchain.chain).toHaveLength(1);
    expect(blockchain.pendingTransactions).toEqual([]);
  });
});