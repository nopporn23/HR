import Header from "../../components/Header";
import Footer from "../../components/Footer";
import MarkSeen from "../../components/MarkSeen";
import { getUser } from "../../lib/auth";
import { listAnnouncements, seenAt, KINDS } from "../../lib/news";
import { fmtTime } from "../../lib/history";

export const dynamic = "force-dynamic";
export const metadata = { title: "ข่าวสารและการอัปเดตระบบ | HR Starter Hub" };

export default async function Page() {
  const [user, items] = [await getUser(), await listAnnouncements(50)];
  const seen = user ? await seenAt(user.id) : null;
  return (
    <>
      <Header />
      <main id="main" className="wrap acct">
        <section className="card">
          <h1 style={{ margin: 0, color: "var(--navy)" }}>ข่าวสารและการอัปเดตระบบ</h1>
          <p className="muted small">ประกาศจากผู้ดูแลระบบ เช่น ฟีเจอร์ใหม่ การปรับปรุง และช่วงปิดปรับปรุงระบบ{user?.role === "admin" && <> · <a href="/admin/announcements">จัดการประกาศ</a></>}</p>
        </section>
        {items.length === 0 && <section className="card"><p className="muted" style={{ margin: 0 }}>ยังไม่มีประกาศ</p></section>}
        {items.map((a) => {
          const k = KINDS[a.kind] ?? KINDS.info;
          const isNew = !!seen && new Date(a.created_at) > new Date(seen);
          return (
            <article key={a.id} className={"card news " + a.kind}>
              <div className="newshead"><span className={"ev " + k.c}>{k.t}</span>{isNew && <span className="newtag">ใหม่</span>}<small className="muted">{fmtTime(a.created_at)}</small></div>
              <h2>{a.title}</h2>
              <p className="newsbody">{a.body}</p>
            </article>
          );
        })}
        {user && <MarkSeen />}
      </main>
      <Footer />
    </>
  );
}
