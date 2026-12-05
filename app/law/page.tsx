import type { Metadata } from "next";
import Header from "../../components/Header";
import { lawTopics, lawLinks } from "../../lib/law";

export const metadata: Metadata = { title: "กฎหมายแรงงานพื้นฐาน — HR Starter Hub" };

export default function Law() {
  return (
    <>
      <Header />
      <main>
        <section className="hero small"><div className="wrap">
          <h1>กฎหมายแรงงานพื้นฐาน ⚖️</h1>
          <p>สรุปสาระสำคัญของ พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541 ที่ HR ใหม่ต้องรู้ — เวลาทำงาน วันหยุด การลา OT ค่าชดเชย ประกันสังคม</p>
        </div></section>
        <section className="wrap sec">
          <div className="warn">
            <strong>อ่านก่อนใช้</strong>
            <ul>
              <li>เป็นสรุปเพื่อการเรียนรู้เบื้องต้น ไม่ใช่คำแนะนำทางกฎหมาย ตัวบทและประกาศอาจถูกแก้ไข — ตรวจกับต้นฉบับเสมอ</li>
              <li><span className="tag ok">ยืนยันแล้ว</span> = ตัวเลขตรงกันจากการค้นหาหลายแหล่ง (บางส่วนเป็นบทความ ไม่ใช่ตัวบทเต็ม) · <span className="tag chk">ตรวจต้นฉบับ</span> = สรุปตามมาตราที่อ้าง ยังไม่ได้ยืนยันกับตัวบทฉบับเต็มในรอบนี้</li>
              <li>ข้อบังคับบริษัท/สัญญาจ้างอาจให้สิทธิ “มากกว่า” กฎหมาย แต่ให้น้อยกว่าไม่ได้</li>
            </ul>
          </div>
          <div className="grid">
            {lawTopics.map((tp) => (
              <article className="card" key={tp.title}>
                <span className="ico">{tp.icon}</span>
                <h3>{tp.title}</h3>
                <ul className="lawlist">
                  {tp.items.map((it) => (
                    <li key={it.t}>{it.t} <span className="ref">({it.ref})</span> <span className={`tag ${it.v ? "ok" : "chk"}`}>{it.v ? "ยืนยันแล้ว" : "ตรวจต้นฉบับ"}</span></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="note">⚠ ความปลอดภัย: งานในโรงงานเคมีมีกฎหมายความปลอดภัย อาชีวอนามัย และสภาพแวดล้อมในการทำงานแยกต่างหาก (เช่น จป. การตรวจสุขภาพ) ซึ่งไม่อยู่ในหน้านี้ — ประสานฝ่าย Safety เสมอ</p>
          <h3 className="sub">แหล่งอ้างอิงทางการ</h3>
          <div className="grid">
            {lawLinks.map((l) => (
              <a key={l.u} className="card link" href={l.u} target="_blank" rel="noopener noreferrer"><span className="ico">🔗</span><strong>{l.n} ↗</strong></a>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 14 }}>ลองใช้ <a href="/tools">เครื่องมือคำนวณ</a> ประกอบการเรียนรู้</p>
        </section>
      </main>
      <footer className="foot"><div className="wrap">HR Starter Hub · เนื้อหาเพื่อการเรียนรู้เบื้องต้น</div></footer>
    </>
  );
}
