// ตัวอย่างผังองค์กรฝ่าย HR ตามขนาดบริษัท — เป็น "ข้อเสนอแนะ/ตัวอย่าง" ไม่ใช่มาตรฐานตามกฎหมาย
export type Unit = { t: string; d: string; n?: string; outsource?: boolean };
export type OrgChartData = {
  id: string; label: string; size: string; exec: string; head: string; headNote?: string;
  units: Unit[]; side: { t: string; d: string }[]; note: string;
};

export const orgCharts: OrgChartData[] = [
  {
    id: "s", label: "เล็ก", size: "~20–50 คน", exec: "เจ้าของ / ผู้จัดการทั่วไป",
    head: "HR Generalist / Admin", headNote: "1 คน",
    units: [
      { t: "งานทั่วไปทั้งหมด", d: "สรรหา ทำสัญญา ลา/ขาด/สาย ประกันสังคม แฟ้มประวัติ ตอบคำถามพนักงาน", n: "ทำเอง" },
      { t: "Payroll (จ้างภายนอก)", d: "สำนักงานบัญชี/ผู้ให้บริการ Payroll คิดเงินเดือน ภาษี ประกันสังคม", outsource: true },
    ],
    side: [{ t: "ฝ่ายบัญชี", d: "จ่ายเงินเดือน ตรวจยอด" }, { t: "หัวหน้างาน", d: "ขอคน อนุมัติลา/OT" }],
    note: "คนเดียวต้องรอบรู้กว้าง — ควรมีฟอร์มและคู่มือมาตรฐานรองรับ และมีผู้ทำงานแทนเมื่อลา",
  },
  {
    id: "m", label: "กลาง", size: "~50–200 คน", exec: "ผู้จัดการทั่วไป / MD",
    head: "HR Manager", headNote: "ทีมรวม ~2–4 คน",
    units: [
      { t: "HR Generalist / Recruiter", d: "สรรหา สัญญา ปฐมนิเทศ พนักงานสัมพันธ์ วินัย", n: "1 คน" },
      { t: "Payroll Officer", d: "เงินเดือน OT โบนัส ประกันสังคม ภาษี", n: "1 คน" },
      { t: "HR Admin", d: "แฟ้มประวัติ เวลา เอกสาร หนังสือรับรอง", n: "1 คน" },
    ],
    side: [{ t: "จป./Safety", d: "ประสานเรื่อง Safety Induction ตรวจสุขภาพ" }, { t: "หัวหน้าแผนก", d: "แผนกำลังคน ประเมินผล" }],
    note: "จุดที่ควรเริ่มแยก Payroll ออกจากงานทั่วไป และเริ่มมีคู่มือพนักงาน/ระเบียบชัดเจน",
  },
  {
    id: "l", label: "ใหญ่", size: "~200–500 คน (โรงงาน)", exec: "กรรมการผู้จัดการ / ผู้จัดการโรงงาน",
    head: "HR Manager", headNote: "ทีมรวม ~3–6 คน",
    units: [
      { t: "Recruitment & Training", d: "สรรหา ปฐมนิเทศ แผนอบรมประจำปี", n: "1 คน" },
      { t: "C&B / Payroll", d: "โครงสร้างเงินเดือน สวัสดิการ Payroll", n: "1–2 คน" },
      { t: "Employee Relations", d: "วินัย ข้อร้องเรียน คณะกรรมการสวัสดิการ", n: "1 คน" },
      { t: "HR Admin / HRIS", d: "ข้อมูลพนักงาน ระบบ HRIS เวลา เอกสาร", n: "1 คน" },
    ],
    side: [{ t: "จป./Safety & Environment", d: "มักเป็นสายงานแยกตามโครงสร้างบริษัท ประสานงานใกล้ชิด" }, { t: "ฝ่ายผลิต/QC", d: "แผนกำลังคน กะ OT" }],
    note: "เริ่มมี HRIS แผนอบรมประจำปี และตัวชี้วัด เช่น อัตราลาออก ชั่วโมงอบรม",
  },
  {
    id: "xl", label: "ใหญ่มาก", size: "500+ คน", exec: "กรรมการผู้จัดการ / CEO",
    head: "HR Director / Head of HR", headNote: "ทีมแยกตามสายงาน",
    units: [
      { t: "HRBP", d: "ที่ปรึกษา HR ประจำฝ่ายธุรกิจ/โรงงาน" },
      { t: "Talent Acquisition", d: "สรรหา แบรนด์นายจ้าง" },
      { t: "Learning & Development", d: "อบรม พัฒนาผู้นำ Succession" },
      { t: "Compensation & Benefits", d: "โครงสร้างเงินเดือน Payroll สวัสดิการ" },
      { t: "ER & Compliance", d: "พนักงานสัมพันธ์ กฎหมายแรงงาน PDPA" },
      { t: "HR Admin & HRIS", d: "ข้อมูล ระบบ เอกสาร" },
    ],
    side: [{ t: "จป./Safety & Environment", d: "สายงานแยก ประสานผ่านคณะกรรมการความปลอดภัย" }, { t: "ฝ่ายกฎหมาย/การเงิน", d: "ข้อพิพาท งบค่าแรง" }],
    note: "จำนวนคนต่อทีมขึ้นกับธุรกิจ (กะ แรงงานต่างด้าว สหภาพ) — ใช้ตารางด้านบนเป็นกรอบคร่าวๆ",
  },
];
