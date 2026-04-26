# Stellar Pay – Level 1 White Belt dApp

A simple XLM payment dApp built on Stellar Testnet.

## Features

- Connect / disconnect Freighter wallet
- Display XLM balance
- Fund account via Friendbot (testnet faucet)
- Send XLM to any Stellar address on testnet
- Transaction feedback with hash + Stellar Expert link

## Tech Stack

- React + Vite
- [@stellar/stellar-sdk](https://github.com/stellar/js-stellar-sdk)
- [@stellar/freighter-api](https://github.com/stellar/freighter)

## Setup

1. Install [Freighter wallet](https://www.freighter.app/) browser extension
2. Set Freighter network to **Testnet**

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Usage

1. Click **Connect Freighter Wallet**
2. If your account is unfunded, click **Fund with Friendbot**
3. Enter a destination address and amount, click **Send XLM**
4. View the transaction on Stellar Expert via the link shown

## Network

All transactions run on **Stellar Testnet** — no real funds involved.
