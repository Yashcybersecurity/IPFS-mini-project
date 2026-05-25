# IPFS-Ethereum Integration Project

A decentralized file storage system that combines IPFS (InterPlanetary File System) with Ethereum smart contracts.

## Overview

This project demonstrates how to:
- Upload files to IPFS and obtain their content identifiers (CIDs)
- Store CIDs on the Ethereum blockchain
- Retrieve stored CIDs and access files from IPFS

## Project Structure

```
ipfs-eth-project/
├── package.json              # Dependencies and scripts
├── .env                      # Environment variables
├── .gitignore               # Git ignore rules
├── sample.txt               # Test file for upload
├── scripts/
│   ├── upload.js            # Upload file to IPFS
│   ├── storeCID.js          # Store CID in Ethereum
│   └── getCID.js            # Retrieve CID from Ethereum
├── contracts/
│   └── IPFSStorage.sol      # Smart contract for storing CIDs
└── README.md                # This file
```

## Installation

1. Clone or initialize the project:
```bash
cd ipfs-eth-project
npm install
```

2. Set up environment variables:
```bash
cp .env .env.local
# Edit .env.local with your credentials
```

## Usage

### Upload File to IPFS
```bash
npm run upload
```

### Store CID on Ethereum
```bash
npm run store
```

### Retrieve CID from Ethereum
```bash
npm run retrieve
```

## Requirements

- Node.js (v14 or higher)
- IPFS node running locally or access to an IPFS gateway
- Ethereum wallet with some ETH for gas fees
- Web3 provider (Infura, Alchemy, or local node)

## Configuration

Edit `.env` file with your credentials:
- `PRIVATE_KEY`: Your Ethereum account private key
- `CONTRACT_ADDRESS`: Deployed smart contract address
- `INFURA_PROJECT_ID`: Your Infura project ID
- `IPFS_API_URL`: Your IPFS API endpoint

## License

MIT
