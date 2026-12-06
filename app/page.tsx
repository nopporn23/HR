import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CopyButton from "../components/CopyButton";
import HeroPreview from "../components/HeroPreview";
import SearchBox from "../components/SearchBox";
import Icon, { type IconName } from "../components/ui/Icon";
import { steps, forms, prompts, aiRules, linkGroups } from "../lib/content";
import { lawTopics } from "../lib/law";
import { listAnnouncements, KINDS } from "../lib/news";

export const revalidate = 300; // ข่าวล่าสุดมาจากฐานข้อมูล — รีเฟรชทุก 5 นาที (ถ้าไม่มี DB จะซ่อนส่วนนี้)

type Bento = { href: string; icon: IconName; t: string; d: string; c: string; span: string };
const BENTO: Bento[] = [
  { href: "/learn", icon: "book", t: "เรียนรู้ HR", d: "HR คืออะไร ประเภทงาน หน้าที่ และขนาดทีม พร้อมผังองค์กรตัวอย่าง", c: "blue", span: "s6 big" },
  { href: "/apps", icon: "layout", t: "โปรแกรมช่วย HR", d: "วางแผนอัตรากำลัง กรอกข้อมูลแล้วพิมพ์เป็น PDF หรือส่งออก Excel — และอีก 7 งานที่จะทยอยเพิ่ม", c: "teal", span: "s6 big" },
  { href: "/tools", icon: "calc", t: "เครื่องมือคำนวณ", d: "OT ประกันสังคม อายุงาน ค่าชดเชย", c: "sky", span: "s4" },
  { href: "/law", icon: "scale", t: "กฎหมายแรงงาน", d: "เวลาทำงาน วันหยุด การลา OT ค่าชดเชย", c: "indigo", span: "s4" },
  { href: "/career", icon: "compass", t: "เส้นทางอาชีพ HR และ JD", d: "เรียนอะไร จบอะไร พร้อมตัวอย่าง Job Description", c: "violet", span: "s4" },
  { href: "/foreign", icon: "globe", t: "แรงงานต่างด้าว", d: "เมียนมา ลาว กัมพูชา จีน", c: "teal", span: "s3" },
  { href: "/calendar", icon: "calendar", t: "ปฏิทินงาน HR", d: "งานรายเดือน/รายปีที่ห้ามลืม", c: "amber", span: "s3" },
  { href: "/#forms", icon: "file", t: "แบบฟอร์มและเอกสาร", d: "ตัวอย่างหัวข้อฟอร์มที่ใช้บ่อย", c: "sky", span: "s3" },
  { href: "/handbook", icon: "handbook", t: "คู่มือ HR", d: "ศัพท์ HR สถานการณ์จริง PDPA", c: "indigo", span: "s3" },
  { href: "/kpi", icon: "chart", t: "KPI และแผนงาน", d: "ตัวอย่าง KPI และแผนงานประจำปีของแต่ละบทบาท", c: "blue", span: "s4" },
  { href: "/#ai", icon: "sparkles", t: "AI ผู้ช่วย HR", d: "เทมเพลต Prompt และกฎใช้ AI อย่างปลอดภัย", c: "violet", span: "s4" },
  { href: "/supplies", icon: "box", t: "ของใช้สำนักงาน HR", d: "แฟ้ม ที่ใส่บัตร ปากกา หนังสือ", c: "amber", span: "s4" },
];

const POPULAR: { href: string; icon: IconName; t: string; d: string }[] = [
  { href: "/apps/manpower", icon: "users", t: "วางแผนอัตรากำลัง", d: "คำนวณจำนวนคนจากปริมาณงาน พิมพ์/PDF หรือ Excel" },
  { href: "/tools", icon: "clock", t: "คำนวณ OT / วันหยุด", d: "ค่าล่วงเวลาตามประเภทค่าจ้างและวัน" },
  { href: "/tools", icon: "shield", t: "ประกันสังคม (ม.33)", d: "เงินสมทบลูกจ้าง/นายจ้างตามเพดานค่าจ้าง" },
  { href: "/tools", icon: "calendar", t: "อายุงานและค่าชดเชย", d: "อายุงาน สิทธิพักร้อนขั้นต่ำ ค่าชดเชย ม.118" },
];

const PATH: { href: string; t: string; d: string }[] = [
  { href: "/learn", t: "เข้าใจงาน HR", d: "HR คืออะไร มีกี่ประเภท ทีมขนาดต่างกันทำอะไร" },
  { href: "/career", t: "รู้เส้นทางและบทบาท", d: "ทักษะที่ต้องมี และตัวอย่าง Job Description" },
  { href: "/law", t: "ปูพื้นกฎหมายแรงงาน", d: "เวลาทำงาน วันหยุด การลา ค่าชดเชย" },
  { href: "/handbook", t: "ศัพท์และสถานการณ์จริง", d: "ศัพท์ HR กรณีศึกษา และ PDPA" },
  { href: "/tools", t: "ลงมือใช้เครื่องมือ", d: "คำนวณ OT ประกันสังคม และวางแผนกำลังคน" },
];

