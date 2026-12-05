// ฟังก์ชันคำนวณล้วน (ไม่มี dependency) — ค่าที่เป็นข้อกฎหมายอ้างอิงตาม พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541 และประกาศ สปส.
export const r2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export type WageType = "monthly" | "daily";
export type OtKind = "weekday_ot" | "holiday_normal" | "holiday_ot";

/** ค่าจ้างต่อชั่วโมง: รายเดือน = เงินเดือน ÷ 30 ÷ 8 (แนวปฏิบัติทั่วไป), รายวัน = ค่าจ้างต่อวัน ÷ 8 */
export function hourlyRate(wage: number, type: WageType, hoursPerDay = 8): number {
  return type === "monthly" ? wage / 30 / hoursPerDay : wage / hoursPerDay;
}

/**
 * ม.61 OT วันทำงาน ≥ 1.5 เท่า | ม.62 ทำงานวันหยุดในเวลาปกติ: รายเดือน +1 เท่า (นอกจากเงินเดือน), รายวัน 2 เท่า
 * ม.63 OT ในวันหยุด ≥ 3 เท่า
 */
export function otMultiplier(kind: OtKind, type: WageType): number {
  if (kind === "weekday_ot") return 1.5;
  if (kind === "holiday_ot") return 3;
  return type === "monthly" ? 1 : 2;
}

export function otPay(wage: number, type: WageType, kind: OtKind, hours: number, hoursPerDay = 8) {
  const hr = hourlyRate(wage, type, hoursPerDay);
  const mult = otMultiplier(kind, type);
  return { hourly: r2(hr), mult, total: r2(hr * mult * hours) };
}

/** เงินสมทบประกันสังคม ม.33: ฐาน = ค่าจ้างที่อยู่ระหว่างขั้นต่ำ–เพดาน, สมทบ = ฐาน × อัตรา */
export function ssoContribution(wage: number, rate: number, floor: number, ceiling: number) {
  const base = Math.min(Math.max(wage, floor), ceiling);
  return { base, amount: r2(base * rate) };
}

/** อายุงานเต็มปี/เดือน/วัน และจำนวนวันรวม (นับรวมวันเริ่มงาน) */
export function service(start: Date, end: Date) {
  const s = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
  const e = Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate());
  if (e < s) return null;
  const totalDays = Math.floor((e - s) / 86400000) + 1;
  let years = end.getUTCFullYear() - start.getUTCFullYear();
  let months = end.getUTCMonth() - start.getUTCMonth();
  let days = end.getUTCDate() - start.getUTCDate();
  if (days < 0) { months--; days += new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0)).getUTCDate(); }
  if (months < 0) { years--; months += 12; }
  return { years, months, days, totalDays };
}

/** ม.118 ค่าชดเชยเลิกจ้าง (จำนวนวันค่าจ้างอัตราสุดท้าย) ตามอายุงานต่อเนื่อง */
export function severanceDays(years: number, totalDays: number): number {
  if (totalDays < 120) return 0;
  if (years < 1) return 30;
  if (years < 3) return 90;
  if (years < 6) return 180;
  if (years < 10) return 240;
  if (years < 20) return 300;
  return 400;
}

/** ค่าจ้างรายวัน = เงินเดือน ÷ 30 (ประมาณ) */
export function severancePay(monthlySalary: number, days: number) {
  const daily = monthlySalary / 30;
  return { daily: r2(daily), total: r2(daily * days) };
}
