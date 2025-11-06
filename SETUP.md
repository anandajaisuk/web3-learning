# คำแนะนำการตั้งค่า Web3 Meme NFT Platform

## ขั้นตอนการติดตั้ง

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. ตั้งค่า Pinata (สำหรับ IPFS Storage)

1. สร้างบัญชีที่ [Pinata](https://app.pinata.cloud/)
2. ไปที่ Settings > API Keys
3. สร้าง JWT Token ใหม่
4. คัดลอก JWT Token

### 3. ตั้งค่า Environment Variables

สร้างไฟล์ `.env.local` ใน root directory:

```env
NEXT_PUBLIC_PINATA_JWT=your_pinata_jwt_token_here
NEXT_PUBLIC_CONTRACT_ADDRESS=
```

### 4. Deploy Smart Contract

1. ไปที่ folder `contracts`:
```bash
cd contracts
npm install
```

2. สร้างไฟล์ `.env` ใน folder `contracts`:
```env
PRIVATE_KEY=your_private_key_without_0x_prefix
SEPOLIA_RPC_URL=https://rpc.sepolia.org
```

3. Compile contract:
```bash
npx hardhat compile
```

4. Deploy ไปยัง Sepolia Testnet:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

5. คัดลอก Contract Address ที่ได้ และใส่ไว้ใน `.env.local`:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
```

### 5. รับ Sepolia ETH (Testnet)

1. ไปที่ [Sepolia Faucet](https://sepoliafaucet.com/)
2. ป้อน wallet address ของคุณ
3. ร้องขอ Sepolia ETH

### 6. รัน Development Server

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

## การใช้งาน

1. **เชื่อมต่อ Wallet**: คลิกที่ปุ่ม "Connect MetaMask" และเลือก wallet ของคุณ
2. **เปลี่ยน Network**: เปลี่ยน network ใน MetaMask เป็น Sepolia Testnet
3. **อัปโหลด Meme**: เลือกรูปภาพและกรอกข้อมูล
4. **Mint NFT**: คลิกปุ่ม "Mint NFT" และยืนยัน transaction ใน MetaMask

## โครงสร้างโปรเจกต์

```
web3-learning/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── ipfs/         # IPFS upload endpoints
│   ├── page.tsx          # Main page
│   └── layout.tsx        # Root layout
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   └── nft-gallery.tsx   # NFT gallery component
├── contracts/            # Smart contracts
│   ├── MemeNFT.sol       # NFT contract
│   └── scripts/          # Deployment scripts
├── lib/                  # Utilities
│   ├── config.ts         # Contract configuration
│   ├── wagmi.ts          # Wagmi configuration
│   └── utils.ts          # Helper functions
└── store/                # Zustand stores
    ├── web3Store.ts      # Web3 state
    └── nftStore.ts       # NFT state
```

## เทคโนโลยีที่ใช้

- **Next.js 14**: React framework
- **Wagmi + Viem**: Ethereum library และ hooks
- **Zustand**: State management
- **Shadcn/ui**: UI components
- **Pinata**: IPFS pinning service
- **Hardhat**: Smart contract development
- **Sepolia**: Ethereum testnet

## Troubleshooting

### ปัญหา: Wallet ไม่เชื่อมต่อ
- ตรวจสอบว่า MetaMask ติดตั้งแล้ว
- ตรวจสอบว่าเปลี่ยน network เป็น Sepolia แล้ว

### ปัญหา: Transaction fail
- ตรวจสอบว่ามี Sepolia ETH เพียงพอ
- ตรวจสอบว่า Contract Address ถูกต้อง

### ปัญหา: IPFS upload fail
- ตรวจสอบว่า Pinata JWT token ถูกต้อง
- ตรวจสอบ connection

## สิ่งที่ควรรู้

- **Testnet Only**: โปรเจกต์นี้ใช้ Sepolia testnet เท่านั้น ไม่ใช่ mainnet
- **Gas Fees**: Transaction บน testnet ไม่เสียค่าใช้จ่ายจริง แต่ต้องใช้ testnet ETH
- **IPFS**: รูปภาพและ metadata จะถูกเก็บใน IPFS ผ่าน Pinata

