"use client";
import { useEffect, useState } from "react";

type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

// ลงทะเบียน Service Worker + ปุ่ม "ติดตั้งแอป" (Android/Chrome/Edge) + คำแนะนำสำหรับ iPhone/iPad
export default function PwaInstall() {
  const [evt, setEvt] = useState<BIP | null>(null);
  const [ios, setIos] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
    if (standalone || localStorage.getItem("pwa-dismissed")) return;

    const onBip = (e: Event) => { e.preventDefault(); setEvt(e as BIP); setShow(true); };
    window.addEventListener("beforeinstallprompt", onBip);
    const onInstalled = () => setShow(false);
    window.addEventListener("appinstalled", onInstalled);

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
    if (isIos) { setIos(true); setShow(true); }
    return () => { window.removeEventListener("beforeinstallprompt", onBip); window.removeEventListener("appinstalled", onInstalled); };
  }, []);

  if (!show) return null;
  const close = () => { localStorage.setItem("pwa-dismissed", "1"); setShow(false); };
  return (
    <div className="pwabar" role="dialog" aria-label="ติดตั้งแอป">
      <div>
        <b>ติดตั้ง HR Hub ลงเครื่อง</b>
        <small>{ios && !evt ? "แตะปุ่มแชร์ (⬆) ใน Safari แล้วเลือก “เพิ่มไปยังหน้าจอโฮม”" : "เปิดจากไอคอนบนหน้าจอได้เหมือนแอป"}</small>
      </div>
      {evt && <button className="btn-solid" onClick={async () => { await evt.prompt(); await evt.userChoice; setShow(false); }}>ติดตั้ง</button>}
      <button className="pwax" onClick={close} aria-label="ปิด">✕</button>
    </div>
  );
}
