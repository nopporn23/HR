import { NextRequest, NextResponse } from "next/server";
import { AI_BOTS } from "./lib/aibots";

const re = new RegExp(AI_BOTS.map((b) => b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "i");

// ตอบ 403 ให้บอท AI ที่ประกาศตัวใน User-Agent (ปลอม UA ได้ จึงเป็นเพียงด่านแรก)
export function middleware(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  if (re.test(ua)) {
    return new NextResponse("Forbidden: automated AI crawling is not permitted.", { status: 403 });
  }
  return NextResponse.next();
}

// ยกเว้น robots.txt (ให้บอทอ่านกติกาได้) และไฟล์ static
export const config = { matcher: ["/((?!robots.txt|_next/static|_next/image|favicon.ico).*)"] };
