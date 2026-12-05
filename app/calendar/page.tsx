import type { Metadata } from "next";
import Header from "../../components/Header";
import { monthly, yearly } from "../../lib/calendar";

export const metadata: Metadata = { title: "ปฏิทินงาน HR — HR Starter Hub" };

function Rows({ rows }: { rows: typeof monthly }) {
  return (
    <div className="grid">
      {rows.map((r) => (
        <article className="card" key={r.task}>
          <small>🗓️ {r.when}</small>
          <h3 style={{ marginTop: 4 }}>{r.task}</h3>
          <p className="mini"><b>หน่วยงาน:</b> {r.who}</p>
          <p className="mini">{r.note}</p>
          <span className={`tag ${r.conf === "ok" ? "ok" : "chk"}`}>{r.conf === "ok" ? "กำหนดยืนยันจากแหล่งข้อมูล" : "ตรวจกำหนดล่าสุด"}</span>
        </article>
      ))}
    </div>
  );
}

export default function Cal() {
  return (
    <>
      <Header />
      <main>
        <section className="hero small"><div className="wrap">
          <h1>ปฏิทินงาน HR ตลอดปี 🗓️</h1>
          <p>งานประจำเดือนและประจำปีที่ HR ไม่ควรลืม — ภาษี ประกันสังคม เงินทดแทน ประเมินผล</p>
        </div></section>
        <section className="wrap sec">
          <div className="warn"><strong>อ่านก่อนใช้</strong><ul>
            <li>กำหนดเวลาของหน่วยงานรัฐเปลี่ยนได้ตามประกาศแต่ละปี (เช่น ขยายเวลายื่นออนไลน์ เลื่อนตามวันหยุด) — ตรวจที่ <a href="https://www.rd.go.th" target="_blank" rel="noopener noreferrer">rd.go.th</a> และ <a href="https://www.sso.go.th" target="_blank" rel="noopener noreferrer">sso.go.th</a> ก่อนส่งจริง</li>
            <li>ป้าย “ตรวจกำหนดล่าสุด” = ผมยังไม่ยืนยันวันที่กับหน่วยงานโดยตรงในรอบนี้</li>
          </ul></div>
          <h2>งานประจำเดือน</h2>
          <Rows rows={monthly} />
          <h2 style={{ marginTop: 32 }}>งานประจำปี</h2>
          <Rows rows={yearly} />
        </section>
      </main>
      <footer className="foot"><div className="wrap">HR Starter Hub · ปฏิทินงานเบื้องต้น</div></footer>
    </>
  );
}
