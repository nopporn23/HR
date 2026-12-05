import Ico from "../components/Ico";
import { HeroArt } from "../components/Art";
import Footer from "../components/Footer";
import Header from "../components/Header";
import CopyButton from "../components/CopyButton";
import { TeamArt, AiArt } from "../components/Art";
import { stepIcons, formIcons, promptIcons, groupIcons, linkIcons } from "../lib/icons";
import { steps, forms, prompts, aiRules, linkGroups } from "../lib/content";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
            <h1>เริ่มงาน HR ได้ในหน้าเดียว</h1>
            <p>ตัวอย่างฟอร์ม ขั้นตอนการทำงานแบบง่าย วิธีใช้ AI ช่วยงาน และลิงก์เว็บที่ต้องใช้บ่อย — เปิดใช้ได้ทุกคน ไม่ต้องล็อกอิน</p>
            <div className="cta">
              <a className="btn" href="/learn">เรียนรู้ HR เบื้องต้น</a>
              <a className="btn ghost" href="#steps">ดูขั้นตอนทำงาน</a>
              <a className="btn ghost" href="#ai">ลองใช้ AI</a>
            </div>
            </div>
            <HeroArt />
          </div>
        </section>

        <section className="wrap sec">
          <h2>เริ่มที่นี่ — ตัวช่วยสำหรับ HR ใหม่</h2>
          <div className="grid">
            {[
              { h: "/learn", i: "🎓", t: "เรียนรู้ HR", d: "HR คืออะไร ประเภท หน้าที่ และขนาดทีม" },
              { h: "/career", i: "🎓", t: "เส้นทาง HR & JD", d: "เรียนอะไร จบอะไร + Job Description" },
              { h: "/law", i: "⚖️", t: "กฎหมายแรงงานพื้นฐาน", d: "เวลาทำงาน วันหยุด การลา OT ค่าชดเชย" },
              { h: "/foreign", i: "🌐", t: "แรงงานต่างด้าว", d: "เมียนมา ลาว กัมพูชา จีน" },
              { h: "/tools", i: "🧮", t: "เครื่องมือคำนวณ", d: "OT ประกันสังคม อายุงาน ค่าชดเชย" },
              { h: "/calendar", i: "🗓️", t: "ปฏิทินงาน HR", d: "งานรายเดือน/รายปีที่ห้ามลืม" },
              { h: "/supplies", i: "🗂️", t: "ของใช้สำนักงาน HR", d: "แฟ้ม ที่ใส่บัตร ปากกา หนังสือ" },
              { h: "/handbook", i: "📘", t: "คู่มือ HR", d: "ศัพท์ HR · สถานการณ์จริง · PDPA" },
            ].map((x) => (
              <a key={x.h} href={x.h} className="card link"><Ico e={x.i} /><strong>{x.t} →</strong><span>{x.d}</span></a>
            ))}
          </div>
        </section>

        <section id="steps" className="wrap sec">
          <h2>1. ขั้นตอนรับพนักงานใหม่ (Onboarding)</h2>
          <div className="split">
          <ol className="timeline">
            {steps.map((s, i) => (
              <li key={s.t}>
                <span className="num"><Ico e={stepIcons[i]} /></span>
                <div><h3>{s.t}</h3><p>{s.d}</p></div>
              </li>
            ))}
          </ol>
          <TeamArt />
          </div>
          <p className="note">⚠ ความปลอดภัย: พนักงานใหม่ทุกคนต้องผ่าน Safety Induction และได้รับ PPE ก่อนเข้าพื้นที่ผลิต/คลังสารเคมี</p>
        </section>

        <section id="forms" className="wrap sec">
          <h2>2. ตัวอย่างฟอร์มที่ HR ใช้บ่อย</h2>
          <div className="grid">
            {forms.map((f, i) => (
              <article className="card" key={f.name}>
                <Ico e={formIcons[i]} />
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
          <div className="split rev">
          <div className="warn">
            <strong>กฎการใช้ AI อย่างปลอดภัย (PDPA)</strong>
            <ul>{aiRules.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <AiArt />
          </div>
          <div className="grid">
            {prompts.map((p, i) => (
              <article className="card" key={p.title}>
                <Ico e={promptIcons[i]} />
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
              <h3 className="gh"><Ico e={groupIcons[g.group]} sm /> {g.group}</h3>
              <div className="grid">
                {g.links.map((l) => (
                  <a className="card link" key={l.u} href={l.u} target="_blank" rel="noopener noreferrer">
                    <Ico e={linkIcons[l.n] ?? "🌐"} />
                    <strong>{l.n} ↗</strong>
                    <span>{l.d}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
          <p className="muted">* ตรวจสอบกฎหมาย/อัตราล่าสุดจากเว็บทางการก่อนใช้งานทุกครั้ง · หลักสูตร ราคา และวันอบรมของสถาบันภายนอกเปลี่ยนได้ — ตรวจที่เว็บของสถาบันเอง</p>
          <p className="note">⚠ ความปลอดภัย: หลักสูตรตามกฎหมาย เช่น จป. ต้องเป็นหลักสูตร/สถาบันที่หน่วยงานรัฐรับรอง — ตรวจกับกรมสวัสดิการและคุ้มครองแรงงานก่อนสมัคร</p>
        </section>
      </main>

      <Footer />
    </>
  );
}
