import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import DbTest from "../../components/DbTest";
import GoogleButton from "../../components/GoogleButton";
import { LoginForm } from "../../components/AuthForms";

export const metadata = { title: "เข้าสู่ระบบ | HR Starter Hub", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <>
      <Header />
      <main className="wrap authpage">
        <div className="card authcard">
          <h1>เข้าสู่ระบบ</h1>
          <LoginForm />
          <GoogleButton mode="login" />
          <details className="setup"><summary>ตรวจสอบระบบ (สำหรับผู้ดูแล)</summary><DbTest /></details>
          <p className="muted small">ยังไม่มีบัญชี? <Link href="/register">ลงทะเบียน</Link></p>
        </div>
      </main>
      <Footer />
    </>
  );
}
