"use client";
import { useState } from "react";
import { otPay, ssoContribution, service, severanceDays, severancePay, type WageType, type OtKind } from "../lib/calc";

const baht = (n: number) => n.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num = (v: string) => (v === "" || isNaN(Number(v)) ? 0 : Number(v));

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return <label className="fld"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}

function OtCalc() {
  const [type, setType] = useState<WageType>("monthly");
  const [wage, setWage] = useState("15000");
  const [kind, setKind] = useState<OtKind>("weekday_ot");
  const [hours, setHours] = useState("2");
  const r = otPay(num(wage), type, kind, num(hours));
  const kindLabel = { weekday_ot: "OT วันทำงานปกติ (ม.61)", holiday_normal: "ทำงานวันหยุดในเวลาทำงานปกติ (ม.62)", holiday_ot: "OT ในวันหยุด (ม.63)" }[kind];
  return (
    <article className="card tool">
      <span className="ico">⏰</span><h3>คำนวณ OT / ค่าทำงานวันหยุด</h3>
      <Field label="ประเภทค่าจ้าง"><select value={type} onChange={(e) => setType(e.target.value as WageType)}><option value="monthly">รายเดือน</option><option value="daily">รายวัน</option></select></Field>
      <Field label={type === "monthly" ? "เงินเดือน (บาท)" : "ค่าจ้างต่อวัน (บาท)"}><input inputMode="decimal" value={wage} onChange={(e) => setWage(e.target.value)} /></Field>
      <Field label="ประเภทการทำงาน"><select value={kind} onChange={(e) => setKind(e.target.value as OtKind)}>
        <option value="weekday_ot">OT วันทำงานปกติ</option><option value="holiday_normal">ทำงานวันหยุด (ในเวลาปกติ)</option><option value="holiday_ot">OT ในวันหยุด</option></select></Field>
      <Field label="จำนวนชั่วโมง"><input inputMode="decimal" value={hours} onChange={(e) => setHours(e.target.value)} /></Field>
      <div className="result">
        <b>{baht(r.total)} บาท</b>
        <small>{kindLabel}: ค่าจ้าง/ชม. {baht(r.hourly)} × {r.mult} เท่า × {num(hours)} ชม.
        {type === "monthly" ? " (ค่าจ้าง/ชม. = เงินเดือน ÷ 30 ÷ 8)" : " (ค่าจ้าง/ชม. = ค่าจ้างต่อวัน ÷ 8)"}
        {kind === "holiday_normal" && type === "monthly" ? " — ส่วนนี้คือจำนวนที่ “เพิ่ม” จากเงินเดือนที่ได้รับอยู่แล้ว" : ""}</small>
      </div>
      <p className="muted">⚠ งานเฝ้าดูแลสถานที่ (รปภ.) และบางประเภทงานมีอัตราตามประกาศเฉพาะ — เครื่องมือนี้ไม่ครอบคลุม</p>
    </article>
  );
}

function SsoCalc() {
  const [wage, setWage] = useState("20000");
  const [rate, setRate] = useState("5");
  const [floor, setFloor] = useState("1650");
  const [ceil, setCeil] = useState("17500");
  const r = ssoContribution(num(wage), num(rate) / 100, num(floor), num(ceil));
  return (
    <article className="card tool">
      <span className="ico">🛡️</span><h3>คำนวณเงินสมทบประกันสังคม (ม.33)</h3>
      <Field label="เงินเดือน/ค่าจ้างต่อเดือน (บาท)"><input inputMode="decimal" value={wage} onChange={(e) => setWage(e.target.value)} /></Field>
      <div className="row3">
        <Field label="อัตรา (%)"><input inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} /></Field>
        <Field label="ฐานต่ำสุด"><input inputMode="decimal" value={floor} onChange={(e) => setFloor(e.target.value)} /></Field>
        <Field label="เพดานฐาน"><input inputMode="decimal" value={ceil} onChange={(e) => setCeil(e.target.value)} /></Field>
      </div>
      <div className="result">
        <b>{baht(r.amount)} บาท/เดือน (ต่อฝ่าย)</b>
        <small>ฐานค่าจ้าง {baht(r.base)} × {num(rate)}% = {baht(r.amount)} · ค่าเริ่มต้น: อัตรา 5%, เพดาน 17,500 บาท (ใช้ช่วงปี 2569–2571 ตามข่าวที่ค้นพบ) — ปรับค่าได้ในช่องด้านบน</small>
      </div>
      <p className="muted">⚠ ฐานต่ำสุด 1,650 บาท และการปัดเศษสตางค์ ยังไม่ได้ยืนยันกับ สปส. — ตรวจสอบที่ sso.go.th ก่อนใช้จริง</p>
    </article>
  );
}

