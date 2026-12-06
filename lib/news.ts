import { getPool } from "./db";
import { ensureSchema } from "./auth";

export type Kind = "update" | "maintenance" | "important" | "info";
export const KINDS: Record<Kind, { t: string; c: string }> = {
  update: { t: "อัปเดตระบบ", c: "ok" },
  maintenance: { t: "ปิดปรับปรุง", c: "warn" },
  important: { t: "สำคัญ", c: "bad" },
  info: { t: "ทั่วไป", c: "info" },
};
export type Announcement = { id: string; kind: Kind; title: string; body: string; created_at: Date };

export async function listAnnouncements(limit = 50): Promise<Announcement[]> {
  const pool = getPool();
  if (!pool) return [];
  try {
    await ensureSchema();
    const r = await pool.query("SELECT id::text, kind, title, body, created_at FROM announcements ORDER BY created_at DESC LIMIT $1", [limit]);
    return r.rows;
  } catch { return []; }
}

export async function unreadCount(userId: string): Promise<number> {
  const pool = getPool();
  if (!pool) return 0;
  try {
    const r = await pool.query("SELECT count(*)::int AS n FROM announcements a, users u WHERE u.id=$1 AND a.created_at > u.notif_seen_at", [userId]);
    return r.rows[0].n;
  } catch { return 0; }
}

export async function seenAt(userId: string): Promise<Date | null> {
  const pool = getPool();
  if (!pool) return null;
  try {
    const r = await pool.query("SELECT notif_seen_at FROM users WHERE id=$1", [userId]);
    return r.rows[0]?.notif_seen_at ?? null;
  } catch { return null; }
}
