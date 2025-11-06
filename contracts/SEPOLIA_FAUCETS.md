# Sepolia Faucets ที่ไม่ต้องมี Mainnet ETH

## Faucets ที่แนะนำ (ไม่ต้องมี Mainnet ETH):

### 1. **Alchemy Sepolia Faucet** (แนะนำที่สุด)
- URL: https://sepoliafaucet.com/
- ต้อง: สร้างบัญชี Alchemy (ฟรี)
- วิธี:
  1. ไปที่ https://sepoliafaucet.com/
  2. คลิก "Sign in with Alchemy"
  3. สร้างบัญชี (ใช้ Google/GitHub/Email)
  4. ใส่ wallet address: `0x6B7C16548E573D8a7D20A5dBa232f6f685eC356D`
  5. คลิก "Send Me ETH"
  6. รอรับ ETH (มักจะได้ทันที)

### 2. **QuickNode Sepolia Faucet**
- URL: https://faucet.quicknode.com/ethereum/sepolia
- ต้อง: สร้างบัญชี QuickNode (ฟรี)
- วิธี:
  1. ไปที่ https://faucet.quicknode.com/ethereum/sepolia
  2. Sign up/Sign in
  3. ใส่ wallet address
  4. Request ETH

### 3. **PoW Faucet** (ไม่ต้อง sign up)
- URL: https://sepolia-faucet.pk910.de/
- ต้อง: ทำ Proof of Work (mining) เล็กน้อย
- วิธี:
  1. ไปที่ https://sepolia-faucet.pk910.de/
  2. ใส่ wallet address
  3. คลิก "Start Mining"
  4. รอให้ mining เสร็จ (ใช้เวลาไม่นาน)
  5. ได้ ETH

### 4. **Infura Faucet**
- URL: https://www.infura.io/faucet/sepolia
- ต้อง: สร้างบัญชี Infura (ฟรี)
- วิธี:
  1. ไปที่ https://www.infura.io/faucet/sepolia
  2. Sign up/Sign in
  3. ใส่ wallet address
  4. Request ETH

### 5. **Chainlink Faucet**
- URL: https://faucets.chain.link/sepolia
- ต้อง: Sign in ด้วย GitHub/Google
- วิธี:
  1. ไปที่ https://faucets.chain.link/sepolia
  2. Sign in
  3. ใส่ wallet address
  4. Request ETH

### 6. **PoW Faucet (อีกตัว)**
- URL: https://sepoliafaucet.com/ (ถ้าไม่ใช่ Alchemy)
- หรือ: https://faucet.sepolia.dev/

## Wallet Address ของคุณ:
```
0x6B7C16548E573D8a7D20A5dBa232f6f685eC356D
```

## ขั้นตอนแนะนำ:

1. **ลอง Alchemy Faucet ก่อน** (ง่ายที่สุด):
   - https://sepoliafaucet.com/
   - สร้างบัญชี → ใส่ address → ได้ ETH

2. **ถ้าไม่ได้ ลอง PoW Faucet**:
   - https://sepolia-faucet.pk910.de/
   - ไม่ต้อง sign up แค่ mining เล็กน้อย

3. **ตรวจสอบ Balance**:
   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```
   หรือดูใน MetaMask (ถ้าเป็น wallet เดียวกัน)

## หมายเหตุ:

- Faucets บางตัวมี rate limit (ต้องรอ 24 ชั่วโมง)
- ถ้าไม่ได้จากตัวหนึ่ง ลองตัวอื่น
- Alchemy และ QuickNode มักจะให้ได้ทันที

