# 🌾 Rice Harvest Hub — ระบบจองรถเกี่ยวข้าวออนไลน์

ระบบ Full-Stack สำหรับจองรถเกี่ยวข้าว (รถกระสอบ / รถอุ้ม) พร้อมระบบสถานะ ว่าง / ไม่ว่าง / ซ่อมแซม

---

## 📁 โครงสร้างโฟลเดอร์

```
bugkoshop/
│
├── 📂 backend/                  ← Node.js Express REST API Server
│   ├── index.js                 ← Express Server หลัก (PORT 5000)
│   ├── db.js                    ← Database Engine (JSON Persistent File)
│   ├── mockData.js              ← Seed Data (รถเกี่ยวข้าว & คิวจอง)
│   ├── rice_harvester_db.json   ← ไฟล์ฐานข้อมูล (สร้างอัตโนมัติ)
│   └── package.json             ← Backend Dependencies (express, cors)
│
├── 📂 frontend/                 ← React TypeScript + Vite Frontend
│   ├── src/
│   │   ├── App.tsx              ← Main Application Controller
│   │   ├── index.css            ← Global Styles (Emerald & Gold Theme)
│   │   ├── components/          ← UI Components
│   │   │   ├── Navbar.tsx           (Header + Backend Status Badge)
│   │   │   ├── FleetStats.tsx       (Dashboard Summary Cards)
│   │   │   ├── HarvesterCard.tsx    (Harvester Card UI)
│   │   │   ├── HarvesterDetailModal.tsx
│   │   │   ├── BookingModal.tsx     (Form จองคิว + คำนวณราคา)
│   │   │   ├── BookingReceiptModal.tsx (ใบยืนยันการจอง + QR)
│   │   │   ├── ScheduleCalendar.tsx (ปฏิทินตารางคิวงาน)
│   │   │   ├── AdminFleetManager.tsx (จัดการกองรถเกี่ยว)
│   │   │   └── AdminBookingManager.tsx (จัดการคิวจอง)
│   │   ├── services/
│   │   │   ├── api.ts           ← HTTP REST API Client
│   │   │   └── storage.ts       ← LocalStorage Fallback
│   │   ├── types/index.ts       ← TypeScript Types
│   │   └── data/mockHarvesters.ts
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json             ← Frontend Dependencies (React, Vite, lucide-react)
│
└── package.json                 ← Root Scripts Runner
```

---

## 🚀 วิธีรันระบบ

### รัน Backend (Terminal แรก)
```bash
cd backend
node index.js
# Server ทำงานที่: http://localhost:5000
```

### รัน Frontend (Terminal ที่สอง)
```bash
cd frontend
npm run dev
# Web App ทำงานที่: http://localhost:5173
```

---

## 🔗 REST API Endpoints (Backend)

| Method | Endpoint | คำอธิบาย |
|--------|----------|----------|
| GET | `/api/health` | ตรวจสอบสถานะ Server |
| GET | `/api/harvesters` | ดึงรายการรถเกี่ยวข้าวทั้งหมด |
| POST | `/api/harvesters` | เพิ่มรถเกี่ยวข้าวคันใหม่ |
| PATCH | `/api/harvesters/:id/status` | สลับสถานะรถเกี่ยว |
| DELETE | `/api/harvesters/:id` | ลบรถเกี่ยวข้าว |
| GET | `/api/bookings` | ดึงรายการจองทั้งหมด |
| POST | `/api/bookings` | สร้างคิวจองใหม่ |
| PATCH | `/api/bookings/:id/status` | อัปเดตสถานะคิวจอง |
| GET | `/api/stats` | ดูสถิติสรุป Fleet |
| POST | `/api/reset` | รีเซ็ตฐานข้อมูลเป็น Seed Data |

---

## 🌟 ฟีเจอร์หลัก

- 🚜 **รถเกี่ยวแบบกระสอบ (Bagger)** และ **รถเกี่ยวแบบอุ้ม (Hopper)**
- 🟢 **ว่าง** / 🟡 **ไม่ว่าง (ติดงาน)** / 🔴 **ซ่อมแซม** — สลับสถานะได้ Real-time
- 📅 **ปฏิทินตารางคิวงาน** — ดูวันว่างของรถเกี่ยวทุกคัน
- 🧮 **คำนวณค่าเกี่ยวอัตโนมัติ** — จำนวนไร่ × ราคาต่อไร่ + มัดจำ 20%
- 🧾 **ใบยืนยันการจอง** พร้อม PromptPay QR Code จำลอง
- 🛡️ **ระบบหลังบ้านผู้ดูแล** — จัดการกองรถ & คิวงานครบ
