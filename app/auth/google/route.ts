import { NextRequest, NextResponse } from "next/server";
import { googleEnabled, newPkce, authUrl, appUrl } from "../../../lib/google";

export const dynamic = "force-dynamic";

// เริ่มเข้าสู่ระบบด้วย Google: เก็บ state + PKCE verifier + (ถ้ามี) การยอมรับ PDPA ไว้ใน cookie อายุสั้น
export function GET(req: NextRequest) {
  const base = appUrl(req);
  if (!googleEnabled()) return NextResponse.redirect(`${base}/auth/result?r=off`);
  const { verifier, challenge, state } = newPkce();
  const res = NextResponse.redirect(authUrl(`${base}/auth/google/callback`, state, challenge));
  const opt = { httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/auth/google", maxAge: 600 };
  res.cookies.set("g_state", state, opt);
  res.cookies.set("g_ver", verifier, opt);
  res.cookies.set("g_consent", req.nextUrl.searchParams.get("consent") === "1" ? "1" : "0", opt);
  return res;
}
