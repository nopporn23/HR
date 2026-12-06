import { randomBytes, scrypt as _scrypt, createHash, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { getPool } from "./db";

const scrypt = promisify(_scrypt) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

export const CONSENT_VERSION = "2026-12-v1";
export const COOKIE = "hr_session";
const SESSION_DAYS = 7;
export const MAX_FAILED = 5;
export const LOCK_MINUTES = 15;

export type User = { id: string; email: string; name: string; has_password: boolean; role: "user" | "admin"; status: "pending" | "active" | "disabled"; created_at: Date };

/* ---------- password (scrypt, ไม่ใช้ไลบรารีภายนอก) ---------- */
export async function hashPassword(pw: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scrypt(pw, salt, 64);
  return `scrypt$${salt.toString("base64")}$${key.toString("base64")}`;
}
export async function verifyPassword(pw: string, stored: string): Promise<boolean> {
  const [alg, s, k] = stored.split("$");
  if (alg !== "scrypt" || !s || !k) return false;
  const expected = Buffer.from(k, "base64");
  const key = await scrypt(pw, Buffer.from(s, "base64"), expected.length);
  return key.length === expected.length && timingSafeEqual(key, expected);
}
// ใช้เทียบเวลาเมื่อไม่พบอีเมล เพื่อลดการเดาว่าอีเมลมีในระบบ
export const DUMMY_HASH = "scrypt$AAAAAAAAAAAAAAAAAAAAAA==$" + Buffer.alloc(64).toString("base64");

/* ---------- schema (สร้างอัตโนมัติครั้งแรก) ---------- */
let schemaReady: Promise<void> | null = null;
export function ensureSchema(): Promise<void> {
  if (schemaReady) return schemaReady;
  schemaReady = (async () => {
    const pool = getPool();
    if (!pool) throw new Error("NO_DB");
    const c = await pool.connect();
    try {
      await c.query("SELECT pg_advisory_lock(727001)");
      await c.query(`
        CREATE TABLE IF NOT EXISTS users (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          email text NOT NULL,
          name text NOT NULL,
          password_hash text NOT NULL,
          role text NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin')),
          status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','active','disabled')),
          failed_attempts int NOT NULL DEFAULT 0,
          locked_until timestamptz,
          consent_version text NOT NULL,
          consent_at timestamptz NOT NULL DEFAULT now(),
          created_at timestamptz NOT NULL DEFAULT now(),
          last_login_at timestamptz
        );
        CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower ON users (lower(email));
        CREATE TABLE IF NOT EXISTS sessions (
          token_hash text PRIMARY KEY,
          user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          expires_at timestamptz NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        );
        CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
        CREATE TABLE IF NOT EXISTS audit_log (
          id bigserial PRIMARY KEY,
          at timestamptz NOT NULL DEFAULT now(),
          event text NOT NULL,
          actor_id uuid,
          target_id uuid,
          detail text
        );
        ALTER TABLE audit_log ADD COLUMN IF NOT EXISTS detail text;
        ALTER TABLE users ADD COLUMN IF NOT EXISTS notif_seen_at timestamptz NOT NULL DEFAULT now();
        ALTER TABLE users ADD COLUMN IF NOT EXISTS google_sub text;
        CREATE UNIQUE INDEX IF NOT EXISTS users_google_sub ON users(google_sub) WHERE google_sub IS NOT NULL;
        CREATE TABLE IF NOT EXISTS announcements (
          id bigserial PRIMARY KEY,
          kind text NOT NULL DEFAULT 'update' CHECK (kind IN ('update','maintenance','important','info')),
          title text NOT NULL,
          body text NOT NULL,
          created_by uuid,
          created_at timestamptz NOT NULL DEFAULT now()
        );
        CREATE INDEX IF NOT EXISTS announcements_at ON announcements(created_at DESC);
        CREATE INDEX IF NOT EXISTS audit_actor_at ON audit_log(actor_id, at DESC);
      `);
    } finally {
      await c.query("SELECT pg_advisory_unlock(727001)").catch(() => {});
      c.release();
    }
  })().catch((e) => { schemaReady = null; throw e; });
  return schemaReady;
}

export async function audit(event: string, actor?: string | null, target?: string | null, detail?: string | null) {
  const pool = getPool();
  if (!pool) return;
  await pool.query("INSERT INTO audit_log(event, actor_id, target_id, detail) VALUES ($1,$2,$3,$4)", [event, actor ?? null, target ?? null, detail ?? null]).catch(() => {});
}

/* ---------- session ---------- */
const sha = (t: string) => createHash("sha256").update(t).digest("hex");

export async function createSession(userId: string) {
  const pool = getPool()!;
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 86400_000);
  await pool.query("INSERT INTO sessions(token_hash, user_id, expires_at) VALUES ($1,$2,$3)", [sha(token), userId, expires]);
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", expires });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  const pool = getPool();
  if (token && pool) await pool.query("DELETE FROM sessions WHERE token_hash=$1", [sha(token)]).catch(() => {});
  jar.delete(COOKIE);
}

export async function getUser(): Promise<User | null> {
  const pool = getPool();
  if (!pool) return null;
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    await ensureSchema();
    const r = await pool.query(
      `SELECT u.id,u.email,u.name,u.role,u.status,u.created_at,(u.password_hash NOT LIKE 'oauth$%') AS has_password
       FROM sessions s JOIN users u ON u.id=s.user_id
       WHERE s.token_hash=$1 AND s.expires_at>now() AND u.status='active'`, [sha(token)]);
    return (r.rows[0] as User) ?? null;
  } catch { return null; }
}
