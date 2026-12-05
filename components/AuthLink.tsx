"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

// แสดง "เข้าสู่ระบบ" หรือชื่อผู้ใช้ — ดึงจาก /api/me ฝั่ง browser เพื่อให้หน้าอื่นยังเป็น static
export default function AuthLink() {
  const [name, setName] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    fetch("/api/me", { cache: "no-store" }).then((r) => r.json()).then((d) => setName(d.user?.name ?? null)).catch(() => setName(null));
  }, []);
  if (name === undefined) return <span className="authlink ph" />;
  return name
    ? <Link href="/account" className="authlink on">{name.split(" ")[0]}</Link>
    : <Link href="/login" className="authlink">เข้าสู่ระบบ</Link>;
}
