import type { Metadata, Viewport } from "next";
import "./globals.css";
import Effects from "../components/Effects";
import FullscreenButton from "../components/FullscreenButton";
import PwaInstall from "../components/PwaInstall";

export const metadata: Metadata = {
  title: "HR Starter Hub — คู่มือเริ่มงานสำหรับ HR",
  robots: "index, follow, noai, noimageai",
  description: "ตัวอย่างฟอร์ม ขั้นตอนการทำงาน การใช้ AI ช่วยงาน HR และลิงก์เว็บที่เกี่ยวข้อง",
  applicationName: "HR Starter Hub",
  icons: { icon: [{ url: "/icons/favicon-32.png", sizes: "32x32" }, { url: "/icons/icon-192.png", sizes: "192x192" }], apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "HR Hub", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#1a3a5c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>{children}<Effects /><FullscreenButton /><PwaInstall /></body>
    </html>
  );
}
