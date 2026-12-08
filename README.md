# CoffeeChain

A Proof-of-Work blockchain REST API for Fair Trade coffee supply chain traceability, built with Node.js, Express, and Test-Driven Development (TDD).

## Project Overview

CoffeeChain is an educational blockchain backend designed to record coffee shipments throughout the supply chain, from coffee farms to roasteries and cafés.

Each shipment is represented as a transaction. Transactions are collected in a pending transaction pool and recorded in dynamically generated blocks using a Proof-of-Work mechanism.

The blockchain uses SHA-256 hashing and links each block to the previous block, allowing changes to recorded transaction data and broken chain links to be detected.

## Features

- SHA-256 block hashing using Node.js Crypto.
- Proof-of-Work mining algorithm.
- Automatic genesis block initialization.
- Pending transaction management.
- Dynamic block generation.
- Blockchain integrity validation.
- REST API with three endpoints.
- Transaction input validation middleware.
- Error handling for mining without pending transactions.
- Environment-based mining difficulty.
- Unit and integration testing.
- Test-Driven Development with documented RED-GREEN commits.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| JavaScript (ES Modules) | Programming language |
| Node.js | Runtime environment |
| Express | REST API framework |
| Node.js Crypto | SHA-256 hashing |
| Vitest | Automated testing |
| Supertest | HTTP integration testing |
| V8 Coverage | Code coverage reporting |
| Git and GitHub | Version control |

## Project Structure

```text
coffee-chain/
├── src/
│   ├── blockchain/
│   │   ├── block.js
│   │   └── blockchain.js
│   ├── middleware/
│   │   └── validateTransaction.js
│   ├── app.js
│   └── server.js
├── tests/
│   ├── unit/
│   │   ├── block.test.js
│   │   ├── blockchain.test.js
│   │   └── difficulty.test.js
│   └── integration/
│       └── blockchain.api.test.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

The blockchain logic is separated from the Express application and the server entry point. This separation makes the application easier to maintain and allows integration testing without manually starting the HTTP server.

## Installation

### Prerequisites

- Node.js 22 or later recommended.
- npm.
- Git.

### Clone the repository

```bash
git clone https://github.com/Ihabq94/coffee-chain.git
cd coffee-chain
```

### Install dependencies

```bash
npm ci
```

### Start the server

```bash
npm start
```

The API is available at:

```text
http://localhost:3000
```

For development with automatic restart:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| GET | /blockchain | Retrieve the entire blockchain | 200 |
| POST | /transactions | Add a pending coffee transaction | 201 |
| POST | /mine | Mine pending transactions into a new block | 201 |

### GET /blockchain

Returns the entire blockchain, including the genesis block and all mined blocks.

```bash
curl -i http://localhost:3000/blockchain
```

### POST /transactions

Validates and adds a coffee shipment to the pending transaction pool.

```bash
curl -i -X POST http://localhost:3000/transactions \
  -H "Content-Type: application/json" \
  -d '{"sender":"Coffee Farm","recipient":"Roastery","batchId":"COFFEE-001","weightKg":50}'
