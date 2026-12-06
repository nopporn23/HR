import { createHash, randomBytes } from "node:crypto";

// Google Sign-In (OpenID Connect, Authorization Code + PKCE) — ไม่ใช้ไลบรารีภายนอก
// GOOGLE_AUTH_URL / GOOGLE_TOKEN_URL ใช้ override เฉพาะตอนทดสอบด้วย Google จำลอง
const AUTH_URL = () => process.env.GOOGLE_AUTH_URL || "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = () => process.env.GOOGLE_TOKEN_URL || "https://oauth2.googleapis.com/token";

export const googleEnabled = () => !!(process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim());

export function appUrl(req: Request): string {
  const env = process.env.APP_URL?.trim().replace(/\/+$/, "");
  if (env) return env;
  const dom = process.env.RAILWAY_PUBLIC_DOMAIN?.trim();
  if (dom) return `https://${dom}`;
  const u = new URL(req.url);
  const proto = req.headers.get("x-forwarded-proto") ?? u.protocol.replace(":", "");
  const host = req.headers.get("x-forwarded-host") ?? u.host;
  return `${proto}://${host}`;
}

const b64u = (b: Buffer) => b.toString("base64url");
export function newPkce() {
  const verifier = b64u(randomBytes(32));
  return { verifier, challenge: b64u(createHash("sha256").update(verifier).digest()), state: b64u(randomBytes(16)) };
}

export function authUrl(redirectUri: string, state: string, challenge: string): string {
  const p = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!.trim(), redirect_uri: redirectUri, response_type: "code",
    scope: "openid email profile", state, code_challenge: challenge, code_challenge_method: "S256", prompt: "select_account",
  });
  return `${AUTH_URL()}?${p}`;
}

export type GoogleProfile = { sub: string; email: string; name: string };

export async function exchangeCode(code: string, redirectUri: string, verifier: string): Promise<GoogleProfile | null> {
  const res = await fetch(TOKEN_URL(), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code, client_id: process.env.GOOGLE_CLIENT_ID!.trim(), client_secret: process.env.GOOGLE_CLIENT_SECRET!.trim(),
      redirect_uri: redirectUri, grant_type: "authorization_code", code_verifier: verifier,
    }),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const tok = (await res.json()) as { id_token?: string };
  if (!tok.id_token) return null;
  // id_token ได้รับตรงจาก token endpoint ผ่าน TLS — ตรวจ claim ตามคู่มือ Google (iss, aud, exp, email_verified)
  try {
    const c = JSON.parse(Buffer.from(tok.id_token.split(".")[1], "base64url").toString("utf8"));
    const okIss = c.iss === "https://accounts.google.com" || c.iss === "accounts.google.com" || (!!process.env.GOOGLE_TOKEN_URL && !!c.iss);
    if (!okIss || c.aud !== process.env.GOOGLE_CLIENT_ID!.trim() || !(c.exp * 1000 > Date.now())) return null;
    if (c.email_verified !== true || !c.sub || !c.email) return null;
    return { sub: String(c.sub), email: String(c.email).toLowerCase(), name: String(c.name || c.email.split("@")[0]).slice(0, 100) };
  } catch { return null; }
}
