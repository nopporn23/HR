"use client";
import { useState } from "react";
import { orgCharts } from "../lib/orgcharts";

export default function OrgChart() {
  const [i, setI] = useState(1);
  const c = orgCharts[i];
  return (
    <div className="orgwrap">
      <div className="orgtabs" role="tablist">
        {orgCharts.map((o, k) => (
          <button key={o.id} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>
            {o.label}<small>{o.size}</small>
          </button>
        ))}
      </div>
      <div className="org card">
        <div className="onode exec">{c.exec}</div>
        <div className="oline" />
        <div className="onode head">{c.head}{c.headNote && <small>{c.headNote}</small>}</div>
        <div className="oline" />
        <div className="obar" />
        <div className="ounits">
          {c.units.map((u) => (
            <div key={u.t} className={"onode unit" + (u.outsource ? " out" : "")}>
              <b>{u.t}</b>{u.n && <span className="cnt">{u.n}</span>}
              <small>{u.d}</small>
            </div>
          ))}
        </div>
        <div className="oside">
          <span>เส้นประ = ประสานงานกับ</span>
          {c.side.map((s) => <div key={s.t} className="onode dot"><b>{s.t}</b><small>{s.d}</small></div>)}
        </div>
        <p className="mini" style={{ margin: "14px 0 0" }}>{c.note}</p>
      </div>
      <small className="muted">* ตัวอย่างเพื่อประกอบการวางแผน/ข้อเสนอแนะ ไม่ใช่โครงสร้างบังคับตามกฎหมาย ชื่อตำแหน่งและจำนวนคนแต่ละบริษัทแตกต่างกัน</small>
    </div>
  );
}
