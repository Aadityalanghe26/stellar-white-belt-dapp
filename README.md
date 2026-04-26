# Stellar Pay – Simple Payment dApp

A beginner-friendly XLM payment dApp built on Stellar Testnet for Level 1 – White Belt.

## Project Description

Stellar Pay lets you connect your Freighter wallet, check your XLM balance, and send XLM to any Stellar address on the testnet. It includes one-click Friendbot funding for new accounts and shows real-time transaction feedback with a link to Stellar Expert.

## Features

- Connect / disconnect Freighter wallet
- Display XLM balance with refresh
- Fund account via Friendbot (testnet faucet)
- Send XLM to any Stellar testnet address
- Success state with transaction hash
- Failure state with error message
- Link to view transaction on Stellar Expert

## Tech Stack

- React + Vite
- @stellar/stellar-sdk
- @stellar/freighter-api

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [Freighter Wallet](https://www.freighter.app/) browser extension
- Freighter set to **Testnet** network

### Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/Aadityalanghe26/stellar-white-belt-dapp.git

# 2. Navigate into the project
cd stellar-white-belt-dapp

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Using the App

1. Make sure Freighter is installed and set to **Testnet**
2. Click **Connect Freighter Wallet** and approve in the popup
3. Click **Fund with Friendbot** to receive 10,000 testnet XLM
4. Enter a destination address and amount, click **Send XLM**
5. Approve the transaction in Freighter
6. View the transaction hash and link to Stellar Expert

## Screenshots

### Wallet Connected State
![Wallet Connected](screenshots/wallet-connected.png)

### Balance Displayed
![Balance Display](screenshots/balance.png)

### Successful Testnet Transaction
![Transaction Success](screenshots/transaction-success.png)

### Transaction Result Shown to User
![Transaction Result](screenshots/transaction-result.png)

## Live Demo

https://stellar-white-belt-dapp-eight.vercel.app

## Network

All transactions run on **Stellar Testnet** — no real funds involved.
