"use client";
import { useState } from "react";

type G = { t: string; d: string; f?: string };

export default function GlossarySearch({ items }: { items: G[] }) {
  const [q, setQ] = useState("");
  const k = q.trim().toLowerCase();
  const list = k ? items.filter((i) => (i.t + i.d).toLowerCase().includes(k)) : items;
  return (
    <>
      <input className="search" placeholder="🔎 ค้นหาศัพท์ เช่น turnover, KPI, ทดลองงาน" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="grid">
        {list.map((g) => (
          <article className="card" key={g.t}>
            <h3>{g.t}</h3>
            <p className="mini">{g.d}</p>
            {g.f && <p className="formula">{g.f}</p>}
          </article>
        ))}
        {list.length === 0 && <p className="muted">ไม่พบคำที่ค้นหา</p>}
      </div>
    </>
  );
}
