import { redirect } from "next/navigation";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { DeleteForm } from "../../components/AuthForms";
import { getUser } from "../../lib/auth";
import { logoutAction } from "../auth/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "บัญชีของฉัน | HR Starter Hub", robots: { index: false, follow: false } };

export default async function Page() {
  const u = await getUser();
  if (!u) redirect("/login");
  return (
    <>
      <Header />
      <main className="wrap authpage">
        <div className="card authcard">
          <h1>บัญชีของฉัน</h1>
          <table className="kv"><tbody>
            <tr><th>ชื่อ</th><td>{u.name}</td></tr>
            <tr><th>อีเมล</th><td>{u.email}</td></tr>
            <tr><th>แผนก</th><td>{u.department ?? "-"}</td></tr>
            <tr><th>สิทธิ์</th><td>{u.role === "admin" ? "ผู้ดูแลระบบ" : "ผู้ใช้ทั่วไป"}</td></tr>
          </tbody></table>
          <div className="row">
            {u.role === "admin" && <Link href="/admin/users" className="btn-solid">จัดการผู้ใช้</Link>}
            <form action={logoutAction}><button className="btn-ghost">ออกจากระบบ</button></form>
          </div>
        </div>
        <div className="card authcard">
          <h2>ลบบัญชีและข้อมูลของฉัน (PDPA)</h2>
          <p className="muted small">⚠ การลบเป็นถาวร ข้อมูลส่วนตัวและเซสชันทั้งหมดจะถูกลบ</p>
          <DeleteForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
