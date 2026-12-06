import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export const dynamic = "force-dynamic";
export const metadata = { title: "ผลการเข้าสู่ระบบ | HR Starter Hub", robots: { index: false, follow: false } };

const MSG: Record<string, { t: string; d: string; ok?: boolean }> = {
  registered: { ok: true, t: "ส่งคำขอลงทะเบียนแล้ว", d: "ผู้ดูแลระบบจะตรวจสอบและอนุมัติ จากนั้นกลับมาเข้าสู่ระบบด้วย Google ได้" },
  pending: { t: "บัญชีรออนุมัติ", d: "บัญชีของคุณยังรอผู้ดูแลระบบอนุมัติ" },
  consent: { t: "ต้องยอมรับประกาศความเป็นส่วนตัวก่อน", d: "ยังไม่พบบัญชีนี้ในระบบ กรุณาไปหน้าลงทะเบียน ติ๊กยอมรับ PDPA แล้วกด “สมัครด้วย Google”" },
  domain: { t: "อีเมลนี้ไม่ได้รับอนุญาต", d: "ระบบจำกัดเฉพาะอีเมลของโดเมนที่กำหนด" },
  busy: { t: "คำขอรออนุมัติเต็มชั่วคราว", d: "กรุณาลองใหม่ภายหลัง" },
  disabled: { t: "บัญชีถูกระงับ", d: "กรุณาติดต่อผู้ดูแลระบบ" },
  off: { t: "ยังไม่เปิดใช้การเข้าสู่ระบบด้วย Google", d: "ผู้ดูแลระบบยังไม่ได้ตั้งค่า กรุณาใช้อีเมลและรหัสผ่าน" },
  error: { t: "เข้าสู่ระบบด้วย Google ไม่สำเร็จ", d: "กรุณาลองใหม่อีกครั้ง หรือใช้อีเมลและรหัสผ่าน" },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ r?: string }> }) {
  const { r } = await searchParams;
  const m = MSG[r ?? "error"] ?? MSG.error;
  return (
    <>
      <Header />
      <main id="main" className="wrap authpage">
        <div className="card authcard">
          <h1>{m.t}</h1>
          <p className={"msg " + (m.ok ? "ok" : "err")}>{m.d}</p>
          <div className="row"><Link href="/login" className="btn-solid">ไปหน้าเข้าสู่ระบบ</Link><Link href="/register" className="btn-ghost">ลงทะเบียน</Link></div>
        </div>
      </main>
      <Footer />
    </>
  );
}
