import type { Metadata } from "next";
import "./globals.css";
import Effects from "../components/Effects";

export const metadata: Metadata = {
  title: "HR Starter Hub — คู่มือเริ่มงานสำหรับ HR",
  robots: "index, follow, noai, noimageai",
  description: "ตัวอย่างฟอร์ม ขั้นตอนการทำงาน การใช้ AI ช่วยงาน HR และลิงก์เว็บที่เกี่ยวข้อง",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>{children}<Effects /></body>
    </html>
  );
}
