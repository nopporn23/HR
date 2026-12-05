import CopyButton from "../components/CopyButton";
import { steps, forms, prompts, aiRules, linkGroups } from "../lib/content";

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <strong>HR Starter Hub</strong>
          <nav>
            <a href="#steps">ขั้นตอน</a>
            <a href="#forms">ฟอร์ม</a>
            <a href="#ai">AI ช่วยงาน</a>
            <a href="#links">ลิงก์</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <h1>เริ่มงาน HR ได้ในหน้าเดียว</h1>
            <p>ตัวอย่างฟอร์ม ขั้นตอนการทำงานแบบง่าย วิธีใช้ AI ช่วยงาน และลิงก์เว็บที่ต้องใช้บ่อย — เปิดใช้ได้ทุกคน ไม่ต้องล็อกอิน</p>
            <div className="cta">
              <a className="btn" href="#steps">ดูขั้นตอนทำงาน</a>
              <a className="btn ghost" href="#ai">ลองใช้ AI</a>
            </div>
          </div>
        </section>

        <section id="steps" className="wrap sec">
          <h2>1. ขั้นตอนรับพนักงานใหม่ (Onboarding)</h2>
          <ol className="timeline">
            {steps.map((s, i) => (
              <li key={s.t}>
                <span className="num">{i + 1}</span>
                <div><h3>{s.t}</h3><p>{s.d}</p></div>
              </li>
            ))}
          </ol>
          <p className="note">⚠ ความปลอดภัย: พนักงานใหม่ทุกคนต้องผ่าน Safety Induction และได้รับ PPE ก่อนเข้าพื้นที่ผลิต/คลังสารเคมี</p>
        </section>

        <section id="forms" className="wrap sec">
          <h2>2. ตัวอย่างฟอร์มที่ HR ใช้บ่อย</h2>
          <div className="grid">
            {forms.map((f) => (
              <article className="card" key={f.name}>
                <h3>{f.name}</h3>
                <small>{f.use}</small>
                <ul>{f.fields.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="muted">* เป็นตัวอย่างหัวข้อในฟอร์ม — ฟอร์มกรอกจริงและระบบบันทึกข้อมูลจะเพิ่มในขั้นถัดไป</p>
        </section>

        <section id="ai" className="wrap sec">
          <h2>3. ใช้ AI ช่วยงาน HR</h2>
          <div className="warn">
            <strong>กฎการใช้ AI อย่างปลอดภัย (PDPA)</strong>
            <ul>{aiRules.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <div className="grid">
            {prompts.map((p) => (
              <article className="card" key={p.title}>
                <h3>{p.title}</h3>
                <pre>{p.prompt}</pre>
                <CopyButton text={p.prompt} />
              </article>
            ))}
          </div>
        </section>

        <section id="links" className="wrap sec">
          <h2>4. ลิงก์เว็บที่เกี่ยวข้อง</h2>
          {linkGroups.map((g) => (
            <div key={g.group} className="lg">
              <h3>{g.group}</h3>
              <div className="grid">
                {g.links.map((l) => (
                  <a className="card link" key={l.u} href={l.u} target="_blank" rel="noopener noreferrer">
                    <strong>{l.n} ↗</strong>
                    <span>{l.d}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
          <p className="muted">* ตรวจสอบกฎหมาย/อัตราล่าสุดจากเว็บทางการก่อนใช้งานทุกครั้ง</p>
        </section>
      </main>

      <footer className="foot"><div className="wrap">HR Starter Hub · เวอร์ชันเริ่มต้น</div></footer>
    </>
  );
}
