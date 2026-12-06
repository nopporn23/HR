import Icon from "./ui/Icon";
import { steps } from "../lib/content";

// ภาพตัวอย่างหน้าจอ (Dashboard Preview) — ใช้ชื่อโมดูลและขั้นตอนจริงของเว็บ ไม่มีตัวเลขสถิติ
export default function HeroPreview() {
  return (
    <div className="hp-wrap" aria-hidden="true">
      <div className="hp-win">
        <div className="hp-bar"><i /><i /><i /><span>hr-starter-hub</span></div>
        <div className="hp-body">
          <aside>
            {[["book", "เรียนรู้ HR"], ["layout", "โปรแกรมช่วย HR"], ["calc", "เครื่องมือคำนวณ"], ["scale", "กฎหมายแรงงาน"], ["calendar", "ปฏิทินงาน"]].map(([ic, t], i) => (
              <div key={t} className={i === 1 ? "on" : ""}><Icon name={ic as never} size={16} />{t}</div>
            ))}
          </aside>
          <section>
            <h5>ขั้นตอนรับพนักงานใหม่</h5>
            {steps.slice(0, 4).map((s, i) => (
              <div className="hp-row" key={s.t}><span className={i < 2 ? "ok" : ""}><Icon name="check" size={16} /></span><div><b>{s.t}</b><i /></div></div>
            ))}
          </section>
        </div>
      </div>
      <div className="hp-float f1"><span className="dd-ic"><Icon name="calc" size={18} /></span><div><b>คำนวณ OT</b><small>สูตรตามกฎหมายแรงงาน</small></div></div>
      <div className="hp-float f2"><span className="dd-ic ai"><Icon name="sparkles" size={18} /></span><div><b>เทมเพลต Prompt</b><small>ใช้ AI ช่วยงาน HR</small></div></div>
    </div>
  );
}
