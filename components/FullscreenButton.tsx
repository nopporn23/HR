"use client";
import { useEffect, useState } from "react";

// ปุ่มเต็มจอสำหรับผู้ที่ไม่ได้ติดตั้งแอป (ซ่อนเมื่อเปิดจากแอปที่ติดตั้งแล้ว หรือเบราว์เซอร์ไม่รองรับ เช่น iPhone)
export default function FullscreenButton() {
  const [ok, setOk] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || window.matchMedia("(display-mode: fullscreen)").matches;
    setOk(!!document.fullscreenEnabled && !standalone);
    const h = () => setOn(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);

  if (!ok) return null;
  const toggle = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen().catch(() => {});
  };
  return (
    <button type="button" className="fsbtn" onClick={toggle} aria-label={on ? "ออกจากโหมดเต็มจอ" : "เปิดโหมดเต็มจอ"} title={on ? "ออกจากเต็มจอ (Esc)" : "เต็มจอ"}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {on
          ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
          : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}
      </svg>
    </button>
  );
}
