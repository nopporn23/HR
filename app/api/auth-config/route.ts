import { NextResponse } from "next/server";
import { googleEnabled } from "../../../lib/google";

export const dynamic = "force-dynamic";
export function GET() {
  return NextResponse.json({ google: googleEnabled() }, { headers: { "Cache-Control": "no-store" } });
}
