"use client";
import { useEffect, useMemo, useState } from "react";
import { Row, Settings, calcRow, defaultSettings, emptyRow, productiveHours, sampleRows, totals } from "../lib/manpower";

const KEY = "hr-manpower-v1";
const th = (n: number, d = 0) => n.toLocaleString("th-TH", { minimumFractionDigits: d, maximumFractionDigits: d });

const SET: { k: keyof Settings; l: string; h?: string; step?: string }[] = [
  { k: "daysPerWeek", l: "วันทำงาน/สัปดาห์", h: "5 หรือ 6" },
  { k: "weeksPerYear", l: "สัปดาห์/ปี", h: "ประมาณ 52" },
  { k: "holidays", l: "วันหยุดนักขัตฤกษ์/ปี", h: "ตามประกาศบริษัท (ค่าตั้งต้น 13 เป็นตัวอย่าง)" },
  { k: "leaveDays", l: "วันลาเฉลี่ย/คน/ปี", h: "ลาพักร้อน ลากิจ ลาป่วย ฯลฯ (ตัวอย่าง 10)" },
  { k: "hoursPerDay", l: "ชั่วโมงทำงาน/วัน", h: "ไม่รวมพัก" },
  { k: "efficiency", l: "ประสิทธิภาพเวลา (%)", h: "สัดส่วนเวลาที่เป็นงานจริง (ตัวอย่าง 85)" },
  { k: "oncost", l: "ส่วนเพิ่มจากเงินเดือน (%)", h: "ประกันสังคม/สวัสดิการ (ตัวอย่าง 10)" },
  { k: "bonusMonths", l: "โบนัสเฉลี่ย (เดือน)", h: "0 ถ้าไม่มี", step: "0.1" },
];
const COL: { k: keyof Row; l: string; t?: string; w?: number }[] = [
  { k: "current", l: "คนปัจจุบัน", t: "number" },
  { k: "volume", l: "ปริมาณงาน/ปี (หน่วย)", t: "number" },
  { k: "minutes", l: "นาทีมาตรฐาน/หน่วย", t: "number" },
  { k: "minHead", l: "ขั้นต่ำตามโครงสร้าง (คน)", t: "number" },
  { k: "attrition", l: "ลาออกที่คาด (%)", t: "number" },
  { k: "salary", l: "เงินเดือนเฉลี่ย (บาท/เดือน)", t: "number" },
];

