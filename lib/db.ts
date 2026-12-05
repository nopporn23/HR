import { Pool } from "pg";

// เชื่อมต่อ Postgres บน Railway ผ่าน DATABASE_URL (สร้าง pool เมื่อใช้งานครั้งแรกเท่านั้น)
const g = globalThis as unknown as { _pgPool?: Pool };

export function getPool(): Pool | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!g._pgPool) {
    g._pgPool = new Pool({
      connectionString: url,
      // Railway public proxy ต้องใช้ SSL; internal network (*.railway.internal) ไม่ต้อง
      ssl: url.includes("railway.internal") ? false : { rejectUnauthorized: false },
      max: 5,
    });
  }
  return g._pgPool;
}
