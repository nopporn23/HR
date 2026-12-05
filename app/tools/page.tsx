import type { Metadata } from "next";
import Header from "../../components/Header";
import Calculators from "../../components/Calculators";

export const metadata: Metadata = { title: "เครื่องมือคำนวณ HR — HR Starter Hub" };

export default function Tools() {
  return (
    <>
      <Header />
      <main>
        <section className="hero small"><div className="wrap">
          <h1>เครื่องมือคำนวณสำหรับ HR 🧮</h1>
          <p>OT · ประกันสังคม · อายุงาน/พักร้อน · ค่าชดเชย — คำนวณในเครื่องคุณ ไม่ส่งข้อมูลไปที่ใด</p>
        </div></section>
        <section className="wrap sec">
          <div className="warn">
            <strong>อ่านก่อนใช้</strong>
            <ul>
              <li>ผลลัพธ์เป็น “การประมาณ” เพื่อช่วยตรวจสอบเบื้องต้น ไม่ใช่คำแนะนำทางกฎหมาย — ตัวเลขจ่ายจริงต้องเป็นไปตามกฎหมาย สัญญาจ้าง และข้อบังคับบริษัท</li>
              <li>อย่ากรอกชื่อ/ข้อมูลส่วนบุคคลจริง ใช้เพียงตัวเลขเพื่อคำนวณ (PDPA)</li>
              <li>อัตราของประกันสังคมเปลี่ยนตามประกาศ — ตรวจที่ <a href="https://www.sso.go.th" target="_blank" rel="noopener noreferrer">sso.go.th</a> ทุกครั้งก่อนใช้จริง</li>
            </ul>
          </div>
          <Calculators />
        </section>
      </main>
      <footer className="foot"><div className="wrap">HR Starter Hub · เครื่องมือคำนวณเบื้องต้น</div></footer>
    </>
  );
}
