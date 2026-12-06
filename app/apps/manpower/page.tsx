import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import ManpowerPlanner from "../../../components/ManpowerPlanner";

export const metadata: Metadata = { title: "วางแผนอัตรากำลัง — โปรแกรมช่วย HR" };

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero small noprint"><div className="wrap">
          <p className="muted" style={{ margin: 0 }}><Link href="/apps" style={{ color: "inherit" }}>← โปรแกรมช่วย HR</Link></p>
          <h1>1. วางแผนอัตรากำลัง</h1>
          <p>กรอกปริมาณงานและข้อมูลตำแหน่ง → ได้จำนวนคนที่ต้องใช้ ส่วนต่าง จำนวนที่ต้องรับเพิ่ม และต้นทุน พร้อมพิมพ์/PDF หรือส่งออก Excel</p>
        </div></section>
        <section className="wrap sec">
          <details className="noprint howto">
            <summary>วิธีวางแผนอัตรากำลัง (Workload-based) แบบสั้น</summary>
            <ol className="plain">
              <li>หาปริมาณงานต่อปีของแต่ละตำแหน่ง (เช่น จำนวนชิ้นงาน/ใบสั่ง/เอกสาร) และเวลามาตรฐานต่อหน่วย (นาที) จากการจับเวลาหรือข้อมูลย้อนหลัง</li>
              <li>คำนวณชั่วโมงผลิตภาพต่อคนต่อปี หักวันหยุด วันลา และเวลาที่ไม่ใช่งานจริง</li>
              <li>FTE ที่ต้องใช้ = ชั่วโมงงานทั้งปี ÷ ชั่วโมงผลิตภาพต่อคน แล้วปัดขึ้นเป็นจำนวนคน และไม่ต่ำกว่าขั้นต่ำตามโครงสร้าง (เช่น ต้องมีคนครบทุกกะ)</li>
              <li>เทียบกับคนปัจจุบัน หักคนที่คาดว่าจะลาออก เพื่อดูว่าต้องรับเพิ่มกี่คน และประมาณต้นทุน</li>
              <li>นำเสนอผู้บริหาร พร้อมเหตุผลและสมมติฐาน เพื่อพิจารณาอนุมัติ</li>
            </ol>
          </details>
          <ManpowerPlanner />
        </section>
      </main>
      <Footer />
    </>
  );
}
