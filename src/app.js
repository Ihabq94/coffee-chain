import express from "express";
import { Blockchain } from "./blockchain/blockchain.js";

export function createApp(blockchain = new Blockchain()) {
  const app = express();

  app.use(express.json());

  app.get("/blockchain", (req, res) => {
    res.status(200).json(blockchain.chain);
  });

  return app;
}
