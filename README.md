# HR Starter Hub

เว็บหน้าแรกสำหรับ HR (Next.js 15 + Postgres บน Railway): ขั้นตอน onboarding, ตัวอย่างฟอร์ม, Prompt AI, ลิงก์ที่เกี่ยวข้อง

## รันในเครื่อง
```bash
npm install
npm run dev
```

## Deploy บน Railway
1. New Project → Deploy from GitHub repo (`nopporn23/HR`)
2. Add → Database → PostgreSQL
3. ใน service เว็บ: Variables → เพิ่ม `DATABASE_URL` = `${{Postgres.DATABASE_URL}}`
4. Settings → Networking → Generate Domain
5. ตรวจสอบ: `/api/health` ควรตอบ `{"ok":true,"db":"connected"}`

หน้าแรกตอนนี้เป็นเนื้อหาคงที่ (`lib/content.ts`) ยังไม่ต้องใช้ DB — เตรียม `lib/db.ts` ไว้สำหรับฟอร์ม/บันทึกข้อมูลขั้นถัดไป
