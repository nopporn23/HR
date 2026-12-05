import { Pool } from "pg";

// เชื่อมต่อ Postgres บน Railway (สร้าง pool เมื่อใช้งานครั้งแรกเท่านั้น)
const g = globalThis as unknown as { _pgPool?: Pool; _pgKey?: string };

const clean = (v?: string) => (v ?? "").trim().replace(/^(["'])(.*)\1$/, "$2").trim();

/** หา connection string: DATABASE_URL → DATABASE_PRIVATE_URL → DATABASE_PUBLIC_URL → ประกอบจาก PG* */
export function dbConfig(): { url: string | null; source: string | null; bad?: "unresolved" } {
  for (const k of ["DATABASE_URL", "DATABASE_PRIVATE_URL", "DATABASE_PUBLIC_URL"]) {
    const v = clean(process.env[k]);
    if (!v) continue;
    if (v.includes("${{")) return { url: null, source: k, bad: "unresolved" }; // reference ที่ Railway ไม่แปลงค่าให้
    return { url: v, source: k };
  }
  const { PGHOST, PGPORT, PGUSER, PGPASSWORD, PGDATABASE } = process.env;
  if (clean(PGHOST) && clean(PGUSER) && clean(PGDATABASE)) {
    const u = new URL("postgresql://x");
    u.hostname = clean(PGHOST);
    u.port = clean(PGPORT) || "5432";
    u.username = clean(PGUSER);
    u.password = clean(PGPASSWORD);
    u.pathname = "/" + clean(PGDATABASE);
    return { url: u.toString(), source: "PG*" };
  }
  return { url: null, source: null };
}

function needsSsl(url: string): boolean {
  try {
    const h = new URL(url).hostname;
    // internal network ของ Railway และ localhost ไม่ใช้ SSL; public proxy ต้องใช้
    return !(h.endsWith(".railway.internal") || h === "localhost" || h === "127.0.0.1");
  } catch {
    return true;
  }
}

export function getPool(): Pool | null {
  const { url } = dbConfig();
  if (!url) return null;
  if (!g._pgPool || g._pgKey !== url) {
    g._pgPool = new Pool({
      connectionString: url,
      ssl: needsSsl(url) ? { rejectUnauthorized: false } : false,
      max: 5,
      connectionTimeoutMillis: 8000, // ไม่ให้หน้าเว็บค้างถ้าต่อไม่ติด
      idleTimeoutMillis: 30000,
    });
    // ป้องกัน process ล้มเมื่อ connection ที่ว่างอยู่หลุด (เช่น Postgres restart)
    g._pgPool.on("error", () => {});
    g._pgKey = url;
  }
  return g._pgPool;
}
