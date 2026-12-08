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
    const previousBlock = this.chain[this.chain.length - 1];

    const newBlock = new Block({
      index: this.chain.length,
      timestamp: Date.now(),
      transactions: [...this.pendingTransactions],
      previousHash: previousBlock.hash,
    });

    newBlock.mineBlock(2);

    this.chain.push(newBlock);
    this.pendingTransactions = [];

    return newBlock;
  }

  isChainValid() {
    // Validation logic will be implemented in the GREEN phase.
  }
}
