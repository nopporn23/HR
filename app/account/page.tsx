import { redirect } from "next/navigation";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { DeleteForm } from "../../components/AuthForms";
import { getUser } from "../../lib/auth";
import { myHistory, fmtTime, EVENT_LABEL, RETENTION_DAYS } from "../../lib/history";
import { logoutAction } from "../auth/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "บัญชีของฉัน | HR Starter Hub", robots: { index: false, follow: false } };

export default async function Page() {
  const u = await getUser();
  if (!u) redirect("/login");
  const hist = await myHistory(u.id, 20);
  const lastOk = hist.filter((h) => h.event === "login")[1]; // [0] คือครั้งนี้
  const fails = hist.filter((h) => h.event === "login_fail").length;
  return (
    <>
      <Header />
      <main id="main" className="wrap acct">
        <section className="profile card">
          <div className="avatar" aria-hidden="true">{u.name.trim().charAt(0).toUpperCase()}</div>
          <div className="pinfo">
            <h1>{u.name}</h1>
            <p className="pmail">{u.email}</p>
            <span className={"rolebadge " + u.role}>{u.role === "admin" ? "ผู้ดูแลระบบ" : "ผู้ใช้ทั่วไป"}</span>
          </div>
          <div className="pacts">
            {u.role === "admin" && <><Link href="/admin/users" className="btn-solid">จัดการผู้ใช้</Link><Link href="/admin/announcements" className="btn-ghost">ประกาศข่าวสาร</Link><Link href="/admin/history" className="btn-ghost">ประวัติทั้งระบบ</Link></>}
            <form action={logoutAction}><button className="btn-ghost">ออกจากระบบ</button></form>
          </div>
        </section>

        <section className="card">
          <h2>ประวัติการเข้าใช้งานของฉัน</h2>
          <p className="muted small">
            {lastOk ? <>เข้าสู่ระบบครั้งก่อน: <b>{fmtTime(lastOk.at)}</b> ({lastOk.detail ?? "ไม่ทราบอุปกรณ์"})</> : "นี่คือการเข้าสู่ระบบครั้งแรกที่บันทึกไว้"}
          </p>
          {fails > 0 && <p className="msg err">⚠ พบการใส่รหัสผ่านผิด {fails} ครั้งในประวัติล่าสุด — ถ้าไม่ใช่คุณ ควรเปลี่ยนรหัสผ่าน/แจ้งผู้ดูแลระบบ</p>}
          <div className="tablewrap">
            <table className="tbl hist">
              <thead><tr><th>เวลา</th><th>เหตุการณ์</th><th>อุปกรณ์</th></tr></thead>
              <tbody>
                {hist.length === 0 && <tr><td colSpan={3} className="muted">ยังไม่มีประวัติ</td></tr>}
                {hist.map((h) => {
                  const e = EVENT_LABEL[h.event] ?? { t: h.event, k: "info" as const };
                  return (
                    <tr key={h.id}>
                      <td data-l="เวลา">{fmtTime(h.at)}</td>
                      <td data-l="เหตุการณ์"><span className={"ev " + e.k}>{e.t}</span></td>
                      <td data-l="อุปกรณ์">{h.detail ?? "-"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="muted small">แสดง 20 รายการล่าสุด · ไม่เก็บที่อยู่ IP · ประวัติเก่ากว่า {RETENTION_DAYS} วันถูกลบอัตโนมัติ (ข้อเสนอแนะตามหลัก PDPA ให้เก็บเท่าที่จำเป็น)</p>
        </section>

        <details className="card dangerzone">
          <summary>ลบบัญชีและข้อมูลของฉัน (PDPA)</summary>
          <p className="muted small">⚠ การลบเป็นถาวร ข้อมูลส่วนตัว เซสชัน และประวัติการเข้าใช้งานทั้งหมดของคุณจะถูกลบ</p>
          <DeleteForm hasPassword={u.has_password} />
        </details>
      </main>
      <Footer />
    </>
  );
}
