import { NextResponse } from "next/server";
import { getUser } from "../../../lib/auth";
import { unreadCount } from "../../../lib/news";

export const dynamic = "force-dynamic";

export async function GET() {
  const u = await getUser();
  const unread = u ? await unreadCount(u.id) : 0;
  return NextResponse.json({ user: u ? { name: u.name, role: u.role, unread } : null }, { headers: { "Cache-Control": "no-store" } });
}
