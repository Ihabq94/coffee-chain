import { Block } from "./block.js";

export class Blockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()];
    this.pendingTransactions = [];
  }

  createGenesisBlock() {
    return new Block({
      index: 0,
      timestamp: 0,
      transactions: [],
      previousHash: "0",
    });
  }

  addTransaction(transaction) {
    this.pendingTransactions.push(transaction);
  }

  minePendingTransactions() {
    // Mining logic will be implemented in the GREEN phase.
  }
}
