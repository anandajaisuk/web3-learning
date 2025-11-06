# วิธีเพิ่ม Sepolia Network ใน MetaMask

## วิธีที่ 1: เพิ่มอัตโนมัติ (ง่ายที่สุด)

1. ไปที่ https://chainlist.org/
2. ค้นหา "Sepolia"
3. คลิก "Connect Wallet"
4. เลือก MetaMask
5. คลิก "Add to MetaMask"
6. MetaMask จะเปิดขึ้นมา → คลิก "Approve" → คลิก "Switch network"

## วิธีที่ 2: เพิ่มด้วยตนเอง

1. **เปิด MetaMask**
   - คลิกที่ MetaMask icon ใน browser
   - หรือกด `Ctrl+Shift+M` (Windows) / `Cmd+Shift+M` (Mac)

2. **เข้า Settings**
   - คลิกที่ 3 จุด (เมนู) มุมขวาบน
   - เลือก "Settings"

3. **Networks**
   - ในเมนูซ้าย เลือก "Networks"
   - คลิก "Add a network"
   - คลิก "Add a network manually"

4. **กรอกข้อมูล Sepolia**:
   ```
   Network Name: Sepolia
   RPC URL: https://1rpc.io/sepolia
   Chain ID: 11155111
   Currency Symbol: ETH
   Block Explorer URL: https://sepolia.etherscan.io
   ```

5. **คลิก "Save"**
   - MetaMask จะเพิ่ม Sepolia network เข้าไป
   - เปลี่ยน network เป็น Sepolia

## วิธีที่ 3: เพิ่มผ่าน MetaMask UI

1. คลิกที่ network name (ด้านบน MetaMask)
2. คลิก "Add network"
3. เลือก "Sepolia" จาก list
4. คลิก "Add" → "Approve" → "Switch network"

## ตรวจสอบว่าเพิ่มสำเร็จ

- ดูที่ด้านบนของ MetaMask ควรเห็น "Sepolia"
- Chain ID: 11155111
- Currency: ETH

## หลังจากเพิ่มแล้ว

1. **ขอ Sepolia ETH จาก Faucet**:
   - ไปที่ https://sepoliafaucet.com/
   - ใส่ wallet address ของคุณ
   - รอรับ ETH

2. **ตรวจสอบ Balance**:
   - ดูที่ MetaMask ควรเห็น balance เป็น ETH

3. **Deploy Contract**:
   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```

## RPC URLs ที่แนะนำสำหรับ Sepolia

- **1RPC** (แนะนำ): `https://1rpc.io/sepolia`
- **Alchemy Demo**: `https://eth-sepolia.g.alchemy.com/v2/demo`
- **PublicNode**: `https://ethereum-sepolia-rpc.publicnode.com`
- **Infura** (ต้อง API key): `https://sepolia.infura.io/v3/YOUR_API_KEY`

## หมายเหตุ

- Sepolia เป็น **testnet** ไม่ใช่ mainnet
- ETH บน Sepolia ไม่มีมูลค่าจริง
- ใช้สำหรับทดสอบและเรียนรู้เท่านั้น

