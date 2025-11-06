# Web3 Meme NFT Platform

A decentralized application (DApp) for creating and minting meme images as NFTs on the Ethereum Sepolia testnet. Built with Next.js, Web3 technologies, and The Graph for scalable data indexing.

## 🎯 Overview

This platform allows users to:
- Upload meme images to IPFS (decentralized storage)
- Mint them as ERC-721 NFTs on Ethereum Sepolia testnet
- View their NFT collection with transaction details
- Query NFT data efficiently using The Graph protocol

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend (Next.js)                      │
│  - React Components (shadcn/ui)                              │
│  - State Management (Zustand)                                │
│  - Web3 Integration (Wagmi + Viem)                           │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ API Calls
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Next.js API Routes                        │
│  - /api/ipfs/upload      → Upload image to IPFS             │
│  - /api/ipfs/metadata    → Upload metadata to IPFS          │
│  - /api/image-proxy      → Proxy IPFS images (CORS)         │
└─────────────────────────────────────────────────────────────┘
                            │
                            │
        ┌───────────────────┴───────────────────┐
        │                                       │
        ▼                                       ▼
┌───────────────────┐              ┌───────────────────┐
│   Pinata IPFS      │              │  Smart Contract    │
│   - Image Storage  │              │  (MemeNFT.sol)     │
│   - Metadata       │              │  - ERC721 Standard │
│   - Custom Gateway │              │  - Mint NFTs       │
└───────────────────┘              └───────────────────┘
                                            │
                                            │ Events
                                            ▼
                                   ┌───────────────────┐
                                   │   The Graph       │
                                   │   - Index Events  │
                                   │   - GraphQL API   │
                                   └───────────────────┘
                                            │
                                            │ Query
                                            ▼
                                   ┌───────────────────┐
                                   │   Frontend        │
                                   │   - Display NFTs  │
                                   └───────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **Zustand** - Lightweight state management

### Web3
- **Wagmi** - React hooks for Ethereum
- **Viem** - TypeScript Ethereum library
- **MetaMask** - Wallet integration

### Blockchain
- **Hardhat** - Ethereum development environment
- **Solidity** - Smart contract language
- **OpenZeppelin** - Secure smart contract libraries
- **ERC-721** - NFT standard

### Storage & Indexing
- **Pinata** - IPFS pinning service
- **IPFS** - Decentralized file storage
- **The Graph** - Decentralized indexing protocol
- **GraphQL** - Query language for APIs
- **Apollo Client** - GraphQL client

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Axios** - HTTP client

## ✨ Features

- 🔐 **Wallet Integration** - Connect with MetaMask
- 📤 **IPFS Upload** - Upload images to decentralized storage
- 🎨 **NFT Minting** - Create ERC-721 NFTs on Sepolia testnet
- 📊 **NFT Gallery** - View all minted NFTs
- 🔗 **Transaction Tracking** - View transaction hashes and Etherscan links
- ⚡ **Fast Queries** - Use The Graph for efficient data fetching
- 🎯 **Scalable** - Handles high traffic with The Graph indexing
- 🔄 **Real-time Updates** - Auto-refresh after minting

## 📁 Project Structure

```
web3-learning/
├── app/                      # Next.js App Router
│   ├── api/                  # API routes
│   │   ├── ipfs/            # IPFS upload endpoints
│   │   └── image-proxy/      # Image proxy for CORS
│   ├── page.tsx             # Main page component
│   ├── layout.tsx           # Root layout
│   └── providers.tsx       # Wagmi providers
├── components/              # React components
│   └── ui/                  # shadcn/ui components
├── contracts/              # Smart contracts
│   ├── contracts/          # Solidity source files
│   ├── scripts/            # Deployment scripts
│   └── artifacts/          # Compiled contracts
├── lib/                    # Utility libraries
│   ├── config.ts          # Contract configuration
│   ├── graphql.ts         # The Graph client
│   └── wagmi.ts           # Wagmi configuration
├── store/                  # Zustand stores
│   ├── nftStore.ts        # NFT state management
│   └── web3Store.ts       # Web3 state management
├── subgraph/              # The Graph subgraph
│   ├── schema.graphql     # GraphQL schema
│   ├── subgraph.yaml      # Subgraph configuration
│   └── src/               # Event handlers
└── public/                # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MetaMask browser extension
- Sepolia testnet ETH (get from [faucets](https://sepoliafaucet.com/))
- Pinata account (for IPFS)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd web3-learning
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
### Smart Contract Deployment

1. **Navigate to contracts directory**
```bash
cd contracts
npm install
```

2. **Configure Hardhat**
Update `hardhat.config.js` with your RPC URL and private key.

3. **Deploy contract**
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

4. **Update contract address**
Copy the deployed contract address and update it in `.env.local` and `subgraph/subgraph.yaml`.

### The Graph Subgraph Setup

1. **Navigate to subgraph directory**
```bash
cd subgraph
npm install
```

2. **Update contract address**
Edit `subgraph.yaml` and set the correct contract address.

3. **Generate and build**
```bash
npm run codegen
npm run build
```

4. **Deploy to The Graph Studio**
```bash
# Authenticate
graph auth --studio YOUR_DEPLOY_KEY

