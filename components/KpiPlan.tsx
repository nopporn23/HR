"use client";
import { useState } from "react";
import { roleKpis } from "../lib/kpi";

const Q = [["q1", "ไตรมาส 1 (ม.ค.–มี.ค.)"], ["q2", "ไตรมาส 2 (เม.ย.–มิ.ย.)"], ["q3", "ไตรมาส 3 (ก.ค.–ก.ย.)"], ["q4", "ไตรมาส 4 (ต.ค.–ธ.ค.)"]] as const;

export default function KpiPlan() {
  const [i, setI] = useState(0);
  const r = roleKpis[i];
  return (
    <div>
      <div className="orgtabs" role="tablist">
        {roleKpis.map((x, k) => (
          <button key={x.id} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>{x.role}</button>
        ))}
      </div>
      <p className="lead" style={{ margin: "4px 0 14px" }}>{r.focus}</p>

      <h3 className="sub">KPI ตัวอย่าง</h3>
      <div className="tablewrap">
        <table>
          <thead><tr><th>KPI</th><th>สูตร</th><th>หน่วย</th><th>ตัวอย่างเป้า</th></tr></thead>
          <tbody>
            {r.kpis.map((k) => (
              <tr key={k.k}><td data-l="KPI"><b>{k.k}</b></td><td data-l="สูตร">{k.f}</td><td data-l="หน่วย">{k.u}</td><td data-l="เป้า">{k.t}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="sub">แผนงานประจำปี (ตัวอย่าง)</h3>
      <div className="grid">
        {Q.map(([key, label]) => (
          <article className="card" key={key}>
            <h3>{label}</h3>
            <ul className="plain">{r.plan[key].map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>
    </div>
  );
}
