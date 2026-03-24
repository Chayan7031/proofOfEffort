# Proof-of-Effort (POE) Protocol 🚀

[![Stellar](https://img.shields.io/badge/Network-Stellar-blue.svg)](https://stellar.org)
[![Soroban](https://img.shields.io/badge/Smart%20Contracts-Soroban-orange.svg)](https://soroban.stellar.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A decentralized **Commitment & Reward** protocol built on the Stellar Soroban network. POE enables users to stake tokens against their personal or professional goals, submit verifiable proofs of completion, and earn rewards upon successful validation.

---
# Smart Contract Rush: Competitive Goal Staking 🏁

A high-stakes, decentralized competitive platform built on the **Stellar Soroban** blockchain. Smart Contract Rush allows you to stake tokens against your missions, set intense deadlines, and race for rewards verified by on-chain Arbiters.

## Deployment Details

*   **Contract ID / Address:** `CDHU3Z3ED7AL4AYTPCUCN6BBTPE77CSNK7TWYP5D7H5R6MG4GEFLAER3`
*   **Network:** Stellar Testnet
*   **WASM Hash:** `f664d7dc737a2acd301d82a12dbc554702af3bc12347fcc1e947504899459630`
*   **Network Explorer:** [View on Stellar Expert](https://stellar.expert/explorer/testnet/tx/f6a7b377f146a5c8fdb9522a2e2630fd8de5c3b9eaefc2d00b7a699f69162e74)

### Dashboard Preview

![Dashboard Preview](./app/src/assets/dashboard.png)

### On-Chain Verification

![On-Chain Verification](./app/src/assets/labStellar.png)

## Features ✨

*   **Non-Custodial Wallet Integration:** Fast and secure mission launching using [Freighter Wallet](https://www.freighter.app/).
*   **The Rush Mechanism:** Stake XLM tokens on missions with hard, block-height-based deadlines.
*   **Certified Arbitration:** Rushes are resolved by designated Arbiters, ensuring neutral, peer-reviewed victory.
*   **Automated Treasury:** Smart contracts handle prize pools and instant reward distribution upon verification.
*   **High-Energy UI:** A premium, vibrant dashboard theme built for speed and competition.

## Project Architecture 🏗️

The project is divided into two core layers:

1.  **Soroban Contract (`/contracts/proof_of_effort`)**: Written in Rust, utilizing the latest SDK v25. It manages rush lifecycles, stake escrows, and event-driven state transitions.
2.  **Rush Dashboard (`/app`)**: A React + Vite frontend that provides real-time mission tracking and Arbiter management.

---

## Getting Started 🚀

### Prerequisites

*   [Node.js](https://nodejs.org/) (v18+)
*   [Rust](https://www.rust-lang.org/) (v1.83+)
*   [Stellar CLI](https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup)
*   [Freighter Wallet Extension](https://www.freighter.app/)

### 1. Smart Contract (Backend)

The contract is currently deployed, but you can build the WASM source locally:

1.  **Build**:
    ```bash
    cargo build --target wasm32v1-none --release
    ```
2.  **Test**:
    ```bash
    cargo test
    ```

### 2. Rush Dashboard (Frontend)

1.  Navigate to the directory:
    ```bash
    cd app
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## Connecting your Wallet
1.  Install the **Freighter extension**.
2.  Switch the network to **Testnet**.
3.  Connect to get started on your first **Rush**.

---
Built with ⚡ on **Stellar Soroban**.
Driven by **Antigravity**.
