import { NextResponse } from "next/server";
import { getPool, dbConfig } from "../../../lib/db";

export const dynamic = "force-dynamic";

// ไม่เปิดเผย URL/รหัสผ่าน/ชื่อโฮสต์ — บอกเฉพาะสถานะและรหัสข้อผิดพลาดแบบกว้าง ๆ
// รายชื่อตัวแปรที่เกี่ยวกับฐานข้อมูลและสถานะ (ไม่แสดงค่า) — ใช้ไล่หาสาเหตุ
function envNames() {
  const o: Record<string, "set" | "empty"> = {};
  for (const [k, v] of Object.entries(process.env)) if (/^(DATABASE|PG|POSTGRES)/i.test(k)) o[k] = (v ?? "").trim() ? "set" : "empty";
  return o;
}

export async function GET() {
  const cfg = dbConfig();
  const pool = getPool();
  if (!pool) return NextResponse.json({ ok: true, db: "not-configured", env_set: !!cfg.source, source: cfg.source, env_names: envNames(), ...(cfg.bad ? { code: "UNRESOLVED_REF" } : {}) });
  try {
    await pool.query("select 1");
    const t = await pool.query("select to_regclass('public.users') is not null as users_table");
    return NextResponse.json({ ok: true, db: "connected", env_set: true, source: cfg.source, users_table: t.rows[0].users_table });
  } catch (e) {
    const code = (e as { code?: string }).code ?? "UNKNOWN";
    return NextResponse.json({ ok: false, db: "error", env_set: true, source: cfg.source, code }, { status: 503 });
  }
}
