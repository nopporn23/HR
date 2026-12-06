import { redirect } from "next/navigation";
import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { AnnounceForm } from "../../../components/AuthForms";
import { getUser } from "../../../lib/auth";
import { listAnnouncements, KINDS } from "../../../lib/news";
import { fmtTime } from "../../../lib/history";
import { deleteAnnouncementAction } from "../../auth/actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "จัดการประกาศ | HR Starter Hub", robots: { index: false, follow: false } };

export default async function Page() {
  const me = await getUser();
  if (!me || me.role !== "admin") redirect("/login");
  const items = await listAnnouncements(100);
  return (
    <>
      <Header />
      <main id="main" className="wrap acct">
        <section className="card">
          <h1 style={{ margin: 0, color: "var(--navy)" }}>ประกาศข่าวสาร / อัปเดตระบบ</h1>
          <p className="muted small"><Link href="/account">← บัญชีของฉัน</Link> · <Link href="/news">ดูหน้าที่ผู้ใช้เห็น</Link></p>
          <AnnounceForm />
        </section>
        <section className="card">
          <h2>ประกาศที่ผ่านมา ({items.length})</h2>
          {items.length === 0 && <p className="muted">ยังไม่มี</p>}
          {items.map((a) => (
            <div key={a.id} className="annrow">
              <div><span className={"ev " + (KINDS[a.kind] ?? KINDS.info).c}>{(KINDS[a.kind] ?? KINDS.info).t}</span> <b>{a.title}</b><br /><small className="muted">{fmtTime(a.created_at)}</small></div>
              <form action={deleteAnnouncementAction}><input type="hidden" name="id" value={a.id} /><button className="btn-mini bad">ลบ</button></form>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
