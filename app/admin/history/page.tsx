import { redirect } from "next/navigation";
import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { getUser } from "../../../lib/auth";
import { allHistory, fmtTime, EVENT_LABEL, RETENTION_DAYS } from "../../../lib/history";

export const dynamic = "force-dynamic";
export const metadata = { title: "ประวัติการเข้าใช้งานทั้งระบบ | HR Starter Hub", robots: { index: false, follow: false } };

export default async function Page() {
  const me = await getUser();
  if (!me || me.role !== "admin") redirect("/login");
  const rows = await allHistory(200);
  return (
    <>
      <Header />
      <main id="main" className="wrap authpage wide">
        <div className="card">
          <h1>ประวัติการเข้าใช้งานทั้งระบบ</h1>
          <p className="muted small"><Link href="/account">← บัญชีของฉัน</Link> · <Link href="/admin/users">จัดการผู้ใช้</Link> · แสดง 200 รายการล่าสุด</p>
          <div className="tablewrap">
            <table className="tbl hist">
              <thead><tr><th>เวลา</th><th>ผู้ใช้</th><th>เหตุการณ์</th><th>อุปกรณ์</th></tr></thead>
              <tbody>
                {rows.length === 0 && <tr><td colSpan={4} className="muted">ยังไม่มีประวัติ</td></tr>}
                {rows.map((h) => {
                  const e = EVENT_LABEL[h.event] ?? { t: h.event, k: "info" as const };
                  return (
                    <tr key={h.id}>
                      <td data-l="เวลา">{fmtTime(h.at)}</td>
                      <td data-l="ผู้ใช้">{h.name ? <>{h.name}<br /><small className="muted">{h.email}</small></> : <span className="muted">(บัญชีที่ถูกลบ/ไม่ระบุ)</span>}</td>
                      <td data-l="เหตุการณ์"><span className={"ev " + e.k}>{e.t}</span></td>
                      <td data-l="อุปกรณ์">{h.detail ?? "-"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="muted small">⚠ ข้อมูลนี้เป็นข้อมูลส่วนบุคคล ใช้เพื่อตรวจสอบความปลอดภัยเท่านั้น ไม่เก็บ IP · ลบอัตโนมัติเมื่อเกิน {RETENTION_DAYS} วัน (ข้อเสนอแนะ) · เมื่อผู้ใช้ลบบัญชี ประวัติของผู้ใช้นั้นถูกลบด้วย</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
