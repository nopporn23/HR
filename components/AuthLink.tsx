"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Me = { name: string; role: string; unread: number } | null;

// แสดง "เข้าสู่ระบบ" หรือชื่อผู้ใช้ + กระดิ่งแจ้งเตือน — ดึงจาก /api/me ฝั่ง browser เพื่อให้หน้าอื่นยังเป็น static
export default function AuthLink() {
  const [me, setMe] = useState<Me | undefined>(undefined);
  useEffect(() => {
    fetch("/api/me", { cache: "no-store" }).then((r) => r.json()).then((d) => setMe(d.user ?? null)).catch(() => setMe(null));
  }, []);
  if (me === undefined) return <span className="authlink ph" />;
  if (!me) return <Link href="/login" className="authlink">เข้าสู่ระบบ</Link>;
  return (
    <div className="authbox">
      <Link href="/news" className="bell" aria-label={me.unread ? `แจ้งเตือนใหม่ ${me.unread} รายการ` : "ข่าวสารและการอัปเดต"} title="ข่าวสารและการอัปเดต">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        {me.unread > 0 && <span className="badge">{me.unread > 9 ? "9+" : me.unread}</span>}
      </Link>
      <Link href="/account" className="authlink on">{me.name.split(" ")[0]}</Link>
    </div>
  );
}
