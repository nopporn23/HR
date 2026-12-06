"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { deviceLabel } from "../../lib/ua";
import { purgeOld } from "../../lib/history";
import { timingSafeEqual } from "node:crypto";
import { getPool } from "../../lib/db";
import { ensureSchema, hashPassword, verifyPassword, DUMMY_HASH, createSession, destroySession, getUser, audit, CONSENT_VERSION, MAX_FAILED, LOCK_MINUTES } from "../../lib/auth";

export type FormState = { ok?: boolean; error?: string; message?: string } | null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const s = (v: FormDataEntryValue | null, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const device = async () => deviceLabel((await headers()).get("user-agent"));
const NO_DB = { error: "ระบบฐานข้อมูลยังไม่ได้ตั้งค่า กรุณาติดต่อผู้ดูแลระบบ" };

function safeEq(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export async function registerAction(_: FormState, fd: FormData): Promise<FormState> {
  if (!getPool()) return NO_DB;
  if (s(fd.get("website"))) return { ok: true, message: "ส่งคำขอลงทะเบียนแล้ว" }; // honeypot
  const name = s(fd.get("name"), 100);
  const email = s(fd.get("email"), 254).toLowerCase();
  const pw = typeof fd.get("password") === "string" ? (fd.get("password") as string) : "";
  const pw2 = typeof fd.get("password2") === "string" ? (fd.get("password2") as string) : "";
  const setup = s(fd.get("setup"), 200);

  if (name.length < 2) return { error: "กรุณากรอกชื่อ-นามสกุล" };
  if (!EMAIL_RE.test(email)) return { error: "รูปแบบอีเมลไม่ถูกต้อง" };
  const domain = process.env.ALLOWED_EMAIL_DOMAIN?.trim().toLowerCase();
  if (domain && !email.endsWith("@" + domain)) return { error: `ใช้ได้เฉพาะอีเมล @${domain}` };
  if (pw.length < 10) return { error: "รหัสผ่านต้องยาวอย่างน้อย 10 ตัวอักษร" };
  if (pw.length > 128) return { error: "รหัสผ่านยาวเกินไป (สูงสุด 128 ตัวอักษร)" };
  if (pw !== pw2) return { error: "รหัสผ่านทั้งสองช่องไม่ตรงกัน" };
  if (fd.get("consent") !== "on") return { error: "กรุณายอมรับประกาศความเป็นส่วนตัว (PDPA) ก่อนลงทะเบียน" };

  try {
    await ensureSchema();
    const pool = getPool()!;
    const pending = await pool.query("SELECT count(*)::int AS n FROM users WHERE status='pending'");
    if (pending.rows[0].n >= 200) return { error: "มีคำขอรออนุมัติจำนวนมาก กรุณาลองใหม่ภายหลัง" };

    // ผู้ดูแลคนแรก: ต้องมีรหัสตั้งค่า (ADMIN_SETUP_CODE) และยังไม่มีผู้ดูแลในระบบ
    let role = "user", status = "pending";
    const code = process.env.ADMIN_SETUP_CODE;
    if (code && setup && safeEq(setup, code)) {
      const a = await pool.query("SELECT 1 FROM users WHERE role='admin' LIMIT 1");
      if (a.rowCount === 0) { role = "admin"; status = "active"; }
    }
    const hash = await hashPassword(pw);
    const r = await pool.query(
      `INSERT INTO users(email,name,password_hash,role,status,consent_version)
       VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (lower(email)) DO NOTHING RETURNING id`,
      [email, name, hash, role, status, CONSENT_VERSION]);
    if (r.rowCount) await audit("register", r.rows[0].id, r.rows[0].id, await device());
  } catch {
    return { error: "เกิดข้อผิดพลาดของระบบ กรุณาลองใหม่" };
  }
  // ตอบเหมือนกันทุกกรณี (รวมอีเมลซ้ำ) เพื่อไม่เปิดเผยว่าอีเมลใดมีบัญชีแล้ว
  return { ok: true, message: "ส่งคำขอลงทะเบียนแล้ว — ผู้ดูแลระบบจะตรวจสอบและอนุมัติ จากนั้นจึงเข้าสู่ระบบได้ (หากอีเมลนี้มีบัญชีอยู่แล้ว ให้ไปหน้าเข้าสู่ระบบ)" };
}

export async function loginAction(_: FormState, fd: FormData): Promise<FormState> {
  if (!getPool()) return NO_DB;
  const email = s(fd.get("email"), 254).toLowerCase();
  const pw = typeof fd.get("password") === "string" ? (fd.get("password") as string).slice(0, 200) : "";
  const BAD = { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" };
  if (!email || !pw) return BAD;

  let uid: string;
  try {
    await ensureSchema();
    const pool = getPool()!;
    const r = await pool.query("SELECT id,password_hash,status,failed_attempts,locked_until FROM users WHERE lower(email)=$1", [email]);
    const u = r.rows[0];
    if (!u) { await verifyPassword(pw, DUMMY_HASH); return BAD; }
    if (u.locked_until && new Date(u.locked_until) > new Date()) { await verifyPassword(pw, DUMMY_HASH); return { error: `ลองผิดหลายครั้ง บัญชีถูกล็อกชั่วคราว กรุณาลองใหม่ใน ${LOCK_MINUTES} นาที` }; }
    const ok = await verifyPassword(pw, u.password_hash);
    if (!ok) {
      const n = u.failed_attempts + 1;
      await pool.query("UPDATE users SET failed_attempts=$2::int, locked_until=CASE WHEN $2::int>=$3::int THEN now()+make_interval(mins=>$4::int) ELSE locked_until END WHERE id=$1", [u.id, n, MAX_FAILED, LOCK_MINUTES]);
      await audit("login_fail", u.id, u.id, await device());
      return BAD;
    }
    if (u.status === "pending") return { error: "บัญชีของคุณรอผู้ดูแลระบบอนุมัติ" };
    if (u.status !== "active") return BAD;
    await pool.query("UPDATE users SET failed_attempts=0, locked_until=NULL, last_login_at=now() WHERE id=$1", [u.id]);
    await createSession(u.id);
    await audit("login", u.id, u.id, await device());
    void purgeOld();
    uid = u.id;
  } catch {
    return { error: "เกิดข้อผิดพลาดของระบบ กรุณาลองใหม่" };
  }
  void uid;
  redirect("/account");
}

export async function logoutAction() {
  const u = await getUser();
  if (u) await audit("logout", u.id, u.id, await device());
  await destroySession();
  redirect("/");
}

export async function deleteAccountAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getUser();
  if (!user) redirect("/login");
  const pw = typeof fd.get("password") === "string" ? (fd.get("password") as string).slice(0, 200) : "";
  const pool = getPool()!;
  const r = await pool.query("SELECT password_hash FROM users WHERE id=$1", [user.id]);
  if (user.has_password) {
    if (!r.rows[0] || !(await verifyPassword(pw, r.rows[0].password_hash))) return { error: "รหัสผ่านไม่ถูกต้อง" };
  } else if (pw.trim().toLowerCase() !== user.email.toLowerCase()) {
    return { error: "พิมพ์อีเมลของบัญชีให้ตรงเพื่อยืนยันการลบ" }; // บัญชี Google ไม่มีรหัสผ่านในระบบ
  }
  if (user.role === "admin") {
    const n = await pool.query("SELECT count(*)::int AS n FROM users WHERE role='admin' AND status='active'");
    if (n.rows[0].n <= 1) return { error: "ลบไม่ได้ — คุณเป็นผู้ดูแลระบบคนสุดท้าย" };
  }
  // PDPA: ลบประวัติที่ผูกกับบัญชีนี้ทั้งหมด แล้วบันทึกเพียงว่ามีการลบบัญชี (ไม่ระบุตัวตน)
  await pool.query("DELETE FROM audit_log WHERE actor_id=$1 OR target_id=$1", [user.id]);
  await pool.query("DELETE FROM users WHERE id=$1", [user.id]);
  await audit("delete_account", null, null);
  await destroySession();
  redirect("/?deleted=1");
}

export async function postAnnouncementAction(_: FormState, fd: FormData): Promise<FormState> {
  const admin = await getUser();
  if (!admin || admin.role !== "admin") redirect("/login");
  const title = s(fd.get("title"), 120);
  const body = typeof fd.get("body") === "string" ? (fd.get("body") as string).trim().slice(0, 2000) : "";
  const kind = s(fd.get("kind"), 20);
  if (title.length < 3) return { error: "กรุณากรอกหัวข้ออย่างน้อย 3 ตัวอักษร" };
  if (body.length < 3) return { error: "กรุณากรอกรายละเอียด" };
  if (!["update", "maintenance", "important", "info"].includes(kind)) return { error: "ประเภทไม่ถูกต้อง" };
  const pool = getPool()!;
  await ensureSchema();
  const n = await pool.query("SELECT count(*)::int AS n FROM announcements");
  if (n.rows[0].n >= 500) return { error: "มีประกาศมากเกินไป กรุณาลบประกาศเก่าก่อน" };
  await pool.query("INSERT INTO announcements(kind,title,body,created_by) VALUES ($1,$2,$3,$4)", [kind, title, body, admin.id]);
  await audit("announce", admin.id, null, title.slice(0, 60));
  revalidatePath("/news");
  return { ok: true, message: "ประกาศแล้ว — ผู้ใช้จะเห็นจุดแจ้งเตือนที่รูประฆัง" };
}

export async function deleteAnnouncementAction(fd: FormData) {
  const admin = await getUser();
  if (!admin || admin.role !== "admin") redirect("/login");
  const id = s(fd.get("id"), 20);
  if (!/^\d+$/.test(id)) return;
  await getPool()!.query("DELETE FROM announcements WHERE id=$1", [id]);
  revalidatePath("/news");
  redirect("/admin/announcements");
}

export async function markSeenAction() {
  const u = await getUser();
  if (!u) return;
  await getPool()!.query("UPDATE users SET notif_seen_at=now() WHERE id=$1", [u.id]);
}

export async function setStatusAction(fd: FormData) {
  const admin = await getUser();
  if (!admin || admin.role !== "admin") redirect("/login");
  const id = s(fd.get("id"), 64);
  const status = s(fd.get("status"), 20);
  if (!["active", "disabled"].includes(status) || id === admin.id) return;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  const pool = getPool()!;
  await pool.query("UPDATE users SET status=$2, failed_attempts=0, locked_until=NULL WHERE id=$1", [id, status]);
  if (status === "disabled") await pool.query("DELETE FROM sessions WHERE user_id=$1", [id]);
  await audit(status === "active" ? "approve" : "disable", admin.id, id);
  redirect("/admin/users");
}
