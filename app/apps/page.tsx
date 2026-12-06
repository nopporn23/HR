import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata: Metadata = { title: "โปรแกรมช่วย HR ทำงาน — HR Starter Hub" };

// 8 งานตามวงจรงาน HR (Employee Lifecycle) — งานที่ยังไม่เปิดเป็นแผนที่จะทำต่อ (ข้อเสนอแนะ)
const APPS = [
  { n: 1, t: "วางแผนอัตรากำลัง", d: "คำนวณจำนวนคนที่ต้องใช้จากปริมาณงาน เทียบกับคนปัจจุบัน คาดการลาออก และต้นทุน — พิมพ์/PDF หรือส่งออก Excel", href: "/apps/manpower" },
  { n: 2, t: "สรรหา/สัมภาษณ์", d: "ใบขออัตรากำลัง แบบประเมินสัมภาษณ์ และตารางติดตามผู้สมัคร" },
  { n: 3, t: "จ้างงาน/Onboarding", d: "เช็กลิสต์พนักงานใหม่ เอกสารจ้างงาน และแผนปฐมนิเทศ" },
  { n: 4, t: "ฝึกอบรม/พัฒนา", d: "สำรวจความต้องการอบรม (TNA) และแผนอบรมประจำปี" },
  { n: 5, t: "ประเมินผล", d: "แบบประเมินผลงาน คำนวณคะแนน และสรุปผล" },
  { n: 6, t: "ค่าตอบแทน/สวัสดิการ", d: "ตอนนี้มีเครื่องมือคำนวณ OT ประกันสังคม อายุงาน ที่หน้าเครื่องมือ", href: "/tools", link: "ไปหน้าเครื่องมือคำนวณ" },
  { n: 7, t: "ดูแลความสัมพันธ์/วินัย", d: "ตัวอย่างหนังสือเตือนและบันทึกการสอบข้อเท็จจริง (ดูแนวทางที่คู่มือ HR)", href: "/handbook", link: "ไปคู่มือ HR" },
  { n: 8, t: "พ้นสภาพ/Exit", d: "ตอนนี้มีเครื่องมือคำนวณค่าชดเชยที่หน้าเครื่องมือ ส่วนแบบ Exit Interview อยู่ในแผน", href: "/tools", link: "ไปหน้าเครื่องมือคำนวณ" },
];

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero small"><div className="wrap">
          <h1>โปรแกรมช่วย HR ทำงาน</h1>
          <p>เครื่องมือสำหรับงาน 8 ขั้นตามวงจรงาน HR — กรอกข้อมูล ได้รายงานพร้อมพิมพ์ หรือส่งออก Excel / PDF</p>
        </div></section>
        <section className="wrap sec">
          <div className="grid">
            {APPS.map((a) => (
              <article className="card appcard" key={a.n}>
                <span className="appn">{a.n}</span>
                <h3>{a.t}</h3>
                <p className="mini">{a.d}</p>
                {a.href && a.n === 1
                  ? <Link href={a.href} className="btn-solid">เปิดโปรแกรม</Link>
                  : a.href ? <Link href={a.href} className="btn-ghost">{a.link}</Link>
                  : <span className="soon">เร็วๆ นี้</span>}
              </article>
            ))}
          </div>
          <p className="note">⚠ ข้อมูลที่กรอกในโปรแกรมเก็บในเครื่องของคุณเท่านั้น ห้ามกรอกข้อมูลส่วนบุคคลรายคน (PDPA) ผลลัพธ์เป็นการประมาณ/ข้อเสนอแนะ ต้องผ่านการพิจารณาของผู้มีอำนาจก่อนใช้จริง</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