const thDate = (d: Date) => new Date(d).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });

export default async function Home() {
  const news = (await listAnnouncements(3)).slice(0, 3);

  return (
    <>
      <Header />
      <main id="main">
        {/* 2. HERO */}
        <section className="hero2">
          <div className="wrap hero2-grid">
            <div className="hero2-t">
              <span className="eyebrow"><Icon name="sparkles" size={16} />สำหรับคนทำงาน HR ทุกระดับ</span>
              <h1>เริ่มต้นงาน HR <span>อย่างมืออาชีพ</span></h1>
              <p>ศูนย์รวมความรู้ เครื่องมือ แบบฟอร์ม และ AI ผู้ช่วยสำหรับคนทำงาน HR ครบจบในที่เดียว</p>
              <div className="cta2">
                <Link className="btn-p" href="/learn">เริ่มเรียนรู้ HR <Icon name="right" size={18} /></Link>
                <Link className="btn-s" href="/tools"><Icon name="calc" size={18} />สำรวจเครื่องมือ HR</Link>
                <Link className="btn-s" href="/#ai"><Icon name="sparkles" size={18} />ทดลองใช้ AI ผู้ช่วย</Link>
              </div>
              <p className="hero2-note">เปิดใช้ได้ทุกคน ไม่ต้องล็อกอิน</p>
            </div>
            <HeroPreview />
          </div>
        </section>

        {/* 3. GLOBAL SEARCH */}
        <section className="wrap gsearch" aria-label="ค้นหา">
          <SearchBox large />
          <div className="gs-chips"><span>ลองค้นหา:</span>
            {["OT", "ประกันสังคม", "Onboarding", "PDPA", "ค่าชดเชย"].map((k) => <span key={k} className="chip">{k}</span>)}
          </div>
        </section>

        {/* 4. BENTO */}
        <section className="wrap sec2" id="quick">
          <header className="sh"><span className="kicker">Quick Access</span><h2>ทุกอย่างที่ HR ใหม่ต้องใช้ ในที่เดียว</h2><p>เลือกหมวดที่ต้องการ แต่ละหมวดมีเนื้อหาและเครื่องมือพร้อมใช้งาน</p></header>
          <div className="bento">
            {BENTO.map((b) => (
              <Link key={b.t} href={b.href} className={`bcard ${b.span} c-${b.c}`}>
                <span className="bic"><Icon name={b.icon} size={b.span.includes("big") ? 28 : 24} /></span>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
                <span className="barrow">เปิดดู <Icon name="right" size={16} /></span>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. POPULAR TOOLS */}
        <section className="wrap sec2">
          <header className="sh row"><div><span className="kicker">Popular Tools</span><h2>เครื่องมือ HR ยอดนิยม</h2></div><Link className="more" href="/apps">ดูโปรแกรมทั้งหมด <Icon name="right" size={16} /></Link></header>
          <div className="g4">
            {POPULAR.map((p) => (
              <Link key={p.t} href={p.href} className="tcard"><span className="dd-ic"><Icon name={p.icon} size={22} /></span><h3>{p.t}</h3><p>{p.d}</p></Link>
            ))}
          </div>
        </section>

        {/* 6. LEARNING PATH */}
        <section className="wrap sec2">
          <header className="sh"><span className="kicker">Learning Path</span><h2>เส้นทางการเรียนรู้สำหรับ HR มือใหม่</h2><p>ลำดับที่แนะนำ (ข้อเสนอแนะ) — เรียนตามลำดับหรือข้ามไปหัวข้อที่ต้องการก็ได้</p></header>
          <ol className="path">
            {PATH.map((p, i) => (
              <li key={p.t}><Link href={p.href}><span className="pn">{i + 1}</span><h3>{p.t}</h3><p>{p.d}</p></Link></li>
            ))}
          </ol>
        </section>

        {/* 7. ONBOARDING */}
        <section id="steps" className="wrap sec2">
          <header className="sh"><span className="kicker">Onboarding</span><h2>ขั้นตอนรับพนักงานใหม่</h2><p>ภาพรวม 5 ช่วงตั้งแต่ก่อนวันเริ่มงานจนครบทดลองงาน</p></header>
          <ol className="stepper">
            {steps.map((s, i) => (
              <li key={s.t}><span className="sn">{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></li>
            ))}
          </ol>
          <div className="alert warn2" role="note"><Icon name="alert" size={20} /><p><b>ความปลอดภัย:</b> พนักงานใหม่ทุกคนต้องผ่าน Safety Induction และได้รับ PPE ก่อนเข้าพื้นที่ผลิต/คลังสารเคมี</p></div>
        </section>

        {/* 8. LAW */}
        <section className="wrap sec2">
          <header className="sh row"><div><span className="kicker">Labour Law</span><h2>กฎหมายแรงงานและข้อมูลสำคัญ</h2></div><Link className="more" href="/law">ดูทั้งหมด <Icon name="right" size={16} /></Link></header>
          <div className="g3">
            {lawTopics.slice(0, 6).map((l) => (
              <Link href="/law" key={l.title} className="lcard"><h3>{l.title}</h3><p>{l.items[0].t.length > 110 ? l.items[0].t.slice(0, 110) + "…" : l.items[0].t}</p><small>{l.items.length} ประเด็น</small></Link>
            ))}
          </div>
          <div className="alert info2" role="note"><Icon name="scale" size={20} /><p>ข้อมูลกฎหมายเป็นแนวทางเบื้องต้น ไม่ใช่คำแนะนำทางกฎหมาย — ตรวจสอบจากเว็บทางการก่อนใช้งานทุกครั้ง</p></div>
        </section>

        {/* 9. FORMS */}
        <section id="forms" className="wrap sec2">
          <header className="sh"><span className="kicker">Forms & Documents</span><h2>แบบฟอร์มและเอกสารแนะนำ</h2><p>ตัวอย่างหัวข้อในฟอร์มที่ HR ใช้บ่อย</p></header>
          <div className="g3">
            {forms.map((f) => (
              <article className="fcard" key={f.name}>
                <span className="dd-ic"><Icon name="file" size={20} /></span>
                <h3>{f.name}</h3><small>{f.use}</small>
                <ul>{f.fields.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="muted">* เป็นตัวอย่างหัวข้อในฟอร์ม — ฟอร์มกรอกจริงและระบบบันทึกข้อมูลจะเพิ่มในขั้นถัดไป</p>
        </section>

        {/* 10. AI */}
        <section id="ai" className="wrap sec2">
          <div className="aiband">
            <header className="sh"><span className="kicker light">AI HR Assistant</span><h2>ใช้ AI ช่วยงาน HR อย่างปลอดภัย</h2><p>เทมเพลต Prompt สำหรับคัดลอกไปใช้กับเครื่องมือ AI ที่คุณใช้อยู่ (ยังไม่ใช่แชตบอตในเว็บนี้)</p></header>
            <div className="alert warn2" role="note"><Icon name="shield" size={20} /><div><b>กฎการใช้ AI อย่างปลอดภัย (PDPA)</b><ul>{aiRules.map((r) => <li key={r}>{r}</li>)}</ul></div></div>
          </div>
          <div className="g2">
            {prompts.map((p) => (
              <article className="pcard" key={p.title}>
                <div className="ph"><span className="dd-ic ai"><Icon name="sparkles" size={18} /></span><h3>{p.title}</h3></div>
                <pre>{p.prompt}</pre>
                <CopyButton text={p.prompt} />
              </article>
            ))}
          </div>
        </section>

        {/* LINKS */}
        <section id="links" className="wrap sec2">
          <header className="sh"><span className="kicker">Resources</span><h2>ลิงก์เว็บที่เกี่ยวข้อง</h2></header>
          {linkGroups.map((g) => (
            <div key={g.group} className="lg2">
              <h3>{g.group}</h3>
              <div className="g3">
                {g.links.map((l) => (
                  <a className="xlink" key={l.u} href={l.u} target="_blank" rel="noopener noreferrer"><span><b>{l.n}</b><small>{l.d}</small></span><Icon name="external" size={16} /></a>
                ))}
              </div>
            </div>
          ))}
          <p className="muted">* ตรวจสอบกฎหมาย/อัตราล่าสุดจากเว็บทางการก่อนใช้งานทุกครั้ง · หลักสูตร ราคา และวันอบรมของสถาบันภายนอกเปลี่ยนได้ — ตรวจที่เว็บของสถาบันเอง</p>
          <div className="alert warn2" role="note"><Icon name="alert" size={20} /><p><b>ความปลอดภัย:</b> หลักสูตรตามกฎหมาย เช่น จป. ต้องเป็นหลักสูตร/สถาบันที่หน่วยงานรัฐรับรอง — ตรวจกับกรมสวัสดิการและคุ้มครองแรงงานก่อนสมัคร</p></div>
        </section>

        {/* 11. LATEST (จากฐานข้อมูลจริง — ซ่อนถ้าไม่มี) */}
        {news.length > 0 && (
          <section className="wrap sec2">
            <header className="sh row"><div><span className="kicker">Updates</span><h2>ข่าวสารและการอัปเดตล่าสุด</h2></div><Link className="more" href="/news">ดูทั้งหมด <Icon name="right" size={16} /></Link></header>
            <div className="g3">
              {news.map((n) => (
                <Link href="/news" key={n.id} className="ncard">
                  <span className={`badge2 ${KINDS[n.kind]?.c ?? "info"}`}>{KINDS[n.kind]?.t ?? "ทั่วไป"}</span>
                  <h3>{n.title}</h3><p>{n.body.length > 120 ? n.body.slice(0, 120) + "…" : n.body}</p><small>{thDate(n.created_at)}</small>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
