"use client";
import { useRef } from "react";

// ฉาก 3D แบบ isometric ทำด้วย CSS ล้วน: แท่งกราฟทีมที่เติบโต + การ์ดลอย — ขยับตามเมาส์เล็กน้อย
const cols = ["sky", "blue", "navy"];
const bars = [0, 1, 2].flatMap((xi) =>
  [0, 1, 2].map((yi) => ({ x: 14 + xi * 76, y: 28 + yi * 76, h: 34 + 20 * (xi + (2 - yi)), c: cols[(xi + yi) % 3] }))
).filter((b) => !(b.x === 14 && b.y === 28) && !(b.x === 166 && b.y === 180));

export default function Iso3D() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5).toFixed(3)));
    el.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5).toFixed(3)));
  };
  const onLeave = () => { const el = ref.current; if (el) { el.style.setProperty("--mx", "0"); el.style.setProperty("--my", "0"); } };
  return (
    <div className="iso" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} aria-hidden="true">
      <div className="iso-plane">
        <div className="iso-base" />
        {bars.map((b, i) => (
          <div key={i} className={`iso-box ${b.c}`} style={{ left: b.x, top: b.y, ["--h" as string]: `${b.h}px`, animationDelay: `${i * 0.35}s` }}>
            <i className="f-top" /><i className="f-front" /><i className="f-right" />
          </div>
        ))}
      </div>
      <div className="iso-card c1"><b /><s /><s /></div>
      <div className="iso-card c2"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#2471a3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg></div>
      <div className="iso-dot d1" /><div className="iso-dot d2" />
    </div>
  );
}
