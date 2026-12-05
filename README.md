# ตักไข่ ถุงเงินเภสัช 🥚
- `index.html` หน้าผู้เล่น (ธีมงานวัด) · `admin.html` หลังบ้าน (ของรางวัล/ติ๊กจับ/Dashboard) · `config.js` ตั้งค่า
## Deploy บน GitHub Pages
1. สร้าง repo ใหม่ แล้วอัปโหลดไฟล์ทั้งหมด (หรือ `git push`)
2. Settings → Pages → Branch: `main` / root → Save
3. เปิด `https://<user>.github.io/<repo>/` และ `/admin.html` (รหัสเริ่มต้น 2570 แก้ใน config.js)
## ให้ข้อมูล sync หลายเครื่อง (สำคัญ)
ถ้าไม่ตั้งค่า Firebase ข้อมูลจะอยู่ในเบราว์เซอร์เครื่องเดียว (ซิงก์ได้เฉพาะแท็บเดียวกันในเครื่องเดียว)
1. console.firebase.google.com → สร้างโปรเจกต์ → Build → Realtime Database → Create (โหมด test)
2. Project settings → Web app → คัดลอก firebaseConfig ไปใส่ `firebase:` ใน config.js

## Backup ผ่าน Google Apps Script
1. สร้าง Google Sheet ใหม่ → Extensions → Apps Script → วางโค้ดจาก `Code.gs` (ไม่ต้องตั้งรหัสใด ๆ)
2. Deploy → New deployment → Web app → Execute as: **Me**, Who has access: **Anyone** → คัดลอก URL (ลงท้าย `/exec`)
3. ใส่ URL ใน `BACKUP_URL` ของ `config.js`
4. หลังบ้านแท็บ ☁️ Backup มีปุ่ม Backup / กู้คืน / ดาวน์โหลด JSON
