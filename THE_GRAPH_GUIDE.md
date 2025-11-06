# The Graph Setup Guide

## ทำไมใช้ The Graph?

### ข้อดี:
1. ✅ **ไม่ต้องแก้ Contract** - ใช้ contract เดิมได้เลย
2. ✅ **Query เร็ว** - Index data ไว้แล้ว
3. ✅ **ไม่มี RPC Limit** - Query ได้ไม่จำกัด
4. ✅ **Scale ได้ดี** - รองรับ 100,000+ users
5. ✅ **GraphQL API** - Query ง่าย

### ข้อเสีย:
- ต้อง setup indexer (ครั้งเดียว)
- ต้องเขียน subgraph (1 ครั้ง)

## Architecture

```
┌─────────────────────────────────────┐
│   MemeNFT Contract (เดิม)          │
│   - Mint NFTs                       │
│   - Emit Events                     │
└─────────────────────────────────────┘
           │
           │ Events
           ▼
┌─────────────────────────────────────┐
│   The Graph Indexer                 │
│   - Index events                    │
│   - Store in database               │
└─────────────────────────────────────┘
           │
           │ GraphQL API
           ▼
┌─────────────────────────────────────┐
│   Frontend                          │
│   - Query NFTs                      │
│   - Fast & unlimited                │
└─────────────────────────────────────┘
```

## Setup Steps

### 1. Install Graph CLI
```bash
npm install -g @graphprotocol/graph-cli
```

### 2. Initialize Subgraph
```bash
graph init --studio meme-nft
```

### 3. Deploy Subgraph
```bash
graph deploy --studio meme-nft
```

## Query Example

### Before (RPC):
```typescript
// ❌ ช้า, มี limit
const events = await publicClient.getLogs({
  fromBlock: 0,
  // Limited to 10000 blocks
})
```

### After (The Graph):
```typescript
// ✅ เร็ว, ไม่มี limit
const { data } = await client.query({
  query: gql`
    query GetNFTs {
      memeMinteds(first: 1000) {
        id
        tokenId
        creator
        name
        imageUri
        transactionHash
        blockTimestamp
      }
    }
  `
})
```

## Cost

### The Graph:
- **Free tier**: 100,000 queries/month
- **Paid**: $0.0001 per query (ถ้าเกิน)

### RPC:
- **Free**: Limited (10000 blocks)
- **Paid**: $0.01 per 1000 requests

## สรุป

✅ **ใช้ The Graph ดีกว่า** เพราะ:
- ไม่ต้องแก้ contract
- Query เร็วและไม่มี limit
- Scale ได้ดี
- Setup ครั้งเดียวใช้ได้ตลอด