export default function ManpowerPlanner() {
  const [s, setS] = useState<Settings>(defaultSettings());
  const [rows, setRows] = useState<Row[]>([]);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const d = JSON.parse(raw); setS({ ...defaultSettings(), ...d.s }); setRows(Array.isArray(d.rows) && d.rows.length ? d.rows : [emptyRow()]); }
      else setRows([emptyRow()]);
    } catch { setRows([emptyRow()]); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify({ s, rows })); } catch {} }, [s, rows, ready]);

  const ph = productiveHours(s);
  const res = useMemo(() => rows.map((r) => calcRow(r, s)), [rows, s]);
  const T = useMemo(() => totals(rows, s), [rows, s]);
  const upd = (id: string, k: keyof Row, v: string) => setRows((p) => p.map((r) => (r.id === id ? { ...r, [k]: k === "dept" || k === "pos" ? v : v === "" ? 0 : Number(v) } : r)));

  async function xlsx() {
    setBusy(true);
    try { const { downloadXlsx } = await import("../lib/manpowerExport"); await downloadXlsx(rows, s); } finally { setBusy(false); }
  }

  return (
    <div>
      <div className="noprint">
        <div className="warn"><strong>อ่านก่อนใช้</strong><ul>
          <li>ผลลัพธ์เป็น <b>การประมาณ/ข้อเสนอแนะ</b> ต้องให้ผู้บริหารพิจารณาและอนุมัติ ไม่ใช่มาตรฐานตามกฎหมาย</li>
          <li>⚠ ใส่เฉพาะตัวเลขรวมของตำแหน่ง (จำนวนคน ค่าเฉลี่ย) <b>ห้ามใส่ชื่อ/เงินเดือนรายบุคคล</b> ข้อมูลที่กรอกเก็บในเครื่องของคุณเท่านั้น (ไม่ส่งขึ้นเซิร์ฟเวอร์) ใช้เครื่องส่วนตัวหรือกด “ล้างข้อมูล” เมื่อใช้เครื่องสาธารณะ</li>
        </ul></div>

        <div className="mactions" style={{ margin: "14px 0" }}>
          <button className="btn-solid" onClick={() => setRows(sampleRows())}>✨ ใส่ข้อมูลตัวอย่าง (ลองดูผลทันที)</button>
          <button className="btn-ghost" onClick={() => setRows([emptyRow()])}>เริ่มกรอกเอง (ล้างตาราง)</button>
        </div>

        <h2>1. ตั้งค่าสมมติฐาน</h2>
        <div className="card">
          <div className="mgrid">
            <label className="fld"><span>ชื่อองค์กร/หน่วยงาน (แสดงในรายงาน)</span><input value={s.org} maxLength={80} onChange={(e) => setS({ ...s, org: e.target.value })} /></label>
            <label className="fld"><span>ปีที่วางแผน (พ.ศ.)</span><input type="number" value={s.year} onChange={(e) => setS({ ...s, year: Number(e.target.value) || s.year })} /></label>
            {SET.map((f) => (
              <label className="fld" key={f.k}><span>{f.l}</span>
                <input type="number" min={0} step={f.step ?? "1"} value={s[f.k] as number} onChange={(e) => setS({ ...s, [f.k]: e.target.value === "" ? 0 : Number(e.target.value) })} />
                {f.h && <small className="muted">{f.h}</small>}
              </label>
            ))}
          </div>
          <p className="calc">ชั่วโมงผลิตภาพ/คน/ปี = ({s.daysPerWeek} × {s.weeksPerYear} − {s.holidays} − {s.leaveDays}) × {s.hoursPerDay} × {s.efficiency}% = <b>{th(ph, 1)} ชม.</b></p>
          {ph <= 0 && <p className="msg err">ค่าสมมติฐานทำให้ชั่วโมงผลิตภาพเป็น 0 กรุณาตรวจตัวเลข</p>}
        </div>

        <h2>2. กรอกข้อมูลตำแหน่ง</h2>
        <div className="mactions">
          <button className="btn-ghost" onClick={() => setRows((p) => [...p, emptyRow()])}>+ เพิ่มตำแหน่ง</button>
          <button className="btn-ghost" onClick={() => setRows(sampleRows())}>โหลดข้อมูลตัวอย่าง</button>
          <button className="btn-ghost" onClick={() => { if (confirm("ล้างข้อมูลทั้งหมดที่กรอกไว้?")) { setRows([emptyRow()]); setS(defaultSettings()); localStorage.removeItem(KEY); } }}>ล้างข้อมูล</button>
        </div>
        {rows.map((r, i) => (
          <div className="card mrow" key={r.id}>
            <div className="mrow-h"><b>ตำแหน่งที่ {i + 1}</b>{rows.length > 1 && <button className="btn-mini bad" onClick={() => setRows((p) => p.filter((x) => x.id !== r.id))}>ลบ</button>}</div>
            <div className="mgrid">
              <label className="fld"><span>แผนก/ฝ่าย</span><input value={r.dept} maxLength={60} onChange={(e) => upd(r.id, "dept", e.target.value)} /></label>
              <label className="fld"><span>ตำแหน่ง/กลุ่มงาน</span><input value={r.pos} maxLength={60} onChange={(e) => upd(r.id, "pos", e.target.value)} /></label>
              {COL.map((c) => (
                <label className="fld" key={c.k}><span>{c.l}</span>
                  <input type="number" min={0} inputMode="decimal" value={(r[c.k] as number) === 0 ? "" : (r[c.k] as number)} placeholder="0" onChange={(e) => upd(r.id, c.k, e.target.value)} /></label>
              ))}
            </div>
            <p className="calc">ชั่วโมงงาน = {th(res[i].workHours, 1)} ชม./ปี → FTE <b>{th(res[i].fte, 2)}</b> → กรอบเป้าหมาย <b>{res[i].target}</b> คน · {res[i].gap > 0 ? <span className="bad">ขาด {res[i].gap}</span> : res[i].gap < 0 ? <span className="info">เกิน {-res[i].gap}</span> : "พอดี"} · ต้องรับเพิ่ม <b>{res[i].hires}</b></p>
          </div>
        ))}

        <div className="mactions" style={{ marginTop: 18 }}>
          <button className="btn-solid" onClick={() => window.print()}>🖨 พิมพ์ / บันทึกเป็น PDF</button>
          <button className="btn-ghost" onClick={xlsx} disabled={busy}>{busy ? "กำลังสร้างไฟล์…" : "⬇ ส่งออก Excel (.xlsx)"}</button>
        </div>
        <p className="muted small">PDF: กด “พิมพ์ / บันทึกเป็น PDF” แล้วเลือกเครื่องพิมพ์ “Save as PDF / บันทึกเป็น PDF” (แนะนำแนวนอน) · Excel มีสูตรในเซลล์ แก้ตัวเลขต่อได้</p>
        <h2 style={{ marginTop: 24 }}>3. ผลลัพธ์ (รายงาน)</h2>
      </div>

      <section className="report card">
        <header className="rhead">
          <h2>แผนอัตรากำลัง ปี {s.year}</h2>
          {s.org && <p className="rorg">{s.org}</p>}
          <p className="muted small">คำนวณแบบ Workload-based · ชั่วโมงผลิตภาพ {th(ph, 1)} ชม./คน/ปี ({s.daysPerWeek} วัน/สัปดาห์ · {s.hoursPerDay} ชม./วัน · ประสิทธิภาพ {s.efficiency}% · วันหยุด {s.holidays} · วันลา {s.leaveDays})</p>
        </header>
        <div className="sumcards">
          <div><small>คนปัจจุบัน</small><b>{th(T.current)}</b></div>
          <div><small>กรอบเป้าหมาย</small><b>{th(T.target)}</b></div>
          <div><small>ต้องรับเพิ่ม</small><b>{th(T.hires)}</b></div>
          <div><small>ต้นทุนรับเพิ่ม/ปี (บาท)</small><b>{th(T.costHires)}</b></div>
        </div>
        <div className="tablewrap">
          <table className="rtbl">
            <thead><tr><th>แผนก</th><th>ตำแหน่ง</th><th>คน<br />ปัจจุบัน</th><th>ชม.งาน<br />/ปี</th><th>FTE</th><th>ขั้นต่ำ</th><th>เป้าหมาย</th><th>ส่วนต่าง</th><th>ลาออก<br />คาด</th><th>รับเพิ่ม</th><th>ต้นทุนรับเพิ่ม<br />/ปี (บาท)</th><th>ต้นทุนกรอบ<br />/ปี (บาท)</th></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id}>
                  <td data-l="แผนก">{r.dept || "-"}</td><td data-l="ตำแหน่ง">{r.pos || "-"}</td>
                  <td data-l="คนปัจจุบัน" className="n">{th(Math.floor(r.current))}</td><td data-l="ชม.งาน/ปี" className="n">{th(res[i].workHours, 1)}</td>
                  <td data-l="FTE" className="n">{th(res[i].fte, 2)}</td><td data-l="ขั้นต่ำ" className="n">{th(Math.floor(r.minHead))}</td>
                  <td data-l="เป้าหมาย" className="n"><b>{res[i].target}</b></td>
                  <td data-l="ส่วนต่าง" className={"n " + (res[i].gap > 0 ? "bad" : res[i].gap < 0 ? "info" : "")}>{res[i].gap > 0 ? "+" : ""}{res[i].gap}</td>
                  <td data-l="ลาออกคาด" className="n">{res[i].leavers}</td><td data-l="รับเพิ่ม" className="n"><b>{res[i].hires}</b></td>
                  <td data-l="ต้นทุนรับเพิ่ม" className="n">{th(res[i].costHires)}</td><td data-l="ต้นทุนกรอบ" className="n">{th(res[i].costTarget)}</td>
                </tr>
              ))}
              <tr className="tot">
                <td colSpan={2}>รวม</td><td className="n">{th(T.current)}</td><td className="n">{th(T.workHours, 1)}</td><td className="n">{th(T.fte, 2)}</td><td className="n">{th(T.minHead)}</td>
                <td className="n">{th(T.target)}</td><td className="n">{T.gap > 0 ? "+" : ""}{th(T.gap)}</td><td className="n">{th(T.leavers)}</td><td className="n">{th(T.hires)}</td><td className="n">{th(T.costHires)}</td><td className="n">{th(T.costTarget)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="rformula">
          <b>สูตร:</b> ชม.งาน = ปริมาณงาน × นาทีมาตรฐาน ÷ 60 · FTE = ชม.งาน ÷ ชม.ผลิตภาพ · เป้าหมาย = MAX(ปัดขึ้น(FTE), ขั้นต่ำตามโครงสร้าง) · ส่วนต่าง = เป้าหมาย − คนปัจจุบัน (+ขาด / −เกิน) · ลาออกคาด = ปัดเศษ(คนปัจจุบัน × ลาออก%) · รับเพิ่ม = MAX(0, เป้าหมาย − (คนปัจจุบัน − ลาออกคาด)) · ต้นทุนต่อคน/ปี = เงินเดือน × (12 + {s.bonusMonths} เดือนโบนัส) × (1 + {s.oncost}%)
        </div>
        <p className="muted small">* เป็นการประมาณ/ข้อเสนอแนะเพื่อประกอบการพิจารณา ต้องได้รับอนุมัติจากผู้มีอำนาจก่อนนำไปใช้</p>
        <div className="sign"><div><span /><small>ผู้จัดทำ</small></div><div><span /><small>ผู้ตรวจสอบ</small></div><div><span /><small>ผู้อนุมัติ</small></div></div>
      </section>
    </div>
  );
}
