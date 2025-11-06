# วิธีหา Private Key จาก MetaMask

## ขั้นตอน:

1. **เปิด MetaMask Extension**
   - คลิกที่ MetaMask icon ใน browser
   - หรือกด Ctrl+Shift+M (Windows) / Cmd+Shift+M (Mac)

2. **เข้า Settings**
   - คลิกที่ 3 จุด (เมนู) มุมขวาบน
   - เลือก "Settings"

3. **Security & Privacy**
   - ในเมนูซ้าย เลือก "Security & Privacy"
   - หรือ "Advanced" แล้วเลือก "Security & Privacy"

4. **Export Private Key**
   - เลื่อนลงไปหา "Show private key" หรือ "Export private key"
   - คลิกที่ปุ่ม

5. **ยืนยัน Password**
   - ใส่ MetaMask password ของคุณ
   - คลิก "Confirm"

6. **คัดลอก Private Key**
   - จะเห็น private key แสดงออกมา (64 ตัวอักษร hex)
   - คลิก "Copy" หรือคัดลอกด้วยตนเอง
   - ตัวอย่าง: `abc123def4567890123456789012345678901234567890123456789012345678`

7. **ใส่ใน .env**
   - เปิดไฟล์ `contracts/.env`
   - แก้ไข PRIVATE_KEY:
   ```
   PRIVATE_KEY=abc123def4567890123456789012345678901234567890123456789012345678
   ```
   - ถ้า private key มี `0x` นำหน้า สามารถใส่ไว้ได้หรือลบออกก็ได้

## หมายเหตุ:
- ⚠️ อย่าแชร์ private key กับใคร
- ⚠️ เก็บไฟล์ .env ไว้เป็นความลับ
- ⚠️ ใช้เฉพาะ wallet ที่มี Sepolia testnet ETH

## ถ้าไม่เจอ "Show private key":
- บางเวอร์ชัน MetaMask อาจจะอยู่ที่ "Advanced" → "Export Private Key"
- หรือ Account Details → Export Private Key

