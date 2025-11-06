# แก้ปัญหา RPC Timeout

## ปัญหา:
- RPC endpoint ไม่ตอบสนองหรือช้า
- Error: HeadersTimeoutError หรือ Invalid JSON-RPC response

## วิธีแก้:

### 1. ตั้งค่า RPC URL ใน .env

เปิดไฟล์ `contracts/.env` และเพิ่มหรือแก้ไข:

```env
PRIVATE_KEY=your_private_key_here
SEPOLIA_RPC_URL=https://1rpc.io/sepolia
```

### 2. RPC Endpoints ที่แนะนำ (เลือกใช้ตัวใดตัวหนึ่ง):

**Option 1: 1RPC** (แนะนำ - ฟรี, เสถียร):
```
SEPOLIA_RPC_URL=https://1rpc.io/sepolia
```

**Option 2: Alchemy Demo**:
```
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/demo
```

**Option 3: PublicNode**:
```
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
```

**Option 4: ใช้ Infura/Alchemy API Key ของคุณเอง** (แนะนำสำหรับ production):
- สร้างบัญชีที่ https://infura.io/ หรือ https://www.alchemy.com/
- สร้าง Sepolia project
- ใช้ API key ของคุณ:
```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_API_KEY
```

### 3. หลังจากตั้งค่าแล้ว:

ลอง deploy อีกครั้ง:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### 4. ถ้ายังมีปัญหา:

ลองใช้ RPC endpoint อื่นจาก list ด้านบน หรือตรวจสอบ:
- Internet connection
- Firewall/VPN settings
- RPC endpoint status

