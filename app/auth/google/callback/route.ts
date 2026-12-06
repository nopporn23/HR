import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { getPool } from "../../../../lib/db";
import { ensureSchema, createSession, audit, CONSENT_VERSION, DUMMY_HASH } from "../../../../lib/auth";
import { googleEnabled, exchangeCode, appUrl } from "../../../../lib/google";
import { deviceLabel } from "../../../../lib/ua";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const base = appUrl(req);
  const to = (r: string) => {
    const res = NextResponse.redirect(`${base}/auth/result?r=${r}`);
    for (const k of ["g_state", "g_ver", "g_consent"]) res.cookies.set(k, "", { path: "/auth/google", maxAge: 0 });
    return res;
  };
  if (!googleEnabled() || !getPool()) return to("off");
  const q = req.nextUrl.searchParams;
  const state = req.cookies.get("g_state")?.value, ver = req.cookies.get("g_ver")?.value;
  const consent = req.cookies.get("g_consent")?.value === "1";
  if (q.get("error") || !q.get("code") || !state || !ver || q.get("state") !== state) return to("error");

  const prof = await exchangeCode(q.get("code")!, `${base}/auth/google/callback`, ver);
  if (!prof) return to("error");

  try {
    await ensureSchema();
    const pool = getPool()!;
    const ua = deviceLabel((await headers()).get("user-agent"));
    // หาผู้ใช้จาก google_sub ก่อน แล้วค่อยจับคู่ด้วยอีเมลที่ Google ยืนยันแล้ว
    let r = await pool.query("SELECT id,status FROM users WHERE google_sub=$1", [prof.sub]);
    if (!r.rowCount) {
      r = await pool.query("UPDATE users SET google_sub=$1 WHERE lower(email)=$2 AND google_sub IS NULL RETURNING id,status", [prof.sub, prof.email]);
    }
    let user = r.rows[0] as { id: string; status: string } | undefined;
    let created = false;

    if (!user) {
      if (!consent) return to("consent");
      const domain = process.env.ALLOWED_EMAIL_DOMAIN?.trim().toLowerCase();
      if (domain && !prof.email.endsWith("@" + domain)) return to("domain");
      const pend = await pool.query("SELECT count(*)::int AS n FROM users WHERE status='pending'");
      if (pend.rows[0].n >= 200) return to("busy");
      const ins = await pool.query(
        `INSERT INTO users(email,name,password_hash,status,consent_version,google_sub)
         VALUES ($1,$2,$3,'pending',$4,$5) ON CONFLICT DO NOTHING RETURNING id,status`,
        [prof.email, prof.name, "oauth$" + DUMMY_HASH.slice(7), CONSENT_VERSION, prof.sub]);
      user = ins.rows[0];
      if (!user) return to("error");
      created = true;
      await audit("register", user.id, user.id, "Google · " + ua);
    }

    if (user.status === "pending") return to(created ? "registered" : "pending");
    if (user.status !== "active") return to("disabled");

    await pool.query("UPDATE users SET failed_attempts=0, locked_until=NULL, last_login_at=now() WHERE id=$1", [user.id]);
    await createSession(user.id);
    await audit("login", user.id, user.id, "Google · " + ua);
    const res = NextResponse.redirect(`${base}/account`);
    for (const k of ["g_state", "g_ver", "g_consent"]) res.cookies.set(k, "", { path: "/auth/google", maxAge: 0 });
    return res;
  } catch {
    return to("error");
  }
}
