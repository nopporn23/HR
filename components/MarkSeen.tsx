"use client";
import { useEffect } from "react";
import { markSeenAction } from "../app/auth/actions";

// เมื่อเปิดหน้าข่าวสาร ให้ถือว่าอ่านแล้ว (ล้างจุดแจ้งเตือนที่ระฆัง)
export default function MarkSeen() {
  useEffect(() => { markSeenAction().catch(() => {}); }, []);
  return null;
}
