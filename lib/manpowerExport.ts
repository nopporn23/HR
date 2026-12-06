import { Row, Settings, calcRow, productiveHours, totals, num } from "./manpower";

// ส่งออก Excel (.xlsx) — มีสูตรจริงในเซลล์ แก้ตัวเลขใน Excel แล้วคำนวณต่อได้ + ใส่ค่าที่คำนวณไว้ให้โปรแกรมดูไฟล์แบบอ่านอย่างเดียว
// withResults=false ใช้เฉพาะตอนทดสอบสูตรด้วย LibreOffice
export async function buildWorkbook(rows: Row[], s: Settings, withResults = true) {
  const ExcelJS = (await import("exceljs")).default;
  const wb = new ExcelJS.Workbook();
  wb.creator = "HR Starter Hub";
  const font = { name: "Tahoma", size: 10 };
  const head = (c: import("exceljs").Cell) => {
    c.font = { ...font, bold: true, color: { argb: "FFFFFFFF" } };
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1A3A5C" } };
    c.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
    c.border = { top: { style: "thin" }, left: { style: "thin" }, bottom: { style: "thin" }, right: { style: "thin" } };
  };

  /* ---------- Sheet 2: สมมติฐาน (สร้างก่อน เพราะ Sheet 1 อ้างอิง) ---------- */
  const a = wb.addWorksheet("สมมติฐาน");
  const A = [
    ["ชื่อองค์กร/หน่วยงาน", s.org || "-"], ["ปีที่วางแผน (พ.ศ.)", s.year], ["วันทำงานต่อสัปดาห์", s.daysPerWeek],
    ["สัปดาห์ต่อปี", s.weeksPerYear], ["วันหยุดนักขัตฤกษ์ต่อปี", s.holidays], ["วันลาเฉลี่ยต่อคนต่อปี", s.leaveDays],
    ["ชั่วโมงทำงานต่อวัน", s.hoursPerDay], ["ประสิทธิภาพการใช้เวลา (%)", s.efficiency],
    ["ส่วนเพิ่มจากเงินเดือน เช่น ประกันสังคม/สวัสดิการ (%)", s.oncost], ["โบนัสเฉลี่ย (เดือน)", s.bonusMonths],
  ];
  A.forEach((r, i) => { a.getCell(i + 1, 1).value = r[0]; a.getCell(i + 1, 2).value = r[1] as string | number; });
  a.getCell("A11").value = "ชั่วโมงผลิตภาพต่อคนต่อปี";
  a.getCell("B11").value = withResults
    ? { formula: "MAX(0,(B3*B4-B5-B6)*B7*B8/100)", result: productiveHours(s) }
    : { formula: "MAX(0,(B3*B4-B5-B6)*B7*B8/100)" } as never;
  a.getCell("B11").numFmt = "#,##0.0";
  a.getCell("A11").font = { ...font, bold: true };
  a.getCell("B11").font = { ...font, bold: true };
  ["A12", "A13", "A14", "A15", "A16", "A17", "A18", "A19"].forEach((k) => (a.getCell(k).font = font));
  a.getCell("A13").value = "สูตร";
  a.getCell("A13").font = { ...font, bold: true };
  [
    "ชั่วโมงงานต่อปี = ปริมาณงานต่อปี × นาทีมาตรฐานต่อหน่วย ÷ 60",
    "FTE ที่ต้องใช้ = ชั่วโมงงานต่อปี ÷ ชั่วโมงผลิตภาพต่อคนต่อปี",
    "กรอบอัตราเป้าหมาย = MAX(ปัดขึ้น(FTE), ขั้นต่ำตามโครงสร้าง)",
    "ส่วนต่าง = เป้าหมาย − คนปัจจุบัน (บวก = ขาด, ลบ = เกิน)",
    "ลาออกที่คาด = ปัดเศษ(คนปัจจุบัน × อัตราลาออก%)",
    "ต้องรับเพิ่ม = MAX(0, เป้าหมาย − (คนปัจจุบัน − ลาออกที่คาด))",
    "ต้นทุนต่อคนต่อปี = เงินเดือน × (12 + เดือนโบนัส) × (1 + ส่วนเพิ่ม%)",
  ].forEach((t, i) => { a.getCell(14 + i, 1).value = t; a.getCell(14 + i, 1).font = font; });
  a.getCell("A22").value = "หมายเหตุ: เป็นตัวอย่างเพื่อประกอบการวางแผน/ข้อเสนอแนะ ไม่ใช่มาตรฐานตามกฎหมาย — ปรับค่าสมมติฐานตามข้อมูลจริงของหน่วยงาน";
  a.getCell("A22").font = { ...font, italic: true };
  a.getColumn(1).width = 58; a.getColumn(2).width = 24;
  for (let i = 1; i <= 10; i++) { a.getCell(i, 1).font = font; a.getCell(i, 2).font = font; a.getCell(i, 2).alignment = { horizontal: "right" }; }

  /* ---------- Sheet 1: แผนอัตรากำลัง ---------- */
  const w = wb.addWorksheet("แผนอัตรากำลัง", { views: [{ state: "frozen", ySplit: 4, xSplit: 2 }] });
  w.mergeCells("A1:Q1"); w.getCell("A1").value = `แผนอัตรากำลัง ปี ${s.year}${s.org ? " — " + s.org : ""}`;
  w.getCell("A1").font = { ...font, size: 14, bold: true, color: { argb: "FF1A3A5C" } };
  w.mergeCells("A2:Q2"); w.getCell("A2").value = "คำนวณแบบ Workload-based (ดูสมมติฐานและสูตรในชีต “สมมติฐาน”)";
  w.getCell("A2").font = { ...font, italic: true };
  const H = ["แผนก", "ตำแหน่ง", "คนปัจจุบัน", "ปริมาณงาน/ปี (หน่วย)", "เวลามาตรฐาน (นาที/หน่วย)", "ชั่วโมงงาน/ปี", "FTE ที่ต้องใช้", "ขั้นต่ำตามโครงสร้าง",
    "กรอบอัตราเป้าหมาย", "ส่วนต่าง (+ขาด/−เกิน)", "อัตราลาออกที่คาด (%)", "ลาออกที่คาด (คน)", "ต้องรับเพิ่ม (คน)", "เงินเดือนเฉลี่ย (บาท/เดือน)",
    "ต้นทุนต่อคนต่อปี", "ต้นทุนการรับเพิ่ม/ปี", "ต้นทุนกรอบอัตราเป้าหมาย/ปี"];
  const hr = w.getRow(4); H.forEach((t, i) => { hr.getCell(i + 1).value = t; head(hr.getCell(i + 1)); }); hr.height = 42;
  const P = "'สมมติฐาน'!";
  const first = 5;
  rows.forEach((r, i) => {
    const n = first + i, x = calcRow(r, s), row = w.getRow(n);
    const f = (formula: string, result: number) => (withResults ? { formula, result } : { formula });
    const v: (string | number | { formula: string; result?: number })[] = [
      r.dept, r.pos, Math.floor(num(r.current)), num(r.volume), num(r.minutes),
      f(`D${n}*E${n}/60`, x.workHours),
      f(`IF(${P}$B$11>0,F${n}/${P}$B$11,0)`, x.fte),
      Math.floor(num(r.minHead)),
      f(`MAX(ROUNDUP(ROUND(G${n},6),0),H${n})`, x.target),
      f(`I${n}-C${n}`, x.gap),
      num(r.attrition),
      f(`ROUND(C${n}*K${n}/100,0)`, x.leavers),
      f(`MAX(0,I${n}-(C${n}-L${n}))`, x.hires),
      num(r.salary),
      f(`N${n}*(12+${P}$B$10)*(1+${P}$B$9/100)`, x.costPerHead),
      f(`M${n}*O${n}`, x.costHires),
      f(`I${n}*O${n}`, x.costTarget),
    ];
    v.forEach((val, k) => { const c = row.getCell(k + 1); c.value = val as never; c.font = font; c.border = { top: { style: "hair" }, bottom: { style: "hair" }, left: { style: "hair" }, right: { style: "hair" } }; });
  });
  const last = first + rows.length - 1, tr = last + 1, t = totals(rows, s);
  const tv: Record<string, number> = { C: t.current, F: t.workHours, G: t.fte, H: t.minHead, I: t.target, J: t.gap, L: t.leavers, M: t.hires, P: t.costHires, Q: t.costTarget };
  w.getCell(`A${tr}`).value = "รวม";
  for (const col of Object.keys(tv)) w.getCell(`${col}${tr}`).value = withResults ? { formula: `SUM(${col}${first}:${col}${last})`, result: tv[col] } : { formula: `SUM(${col}${first}:${col}${last})` } as never;
  for (let k = 1; k <= 17; k++) { const c = w.getRow(tr).getCell(k); c.font = { ...font, bold: true }; c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEAF1F8" } }; c.border = { top: { style: "thin" }, bottom: { style: "double" } }; }
  const fmt: Record<string, string> = { D: "#,##0", F: "#,##0.0", G: "0.00", N: "#,##0", O: "#,##0", P: "#,##0", Q: "#,##0", K: "0.0" };
  for (let n = first; n <= tr; n++) for (const [col, nf] of Object.entries(fmt)) w.getCell(`${col}${n}`).numFmt = nf;
  const widths = [20, 22, 11, 14, 14, 13, 11, 12, 13, 14, 13, 12, 12, 15, 15, 17, 19];
  widths.forEach((wd, i) => (w.getColumn(i + 1).width = wd));
  w.getCell(`A${tr + 2}`).value = "กรอบเป้าหมายและตัวเลขเป็นการประมาณ/ข้อเสนอแนะ ต้องผ่านการพิจารณาและอนุมัติจากผู้มีอำนาจ ก่อนใช้งานจริง";
  w.getCell(`A${tr + 2}`).font = { ...font, italic: true };
  w.pageSetup = { orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 };
  wb.views = [{ activeTab: 0, x: 0, y: 0, width: 10000, height: 20000, firstSheet: 0, visibility: "visible" }];
  return wb;
}

export async function downloadXlsx(rows: Row[], s: Settings) {
  const wb = await buildWorkbook(rows, s, true);
  const buf = await wb.xlsx.writeBuffer();
  const blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `manpower-plan-${s.year}.xlsx`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
