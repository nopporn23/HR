import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Ico from "../../components/Ico";
import { groups, urgent, checklist, duties, penalty, safety, links } from "../../lib/foreign";

export const metadata: Metadata = { title: "แรงงานต่างด้าว (เมียนมา ลาว กัมพูชา จีน) — HR Starter Hub" };

const Tag = ({ v }: { v: boolean }) => <span className={`tag ${v ? "ok" : "chk"}`}>{v ? "ยืนยันแล้ว" : "ตรวจต้นฉบับ"}</span>;

export default function Foreign() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero small"><div className="wrap">
          <h1>กฎหมายแรงงานต่างด้าว</h1>
          <p>เมียนมา · ลาว · กัมพูชา · จีน — ช่องทางการจ้าง เอกสาร หน้าที่นายจ้าง บทลงโทษ และความปลอดภัย</p>
        </div></section>

        <section className="wrap sec">
          <div className="warn"><strong>อ่านก่อนใช้</strong><ul>
            <li>กฎและมติ ครม. เกี่ยวกับแรงงานต่างด้าวเปลี่ยนบ่อย — หน้านี้เป็นสรุปเบื้องต้นเพื่อการเรียนรู้ ไม่ใช่คำแนะนำทางกฎหมาย ตรวจกับ กกจ. และฝ่ายกฎหมายก่อนดำเนินการจริง</li>
            <li><span className="tag ok">ยืนยันแล้ว</span> = ตรงกับผลค้นหา (ข่าว/เว็บหน่วยงานบางส่วน ไม่ใช่ตัวบทเต็ม) · <span className="tag chk">ตรวจต้นฉบับ</span> = สรุปจากความรู้ทั่วไป ยังไม่ได้ยืนยันในรอบนี้</li>
          </ul></div>

          <div className="warn urgent">
            <strong>{urgent.title}</strong>
            <p style={{ margin: "6px 0" }}>{urgent.body}</p>
            <p className="muted" style={{ margin: 0 }}>{urgent.caveat}</p>
          </div>

          <h2>1. แต่ละสัญชาติ ใช้ช่องทางไหน ทำงานอะไรได้</h2>
          <div className="tablewrap">
            <table>
              <thead><tr><th>สัญชาติ</th><th>ช่องทางที่ใช้</th><th>ประเภทงานที่ทำได้</th><th>หมายเหตุ</th></tr></thead>
              <tbody>
                {groups.map((g) => (
                  <tr key={g.n}>
                    <td data-l="สัญชาติ"><b>{g.n}</b> <Tag v={g.v} /></td>
                    <td data-l="ช่องทาง">{g.route}</td>
                    <td data-l="ประเภทงาน">{g.scope}</td>
                    <td data-l="หมายเหตุ">{g.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="wrap sec">
          <h2>2. เช็กลิสต์เอกสารและการแจ้ง</h2>
          <ul className="lawlist card">
            {checklist.map((c) => (<li key={c.t}>{c.t} <Tag v={c.v} /></li>))}
          </ul>
        </section>

        <section className="wrap sec">
          <h2>3. หน้าที่นายจ้าง และสิ่งที่ห้ามทำ</h2>
          <ul className="lawlist card">
            {duties.map((c) => (<li key={c.t}>{c.t} <Tag v={c.v} /></li>))}
          </ul>
          <div className="warn" style={{ marginTop: 16 }}>
            <strong>{penalty.t}</strong> <span className="tag chk">ยืนยันตัวเลขไม่ได้</span>
            <p style={{ margin: "6px 0 0" }}>{penalty.d}</p>
          </div>
        </section>

        <section className="wrap sec">
          <h2>4. ความปลอดภัยของแรงงานต่างด้าวในโรงงาน</h2>
          <div className="card">
            <h3 className="gh"><Ico e="🦺" sm /> ข้อควรทำ</h3>
            <ul>{safety.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <p className="note">⚠ ความปลอดภัย: ความเข้าใจผิดเพราะภาษาเป็นสาเหตุอุบัติเหตุจากสารเคมีที่ป้องกันได้ — ประสานฝ่าย Safety/จป. ให้ครอบคลุมพนักงานต่างด้าวทุกคนก่อนเริ่มงาน</p>
        </section>

        <section className="wrap sec">
          <h2>5. แหล่งอ้างอิงทางการ</h2>
          <div className="grid">
            {links.map((l) => (
              <a key={l.u} className="card link" href={l.u} target="_blank" rel="noopener noreferrer">
                <Ico e="🔗" /><strong>{l.n} ↗</strong><span>{l.d}</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
