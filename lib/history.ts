import { getPool } from "./db";

export type HistoryRow = { id: string; at: Date; event: string; detail: string | null; name?: string | null; email?: string | null };

export const EVENT_LABEL: Record<string, { t: string; k: "ok" | "bad" | "info" }> = {
  login: { t: "เข้าสู่ระบบสำเร็จ", k: "ok" },
  login_fail: { t: "รหัสผ่านผิด", k: "bad" },
  logout: { t: "ออกจากระบบ", k: "info" },
  register: { t: "ลงทะเบียน", k: "info" },
  approve: { t: "แอดมินอนุมัติบัญชี", k: "ok" },
  disable: { t: "แอดมินระงับบัญชี", k: "bad" },
  announce: { t: "แอดมินประกาศข่าวสาร", k: "info" },
  delete_account: { t: "ลบบัญชี", k: "bad" },
};

export function fmtTime(d: Date | string): string {
  return new Date(d).toLocaleString("th-TH", { timeZone: "Asia/Bangkok", dateStyle: "medium", timeStyle: "short" });
}

// ประวัติของผู้ใช้คนเดียว (เฉพาะเหตุการณ์ที่เกิดกับบัญชีตัวเอง)
export async function myHistory(userId: string, limit = 20): Promise<HistoryRow[]> {
  const pool = getPool();
  if (!pool) return [];
  const r = await pool.query(
    `SELECT id::text, at, event, detail FROM audit_log
     WHERE (actor_id=$1 AND event IN ('login','login_fail','logout','register')) OR (target_id=$1 AND event IN ('approve','disable'))
     ORDER BY at DESC LIMIT $2`, [userId, limit]);
  return r.rows;
}

// ประวัติทั้งระบบ (สำหรับแอดมิน)
export async function allHistory(limit = 200): Promise<HistoryRow[]> {
  const pool = getPool();
  if (!pool) return [];
  const r = await pool.query(
    `SELECT a.id::text, a.at, a.event, a.detail, u.name, u.email
     FROM audit_log a LEFT JOIN users u ON u.id = COALESCE(CASE WHEN a.event IN ('approve','disable') THEN a.target_id ELSE a.actor_id END, a.actor_id)
     ORDER BY a.at DESC LIMIT $1`, [limit]);
  return r.rows;
}

// ลบประวัติเก่าเกินกำหนด (ข้อเสนอแนะ: 180 วัน — ปรับตามนโยบายบริษัท/PDPA)
export const RETENTION_DAYS = 180;
export async function purgeOld() {
  const pool = getPool();
  if (!pool) return;
  await pool.query("DELETE FROM audit_log WHERE at < now() - make_interval(days => $1::int)", [RETENTION_DAYS]).catch(() => {});
}
