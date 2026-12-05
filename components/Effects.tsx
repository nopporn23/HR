"use client";
import { useEffect } from "react";

// เอฟเฟกต์เบาๆ: เนื้อหาค่อยๆ ปรากฏเมื่อเลื่อนมาถึง (ปิดเองถ้าผู้ใช้ตั้งค่าลดการเคลื่อนไหว)
export default function Effects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll<HTMLElement>(".card, .timeline li, .warn, .note, h2, .tablewrap");
    targets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    targets.forEach((el, i) => { el.style.setProperty("--d", `${(i % 4) * 40}ms`); io.observe(el); });
    return () => io.disconnect();
  }, []);
  return null;
}
