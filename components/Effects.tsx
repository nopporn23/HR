"use client";
import { useEffect } from "react";

// ลูกเล่น: เลื่อนแล้วค่อยๆ โผล่ + การ์ดเอียง 3D ตามเมาส์ (ปิดเองถ้าผู้ใช้ตั้งค่าลดการเคลื่อนไหว)
export default function Effects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = document.querySelectorAll<HTMLElement>(".card, .timeline li, .chips li, .warn, .note, h2, tr");
    targets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    targets.forEach((el, i) => { el.style.setProperty("--d", `${(i % 6) * 60}ms`); io.observe(el); });

    const move = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".card");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", `${x * 14}deg`);
      el.style.setProperty("--rx", `${-y * 14}deg`);
      el.classList.add("tilt");
    };
    const leave = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".card");
      if (el) { el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); el.classList.remove("tilt"); }
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseout", leave);
    return () => { document.removeEventListener("mousemove", move); document.removeEventListener("mouseout", leave); io.disconnect(); };
  }, []);
  return null;
}