```

Example response:

```json
{
  "sender": "Coffee Farm",
  "recipient": "Roastery",
  "batchId": "COFFEE-001",
  "weightKg": 50
}
```

### POST /mine

Mines all pending transactions, creates a new block, adds it to the blockchain, clears the pending transaction pool, and returns the newly created block.

```bash
curl -i -X POST http://localhost:3000/mine
```

Example block structure:

```json
{
  "index": 1,
  "timestamp": 1796750423372,
  "transactions": [
    {
      "sender": "Coffee Farm",
      "recipient": "Roastery",
      "batchId": "COFFEE-001",
      "weightKg": 50
    }
  ],
  "previousHash": "af9b95e311f6657ec550efdc37d47295b6de2cba3721ca2281c883da3342a458",
  "nonce": 28,
  "hash": "00110078128217ffeca7d8427b0c7abfc4c03ae2258e638ab487fc53c3d53003"
}
```

This example was captured during manual API testing.

## Input Validation

The transaction validation middleware checks all required fields before a transaction is added to the pending transaction pool.

| Field | Validation |
| --- | --- |
| sender | Non-empty string |
| recipient | Non-empty string |
| batchId | Non-empty string |
| weightKg | Finite positive number |

Invalid transactions return HTTP 400 Bad Request and are not added to the pending transaction pool.

Example error response:

```json
{
  "error": "Weight must be a positive number."
}
```

Mining without pending transactions also returns HTTP 400 Bad Request:

```json
{
  "error": "No pending transactions to mine."
}
```

## Proof-of-Work

Each block contains:

- index
- timestamp
- transactions
- previousHash
- nonce
- hash

The SHA-256 hash is calculated from the block's index, timestamp, transactions, previous hash, and nonce.

During mining, a while loop increments the nonce and recalculates the hash until it begins with the required number of leading zeros.

### Environment-Based Difficulty

Mining difficulty is configured using the NODE_ENV environment variable.

| Environment | Difficulty | Required prefix |
| --- | --- | --- |
| Testing | 1 | 0 |
| Production / Development | 2 | 00 |

The lower testing difficulty reduces mining time during automated tests.

The server port can also be configured using the PORT environment variable. The default port is 3000.

## Blockchain Integrity Validation

The Blockchain class provides an isChainValid() method.

Starting from block index 1, the method checks:

1. Whether the stored block hash matches its recalculated SHA-256 hash.
2. Whether the previousHash matches the hash of the preceding block.

The method returns false if either check fails. Otherwise, it returns true.

Automated tests verify valid chains, modified transaction data, and broken previous hash links.

## Automated Testing

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

The project contains 24 automated tests:

| Test File | Tests |
| --- | ---: |
| block.test.js | 2 |
| blockchain.test.js | 7 |
| difficulty.test.js | 2 |
| blockchain.api.test.js | 13 |
| Total | 24 |

All 24 tests passed during final automated testing.

## Code Coverage

Run the coverage report:

```bash
npm run test:coverage
```

The coverage configuration includes all JavaScript files inside the src directory.

### Coverage Results

| Metric | Coverage |
| --- | ---: |
| Statements | 93.33% |
| Branches | 90.00% |
| Functions | 92.85% |
| Lines | 93.22% |

All four overall coverage metrics exceed the required 80% threshold.

The server entry point is included in the coverage calculation, although it is verified manually rather than through automated tests.

## Test-Driven Development (TDD)

The project was developed using the RED-GREEN approach.

- RED: Write a failing test before implementing the required functionality.
- GREEN: Implement the functionality and verify that the tests pass.

The Git history documents 12 RED-GREEN development cycles.

| Feature | RED Commit | GREEN Commit |
| --- | --- | --- |
| SHA-256 hashing | [91f23c0](https://github.com/Ihabq94/coffee-chain/commit/91f23c0) | [91a5272](https://github.com/Ihabq94/coffee-chain/commit/91a5272) |
| Proof-of-Work mining | [634d72f](https://github.com/Ihabq94/coffee-chain/commit/634d72f) | [b4d2054](https://github.com/Ihabq94/coffee-chain/commit/b4d2054) |
| Blockchain initialization | [c6bdf31](https://github.com/Ihabq94/coffee-chain/commit/c6bdf31) | [61949c8](https://github.com/Ihabq94/coffee-chain/commit/61949c8) |
| Pending transactions | [a0f9c25](https://github.com/Ihabq94/coffee-chain/commit/a0f9c25) | [059bdce](https://github.com/Ihabq94/coffee-chain/commit/059bdce) |
| Dynamic block generation | [cf932fd](https://github.com/Ihabq94/coffee-chain/commit/cf932fd) | [6a88136](https://github.com/Ihabq94/coffee-chain/commit/6a88136) |
| Blockchain validation | [87c0238](https://github.com/Ihabq94/coffee-chain/commit/87c0238) | [2c2cd27](https://github.com/Ihabq94/coffee-chain/commit/2c2cd27) |
| Environment-based difficulty | [9105bc9](https://github.com/Ihabq94/coffee-chain/commit/9105bc9) | [7b10a0b](https://github.com/Ihabq94/coffee-chain/commit/7b10a0b) |
| GET blockchain endpoint | [9412808](https://github.com/Ihabq94/coffee-chain/commit/9412808) | [c1f69d8](https://github.com/Ihabq94/coffee-chain/commit/c1f69d8) |
| POST transactions endpoint | [a670aa8](https://github.com/Ihabq94/coffee-chain/commit/a670aa8) | [9e4709f](https://github.com/Ihabq94/coffee-chain/commit/9e4709f) |
| POST mine endpoint | [709d983](https://github.com/Ihabq94/coffee-chain/commit/709d983) | [8243a50](https://github.com/Ihabq94/coffee-chain/commit/8243a50) |
| Transaction input validation | [ca76f8b](https://github.com/Ihabq94/coffee-chain/commit/ca76f8b) | [3ab228c](https://github.com/Ihabq94/coffee-chain/commit/3ab228c) |
| Mining error handling | [cd83556](https://github.com/Ihabq94/coffee-chain/commit/cd83556) | [bb1630d](https://github.com/Ihabq94/coffee-chain/commit/bb1630d) |

## Manual API Testing

The running server was manually tested using curl.

| Test Scenario | Result |
| --- | --- |
| Retrieve the initial blockchain | Passed |
| Submit a farm-to-roastery shipment | Passed |
| Mine the first block | Passed |
| Submit a roastery-to-café shipment | Passed |
| Mine the second block | Passed |
| Retrieve and inspect the complete blockchain | Passed |
| Reject a transaction with negative weight | Passed |
| Reject mining without pending transactions | Passed |

The same batch ID, COFFEE-001, was used to demonstrate coffee shipment traceability across the supply chain.

```text
Coffee Farm
    |
    v
Roastery
    |
    v
Cafe
```

Both mined blocks contained valid leading-zero hashes, and their previousHash values matched the hashes of their preceding blocks.

## Project Limitations

This project is an educational blockchain implementation rather than a production-ready distributed blockchain network.

- Blockchain data is stored in memory and resets when the server restarts.
- Peer-to-peer networking and distributed consensus are not implemented.
- Authentication and digital signatures are not implemented.
- Mining is performed synchronously.
- Chain validation checks block hashes and previous hash links, but does not independently validate the genesis block or the mining difficulty of every block.
- The API validates transaction input but does not independently verify Fair Trade certification or real-world shipment authenticity.

## Author

Ihab Qusad

Blockchain Developer Student

Medieinstitutet — BCU25D

Course assignment: Inl 1 — Blockchain Backend