# Smart Contract Deployment

## Prerequisites

1. Install dependencies:
```bash
cd contracts
npm install
```

2. Set up environment variables in `.env`:
```
PRIVATE_KEY=your_private_key_without_0x_prefix
SEPOLIA_RPC_URL=https://rpc.sepolia.org
```

## Compile Contract

```bash
npx hardhat compile
```

## Deploy to Sepolia Testnet

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

After deployment, copy the contract address to `.env.local` as `NEXT_PUBLIC_CONTRACT_ADDRESS`

## Getting Sepolia ETH

1. Visit https://sepoliafaucet.com/
2. Enter your wallet address
3. Request testnet ETH

## Contract Details

- **Network**: Sepolia Testnet
- **Standard**: ERC721 (NFT)
- **Features**:
  - Mint NFTs with metadata
  - Store meme information
  - View total supply
  - Get NFT details by token ID

