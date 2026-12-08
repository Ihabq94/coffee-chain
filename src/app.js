import express from "express";
import { Blockchain } from "./blockchain/blockchain.js";
import { validateTransaction } from "./middleware/validateTransaction.js";

export function createApp(blockchain = new Blockchain()) {
  const app = express();

  app.use(express.json());

  app.get("/blockchain", (req, res) => {
    res.status(200).json(blockchain.chain);
  });

  app.post("/transactions", validateTransaction, (req, res) => {
    const transaction = req.body;

    blockchain.addTransaction(transaction);

    res.status(201).json(transaction);
  });

  app.post("/mine", (req, res) => {
    if (blockchain.pendingTransactions.length === 0) {
      return res.status(400).json({
        error: "No pending transactions to mine.",
      });
    }

    const newBlock = blockchain.minePendingTransactions();

    res.status(201).json(newBlock);
  });

  return app;
}