import { redirect } from "next/navigation";
import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { getUser } from "../../../lib/auth";
import { getPool } from "../../../lib/db";
import { setStatusAction } from "../../auth/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "จัดการผู้ใช้ | HR Starter Hub", robots: { index: false, follow: false } };

const label = { pending: "รออนุมัติ", active: "ใช้งานได้", disabled: "ระงับ" } as const;

export default async function Page() {
  const me = await getUser();
  if (!me || me.role !== "admin") redirect("/login");
  const r = await getPool()!.query("SELECT id,name,email,role,status,created_at,last_login_at FROM users ORDER BY (status='pending') DESC, created_at DESC LIMIT 500");
  const fmt = (d: Date | null) => (d ? new Date(d).toLocaleString("th-TH", { dateStyle: "short", timeStyle: "short" }) : "-");
  return (
    <>
      <Header />
      <main id="main" className="wrap authpage wide">
        <div className="card">
          <h1>จัดการผู้ใช้</h1>
          <p className="muted small"><Link href="/account">← บัญชีของฉัน</Link> · <Link href="/admin/history">ประวัติเข้าใช้งาน</Link> · <Link href="/admin/announcements">ประกาศข่าวสาร</Link> · ตรวจสอบว่าเป็นพนักงานจริงก่อนอนุมัติ</p>
          <div className="tablewrap">
            <table className="tbl">
              <thead><tr><th>ชื่อ</th><th>อีเมล</th><th>สถานะ</th><th>สมัครเมื่อ</th><th>เข้าล่าสุด</th><th></th></tr></thead>
              <tbody>
                {r.rows.map((u) => (
                  <tr key={u.id}>
                    <td>{u.name}{u.role === "admin" ? " 👑" : ""}</td><td>{u.email}</td>
                    <td><span className={"pill " + u.status}>{label[u.status as keyof typeof label]}</span></td>
                    <td>{fmt(u.created_at)}</td><td>{fmt(u.last_login_at)}</td>
                    <td>
                      {u.id !== me.id && (
                        <div className="acts">
                          {u.status !== "active" && (
                            <form action={setStatusAction}><input type="hidden" name="id" value={u.id} /><input type="hidden" name="status" value="active" /><button className="btn-mini ok">อนุมัติ</button></form>
                          )}
                          {u.status !== "disabled" && (
                            <form action={setStatusAction}><input type="hidden" name="id" value={u.id} /><input type="hidden" name="status" value="disabled" /><button className="btn-mini bad">ระงับ</button></form>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
