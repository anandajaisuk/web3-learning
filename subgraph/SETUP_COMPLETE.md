# The Graph Setup - Quick Start

## ✅ สิ่งที่ทำเสร็จแล้ว:
1. ✅ สร้าง directory `abis`
2. ✅ Copy ABI file
3. ✅ อัปเดต subgraph.yaml
4. ✅ อัปเดต schema.graphql
5. ✅ อัปเดต event handler

## 📋 ขั้นตอนต่อไป:

### 1. Install Dependencies
```bash
cd subgraph
npm install
```

### 2. Generate Code
```bash
npm run codegen
```

### 3. Build Subgraph
```bash
npm run build
```

### 4. Deploy to The Graph Studio

1. ไปที่ https://thegraph.com/studio/
2. สร้าง subgraph ใหม่
3. Copy deploy key
4. Authenticate:
```bash
graph auth --studio YOUR_DEPLOY_KEY
```

5. Deploy:
```bash
npm run deploy
```

## 📝 หมายเหตุ:

- Event signature อัปเดตแล้ว: `MemeMinted(indexed uint256,indexed address,string,string,bytes32)`
- Contract address: `0x079915EEDAe0A55D59AF8e35Dd75ce1e34F8b3Ee`
- Start block: `0` (หรืออัปเดตเป็น block ที่ deploy ถ้ารู้)

## 🔍 Query Example:

```graphql
query GetNFTs {
  nFTs(first: 1000, orderBy: mintedAt, orderDirection: desc) {
    id
    tokenId
    name
    imageUri
    creator
    transactionHash
    mintedAt
  }
}
```

