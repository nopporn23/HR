// วางแผนอัตรากำลังแบบ Workload-based — สูตรทั้งหมดอยู่ที่นี่ (ใช้ซ้ำทั้งหน้าจอ รายงาน และ Excel)
export type Settings = {
  org: string; year: number;
  daysPerWeek: number; weeksPerYear: number; holidays: number; leaveDays: number;
  hoursPerDay: number; efficiency: number;   // efficiency = % ของเวลาทำงานที่เป็นงานผลิตภาพจริง
  oncost: number; bonusMonths: number;       // oncost = % ส่วนเพิ่มจากเงินเดือน (ประกันสังคม สวัสดิการ ฯลฯ)
};
export type Row = {
  id: string; dept: string; pos: string; current: number;
  volume: number; minutes: number;   // ปริมาณงานต่อปี (หน่วย) × เวลามาตรฐานต่อหน่วย (นาที)
  minHead: number;                   // ขั้นต่ำตามโครงสร้าง/การเข้ากะ (คน)
  attrition: number;                 // อัตราลาออกที่คาด (%)
  salary: number;                    // เงินเดือนเฉลี่ยต่อคน (บาท/เดือน)
};
export type Result = {
  workHours: number; fte: number; target: number; gap: number; leavers: number; hires: number;
  costPerHead: number; costHires: number; costTarget: number;
};

export const defaultSettings = (): Settings => ({
  org: "", year: new Date().getFullYear() + 1 + 543,
  daysPerWeek: 5, weeksPerYear: 52, holidays: 13, leaveDays: 10, hoursPerDay: 8, efficiency: 85, oncost: 10, bonusMonths: 1,
});

export const num = (v: unknown): number => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : 0; };
export const round6 = (x: number) => Math.round(x * 1e6) / 1e6;

/** ชั่วโมงผลิตภาพต่อคนต่อปี = (วันทำงาน/สัปดาห์ × สัปดาห์/ปี − วันหยุด − วันลา) × ชม./วัน × ประสิทธิภาพ% */
export function productiveHours(s: Settings): number {
  const days = num(s.daysPerWeek) * num(s.weeksPerYear) - num(s.holidays) - num(s.leaveDays);
  return Math.max(0, days * num(s.hoursPerDay) * Math.min(100, num(s.efficiency)) / 100);
}

export function calcRow(r: Row, s: Settings): Result {
  const ph = productiveHours(s);
  const workHours = (num(r.volume) * num(r.minutes)) / 60;
  const fte = ph > 0 ? workHours / ph : 0;
  const target = Math.max(Math.ceil(round6(fte)), Math.floor(num(r.minHead)));
  const current = Math.floor(num(r.current));
  const gap = target - current;
  const leavers = Math.round((current * Math.min(100, num(r.attrition))) / 100);
  const hires = Math.max(0, target - (current - leavers));
  const costPerHead = num(r.salary) * (12 + num(s.bonusMonths)) * (1 + num(s.oncost) / 100);
  return { workHours, fte, target, gap, leavers, hires, costPerHead, costHires: hires * costPerHead, costTarget: target * costPerHead };
}

export function totals(rows: Row[], s: Settings) {
  const t = { current: 0, workHours: 0, fte: 0, minHead: 0, target: 0, gap: 0, leavers: 0, hires: 0, costHires: 0, costTarget: 0 };
  for (const r of rows) {
    const x = calcRow(r, s);
    t.current += Math.floor(num(r.current)); t.workHours += x.workHours; t.fte += x.fte; t.minHead += Math.floor(num(r.minHead));
    t.target += x.target; t.gap += x.gap; t.leavers += x.leavers; t.hires += x.hires; t.costHires += x.costHires; t.costTarget += x.costTarget;
  }
  return t;
}

export const sampleRows = (): Row[] => [
  { id: "a", dept: "ฝ่ายผลิต", pos: "ผู้ปฏิบัติงานผลิต", current: 20, volume: 12000, minutes: 180, minHead: 4, attrition: 15, salary: 14000 },
  { id: "b", dept: "ฝ่ายตรวจสอบคุณภาพ", pos: "เจ้าหน้าที่ตรวจสอบ", current: 4, volume: 9000, minutes: 30, minHead: 2, attrition: 8, salary: 18000 },
  { id: "c", dept: "ฝ่ายบัญชี", pos: "เจ้าหน้าที่บัญชี", current: 2, volume: 3600, minutes: 25, minHead: 2, attrition: 5, salary: 22000 },
];
export const emptyRow = (): Row => ({ id: Math.random().toString(36).slice(2, 9), dept: "", pos: "", current: 0, volume: 0, minutes: 0, minHead: 0, attrition: 0, salary: 0 });