function ServiceCalc() {
  const today = new Date().toISOString().slice(0, 10);
  const [start, setStart] = useState("2020-01-01");
  const [end, setEnd] = useState(today);
  const [salary, setSalary] = useState("20000");
  const s = service(new Date(start + "T00:00:00Z"), new Date(end + "T00:00:00Z"));
  const days = s ? severanceDays(s.years, s.totalDays) : 0;
  const pay = severancePay(num(salary), days);
  return (
    <article className="card tool wide">
      <span className="ico">📅</span><h3>อายุงาน · สิทธิพักร้อนขั้นต่ำ · ค่าชดเชยเลิกจ้าง (ม.118)</h3>
      <div className="row3">
        <Field label="วันเริ่มงาน"><input type="date" value={start} onChange={(e) => setStart(e.target.value)} /></Field>
        <Field label="ถึงวันที่"><input type="date" value={end} onChange={(e) => setEnd(e.target.value)} /></Field>
        <Field label="เงินเดือนอัตราสุดท้าย (บาท)"><input inputMode="decimal" value={salary} onChange={(e) => setSalary(e.target.value)} /></Field>
      </div>
      {!s ? <p className="muted">วันที่สิ้นสุดต้องไม่ก่อนวันเริ่มงาน</p> : (
        <div className="result">
          <b>อายุงาน {s.years} ปี {s.months} เดือน {s.days} วัน (รวม {s.totalDays.toLocaleString("th-TH")} วัน)</b>
          <small>
            พักผ่อนประจำปี: {s.years >= 1 ? "มีสิทธิอย่างน้อย 6 วันทำงาน/ปี (ม.30) — บริษัทให้มากกว่านี้ได้" : "ยังไม่ครบ 1 ปี — ตามกฎหมายสิทธิเริ่มเมื่อครบ 1 ปี (บางบริษัทให้ตามสัดส่วนตามนโยบาย)"}
          </small>
          <b>{days === 0 ? "ค่าชดเชย: ไม่เข้าเกณฑ์ (ทำงานไม่ถึง 120 วัน)" : `ค่าชดเชย ${days} วัน = ${baht(pay.total)} บาท`}</b>
          {days > 0 && <small>ค่าจ้างต่อวัน {baht(pay.daily)} (เงินเดือน ÷ 30) × {days} วัน = {baht(pay.total)} บาท</small>}
        </div>
      )}
      <p className="muted">⚠ ใช้กรณีนายจ้าง “เลิกจ้าง” เท่านั้น และมีข้อยกเว้นที่ไม่ต้องจ่าย (ม.119 เช่น ทุจริตต่อหน้าที่ ฝ่าฝืนระเบียบร้ายแรง) รวมถึงค่าชดเชยพิเศษ/ค่าบอกกล่าวล่วงหน้าที่ไม่ได้รวมในเครื่องมือนี้ — ให้ฝ่ายกฎหมายตรวจก่อนจ่ายจริง</p>
    </article>
  );
}

export default function Calculators() {
  return (
    <div className="grid tools">
      <OtCalc />
      <SsoCalc />
      <ServiceCalc />
    </div>
  );
}