# Deploy
npm run deploy
```

5. **Publish subgraph** (for faster syncing)
- Go to [The Graph Studio](https://thegraph.com/studio/)
- Click "Publish" on your subgraph
- Update the subgraph URL in `.env.local`

### Run the Application

1. **Start development server**
```bash
npm run dev
```

2. **Open browser**
Navigate to [http://localhost:3000](http://localhost:3000)

3. **Connect wallet**
- Click "Connect MetaMask"
- Approve the connection
- Make sure you're on Sepolia testnet

## 📖 Usage

### Minting an NFT

1. **Connect your wallet** using MetaMask
2. **Fill in NFT details**:
   - Meme Name
   - Description
   - Upload image file
3. **Click "Mint NFT"**
4. **Approve transaction** in MetaMask
5. **Wait for confirmation** (usually 10-30 seconds)
6. **View your NFT** in the gallery below

### Viewing NFTs

- All minted NFTs are automatically displayed in the gallery
- Each NFT shows:
  - Image preview
  - Name and description
  - Transaction hash (clickable link to Etherscan)
  - Creator address

### Transaction Details

- Click the transaction hash to view on Etherscan
- Copy transaction hash to clipboard
- View full transaction details

## 🔗 How Components Connect

### 1. **Frontend ↔ Smart Contract**
- **Wagmi** handles wallet connections
- **Viem** encodes/decodes contract calls
- **useWriteContract** hook sends mint transactions
- **useWaitForTransactionReceipt** waits for confirmation

### 2. **Frontend ↔ IPFS**
- **Next.js API Routes** (`/api/ipfs/upload`) upload images
- **Pinata API** pins files to IPFS
- Returns IPFS hash and gateway URL
- Custom gateway domain avoids CORS issues

### 3. **Smart Contract ↔ The Graph**
- Contract emits `MemeMinted` events
- **The Graph indexer** listens to events
- Indexes data into GraphQL schema
- Provides fast query API

### 4. **Frontend ↔ The Graph**
- **Apollo Client** queries GraphQL API
- **fetchNFTsFromGraph()** fetches all NFTs
- No RPC limits, fast queries
- Auto-refreshes after minting

### 5. **Image Display**
- IPFS images served via custom Pinata gateway
- Avoids browser ORB (Opaque Response Blocking) issues
- Fallback placeholder if image fails to load

## 🎨 Key Features Explained

### IPFS Storage
- Images and metadata stored on IPFS (decentralized)
- Pinata provides reliable pinning service
- Custom gateway domain for better CORS support

### The Graph Indexing
- Indexes all `MemeMinted` events from the contract
- Creates `NFT` and `MemeMinted` entities
- Provides GraphQL API for querying
- Scales to handle 100,000+ users/day

### Transaction Hash Storage
- Transaction hash stored in contract state
- Also indexed by The Graph
- Always available, never lost

## 🐛 Troubleshooting

### Images not loading
- Check Pinata gateway configuration
- Verify custom gateway domain is set correctly
- Check browser console for CORS errors

### NFTs not appearing
- Verify The Graph subgraph is synced
- Check contract address matches in subgraph.yaml
- Wait a few minutes after minting for indexing

### Transaction fails
- Ensure you have Sepolia ETH for gas
- Check you're on Sepolia testnet
- Verify contract address is correct

## 📚 Additional Resources

- [The Graph Documentation](https://thegraph.com/docs/)
- [Wagmi Documentation](https://wagmi.sh/)
- [Pinata Documentation](https://docs.pinata.cloud/)
- [Hardhat Documentation](https://hardhat.org/docs)

## 📝 License

This project is for educational purposes.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

Built with ❤️ using Next.js, Web3, and The Graph
