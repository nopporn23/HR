import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HR Starter Hub",
    short_name: "HR Hub",
    description: "คู่มือเริ่มงานสำหรับ HR — ตัวอย่างฟอร์ม เครื่องมือคำนวณ กฎหมายแรงงาน และ KPI",
    lang: "th",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f6f8fb",
    theme_color: "#1a3a5c",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "เครื่องมือคำนวณ", url: "/tools", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "กฎหมายแรงงาน", url: "/law", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "ปฏิทินงาน HR", url: "/calendar", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
