# แก้ไข Contract Address แล้ว!

## ปัญหาที่พบ
Contract address ใน subgraph ไม่ตรงกับที่ใช้ mint:
- ❌ เก่า: `0x079915EEDAe0A55D59AF8e35Dd75ce1e34F8b3Ee`
- ✅ ใหม่: `0x82b4e939796e8f0075e1fbf546a7128b75ae07ab`

## ขั้นตอนแก้ไข

### 1. Build Subgraph ใหม่
```bash
cd subgraph
npm run codegen
npm run build
```

### 2. Deploy Subgraph ใหม่
```bash
# ถ้ายังไม่ได้ auth
graph auth --studio YOUR_DEPLOY_KEY

# Deploy
npm run deploy
```

### 3. รอให้ Sync
หลังจาก deploy แล้ว The Graph จะเริ่ม sync ตั้งแต่ block 0 ถึง block ปัจจุบัน
- Block ที่ mint NFT: `0x920f81` (hex) = `9575809` (decimal)
- อาจใช้เวลา 5-15 นาที ขึ้นอยู่กับจำนวน blocks

### 4. ตรวจสอบ Sync Status
ไปที่ The Graph Studio: https://thegraph.com/studio/
- ดู Sync Status
- รอจนกว่า "Synced" หรือ "Syncing" ถึง block ปัจจุบัน

### 5. ทดสอบ Query
หลังจาก sync แล้ว ลอง query:
```graphql
{
  nfts(first: 10, orderBy: mintedAt, orderDirection: desc) {
    id
    tokenId
    name
    imageUri
    transactionHash
  }
}
```

## หมายเหตุ
- NFTs ที่ mint ก่อนหน้านี้จะถูก index อัตโนมัติเมื่อ sync ถึง block นั้นๆ
- NFTs ใหม่ที่ mint หลังจาก sync จะแสดงทันที (ไม่ต้องรอ)

