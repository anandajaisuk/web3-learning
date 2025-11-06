# Solution สำหรับ Scale 100,000 users/day

## ปัญหา:
- RPC limit: 10000 blocks ต่อ query
- Transaction hash อาจหายไปถ้า mint เกิน 10000 blocks
- Query events หลายครั้งช้าและใช้ resource มาก

## วิธีแก้ (3 วิธี):

### วิธีที่ 1: เก็บ Transaction Hash ใน Contract (แนะนำที่สุด)

แก้ไข contract ให้เก็บ transaction hash ใน `memeInfo`:

```solidity
struct MemeInfo {
    string name;
    string description;
    string imageUri;
    uint256 timestamp;
    address creator;
    bytes32 transactionHash; // เพิ่ม field นี้
}
```

**ข้อดี:**
- Transaction hash เก็บใน blockchain (ไม่หาย)
- Query ได้ทันที (ไม่ต้อง query events)
- ไม่มี RPC limit

**ข้อเสีย:**
- ใช้ gas มากขึ้น (แต่ไม่มาก)

### วิธีที่ 2: ใช้ Database + Background Job

สร้าง API route ที่:
1. Query events แบบ batch (background job)
2. เก็บ transaction hash ใน database
3. Frontend query จาก database

**ข้อดี:**
- เร็ว (query จาก database)
- ไม่มี RPC limit
- Scale ได้ดี

**ข้อเสีย:**
- ต้อง setup database
- ต้องมี background job

### วิธีที่ 3: ใช้ The Graph Indexer

ใช้ The Graph เพื่อ index events:
- Index events อัตโนมัติ
- Query จาก GraphQL API
- เร็วและ scale ได้ดี

**ข้อดี:**
- เร็วมาก
- Scale ได้ดี
- ไม่ต้องจัดการเอง

**ข้อเสีย:**
- ต้อง setup indexer
- ใช้เวลา setup

## คำแนะนำ:

สำหรับ 100,000 users/day แนะนำ:
1. **วิธีที่ 1** (เก็บใน contract) - ง่ายที่สุด
2. **วิธีที่ 2** (Database) - ถ้าต้องการ performance สูงสุด
3. **วิธีที่ 3** (The Graph) - ถ้าต้องการ scale มาก

