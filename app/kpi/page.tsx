import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import KpiPlan from "../../components/KpiPlan";
import { formulas } from "../../lib/kpi";

export const metadata: Metadata = { title: "ตัวอย่าง KPI และแผนงานประจำปีของ HR — HR Starter Hub" };

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero small"><div className="wrap">
          <h1>KPI และแผนงานประจำปีของ HR</h1>
          <p>ตัวอย่างตัวชี้วัด สูตรคำนวณ และแผนงานรายไตรมาส แยกตามสายงาน HR — เลือกตำแหน่งแล้วนำไปปรับใช้</p>
        </div></section>

        <section className="wrap sec">
          <div className="warn"><strong>อ่านก่อนใช้</strong><ul>
            <li>ทั้งหมดเป็น <b>ตัวอย่างและข้อเสนอแนะ</b> ไม่ใช่มาตรฐานตามกฎหมาย — ค่าเป้าหมายต้องตั้งจากข้อมูลย้อนหลังและขนาดธุรกิจของแต่ละบริษัท</li>
            <li>รายการที่ติดสัญลักษณ์ ⚠ เกี่ยวกับความปลอดภัย/กฎหมาย/ข้อมูลส่วนบุคคล ควรตรวจกับ จป. ฝ่ายกฎหมาย หรือ DPO ก่อนกำหนดเป้า</li>
            <li>วันครบกำหนดตามกฎหมายแต่ละเรื่อง ดูที่หน้า <a href="/calendar">ปฏิทินงาน HR</a> และตรวจกับหน่วยงานรัฐก่อนใช้งานจริง</li>
          </ul></div>
        </section>

        <section className="wrap sec">
          <h2>1. เลือกสายงาน</h2>
          <KpiPlan />
        </section>

        <section className="wrap sec">
          <h2>2. สูตร KPI พื้นฐานพร้อมตัวอย่างตัวเลข</h2>
          <div className="tablewrap">
            <table>
              <thead><tr><th>ตัวชี้วัด</th><th>สูตร</th><th>ตัวอย่างคำนวณ</th></tr></thead>
              <tbody>
                {formulas.map((f) => (<tr key={f.n}><td data-l="ตัวชี้วัด"><b>{f.n}</b></td><td data-l="สูตร">{f.f}</td><td data-l="ตัวอย่าง">{f.ex}</td></tr>))}
              </tbody>
            </table>
          </div>
          <p className="note">เคล็ดลับ: ใช้สูตรและช่วงเวลาเดียวกันทุกครั้ง (เช่น รายเดือน/รายปี) เพื่อเปรียบเทียบข้ามช่วงได้ และเก็บข้อมูลดิบไว้ตรวจสอบย้อนหลัง</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
