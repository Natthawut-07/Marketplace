# Decentralized Icon Marketplace

โปรเจกต์นี้ทำตามโจทย์: สร้างระบบขายไอคอนด้วย Smart Contract บน Ethereum + Frontend

## ฟีเจอร์ที่มี

- ผู้ใช้ขายไอคอนได้ (ชื่อ, ราคา ETH, URL)
- ผู้ใช้ซื้อไอคอนได้ด้วย ETH
- กันการซื้อซ้ำของไอคอนที่ถูกขายแล้ว
- เก็บข้อมูลไอคอนใน `mapping(uint => Icon)`
- มี Event สำหรับการเพิ่มและซื้อไอคอน

## โครงสร้าง

- `contracts/IconMarketplace.sol` Smart Contract
- `scripts/deploy.js` สคริปต์ deploy
- `frontend/` หน้าเว็บเชื่อม MetaMask

## ติดตั้ง

```bash
npm install
```

## 1) Compile Contract

```bash
npm run compile
```

## 2) Deploy Contract (Localhost)

เปิด terminal แรก:

```bash
npm run node
```

เปิด terminal ที่สอง:

```bash
npm run deploy
```

เมื่อ deploy สำเร็จ จะได้ contract address

## 3) ผูก Frontend กับ Contract

นำ address ที่ได้ ไปใส่ในไฟล์ `frontend/contractConfig.js`

```js
window.CONTRACT_ADDRESS = "0x...";
```

## 4) รัน Frontend

```bash
npm run frontend
```

เปิดเบราว์เซอร์ที่:

- http://127.0.0.1:8080

## การใช้งาน

1. เชื่อมต่อ MetaMask
2. เพิ่มไอคอนด้วยชื่อ, ราคา, URL
3. ดูรายการไอคอน
4. กดซื้อไอคอน (เฉพาะไอคอนที่ยังไม่ขาย)

## หมายเหตุ

- สำหรับการทดสอบ local ควรเชื่อม MetaMask กับ network Hardhat Local (chain id 31337)
