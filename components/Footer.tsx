import Link from "next/link";
import Icon from "./ui/Icon";
import { PAGES } from "../lib/siteIndex";

const cols = [
  { h: "เรียนรู้", k: ["learn", "career", "handbook"] },
  { h: "โปรแกรมและเครื่องมือ", k: ["apps", "tools", "kpi", "calendar"] },
  { h: "กฎหมายและข้อมูล", k: ["law", "foreign", "supplies", "news"] },
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" className="brand on-dark"><span className="logo" aria-hidden="true"><Icon name="users" size={20} strokeWidth={2} /></span><b>HR Starter Hub</b></Link>
            <p className="foot-about">ศูนย์รวมความรู้ เครื่องมือ แบบฟอร์ม และเทมเพลต AI สำหรับคนทำงาน HR</p>
          </div>
          {cols.map((c) => (
            <nav key={c.h} aria-label={c.h}>
              <h4>{c.h}</h4>
              <ul>{c.k.map((k) => <li key={k}><Link href={PAGES[k].href}>{PAGES[k].label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="foot-bot">
          <p>© {new Date().getFullYear()} HR Starter Hub — สงวนลิขสิทธิ์</p>
          <p className="muted">
            เนื้อหาและภาพประกอบในเว็บนี้จัดทำเพื่อการเรียนรู้ภายใน ห้ามคัดลอก ดัดแปลง เผยแพร่ หรือนำไปใช้ฝึกโมเดล AI / เก็บข้อมูลอัตโนมัติ (scraping) โดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร
            · ข้อมูลกฎหมายเป็นเพียงแนวทางเบื้องต้น ไม่ใช่คำแนะนำทางกฎหมาย
          </p>
        </div>
      </div>
    </footer>
  );
}
