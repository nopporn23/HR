import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import DbTest from "../../components/DbTest";
import GoogleButton from "../../components/GoogleButton";
import { RegisterForm } from "../../components/AuthForms";

export const metadata = { title: "ลงทะเบียนเข้าใช้งาน | HR Starter Hub", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <>
      <Header />
      <main className="wrap authpage">
        <div className="card authcard">
          <h1>ลงทะเบียนเข้าใช้งาน</h1>
          <p className="muted">กรอกข้อมูลเท่าที่จำเป็น ผู้ดูแลระบบจะตรวจสอบและอนุมัติก่อนเข้าใช้งาน</p>
          <RegisterForm />
          <GoogleButton mode="register" />
          <details className="setup"><summary>ตรวจสอบระบบ (สำหรับผู้ดูแล)</summary><DbTest /></details>
          <p className="muted small">มีบัญชีแล้ว? <Link href="/login">เข้าสู่ระบบ</Link></p>
        </div>
        <div className="card authcard" id="privacy">
          <h2>ประกาศความเป็นส่วนตัว (PDPA) — ฉบับย่อ</h2>
          <ul>
            <li><b>ข้อมูลที่เก็บ:</b> ชื่อ-นามสกุล, อีเมล, รหัสผ่าน (เก็บแบบ hash ด้วย scrypt ไม่เก็บรหัสจริง), เวลาลงทะเบียน/เข้าสู่ระบบ</li>
            <li><b>วัตถุประสงค์:</b> ยืนยันตัวตนและจัดการสิทธิ์เข้าใช้งานเว็บนี้เท่านั้น</li>
            <li><b>ไม่เก็บ:</b> เลขบัตรประชาชน, ข้อมูลสุขภาพ, ที่อยู่ IP, ข้อมูลชีวมาตร</li>
            <li><b>ผู้เข้าถึงข้อมูล:</b> ผู้ดูแลระบบที่ได้รับมอบหมายเท่านั้น</li>
            <li><b>สิทธิ์ของท่าน:</b> ลบบัญชีและข้อมูลได้เองที่หน้า &quot;บัญชีของฉัน&quot; ตลอดเวลา</li>
          </ul>
          <p className="muted small">ข้อเสนอแนะ: บริษัทควรให้ DPO/ฝ่ายกฎหมายตรวจและปรับประกาศฉบับเต็มก่อนใช้งานจริง — ข้อความนี้ไม่ใช่คำปรึกษาทางกฎหมาย</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
