# Publish The Graph Subgraph เพื่อ Sync เร็วขึ้น

## ปัญหา
- The Graph Studio sync ช้ามาก (blocks behind มาก)
- NFT ที่ mint ไปแล้วยังไม่แสดง

## สาเหตุ
- Subgraph ยังไม่ได้ **Publish** 
- ใช้ Studio mode (Development) ที่ sync ช้า

## วิธีแก้: Publish Subgraph

### 1. ไปที่ The Graph Studio
https://thegraph.com/studio/

### 2. เลือก Subgraph ของคุณ
- คลิกที่ subgraph `meme-nft`

### 3. Publish Subgraph
- คลิกปุ่ม **"Publish"** หรือ **"Publish to The Graph Network"**
- ต้องมี GRT tokens (อาจจะต้องซื้อหรือใช้ free tier)
- ตั้งค่า:
  - **Network**: Sepolia
  - **Curator**: เลือกตัวเอง
  - **Signal**: ใส่ GRT tokens (optional)

### 4. รอให้ Publish เสร็จ
- ใช้เวลา 2-5 นาที
- จะได้ **Published URL** ใหม่

### 5. อัปเดต Frontend
อัปเดต URL ใน `.env`:
```env
NEXT_PUBLIC_SUBGRAPH_URL=https://gateway.thegraph.com/api/[YOUR_API_KEY]/subgraphs/id/[SUBGRAPH_ID]
```

หรือใช้ URL จาก The Graph Studio ที่แสดงหลัง publish

## ข้อดีของ Published Subgraph
✅ **Sync เร็ว** - ใช้ dedicated indexers
✅ **Stable** - ไม่มี downtime
✅ **Production Ready** - ใช้ได้จริง

## หมายเหตุ
- **Free Tier**: มี free tier สำหรับ testnet
- **GRT Tokens**: อาจต้องมี GRT tokens สำหรับ publish (แต่ testnet อาจจะฟรี)
- **URL เปลี่ยน**: URL จะเปลี่ยนหลัง publish

## Alternative: รอ Studio Sync
ถ้าไม่อยาก publish ตอนนี้:
- รอให้ Studio sync ต่อไป (อาจใช้เวลา 30-60 นาที)
- หรือ refresh หน้า The Graph Studio บ่อยๆ

