import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Ico from "../../components/Ico";
import { degrees, skills, certs, ladder, jds } from "../../lib/career";

export const metadata: Metadata = { title: "เส้นทางสู่การเป็น HR และ Job Description — HR Starter Hub" };

const Tag = ({ v }: { v: boolean }) => <span className={`tag ${v ? "ok" : "chk"}`}>{v ? "ยืนยันแล้ว" : "ตรวจต้นฉบับ"}</span>;

export default function Career() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero small"><div className="wrap">
          <h1>เส้นทางสู่การเป็น HR</h1>
          <p>ต้องเรียนอะไร จบอะไร ทักษะและใบรับรองที่ควรมี เส้นทางเติบโต และตัวอย่าง Job Description ของ HR แต่ละสายงาน</p>
          <div className="cta">
            <a className="btn" href="#degree">เรียนอะไร</a>
            <a className="btn ghost" href="#ladder">เส้นทางเติบโต</a>
            <a className="btn ghost" href="#jd">Job Description</a>
          </div>
        </div></section>

        <section className="wrap sec">
          <div className="warn"><strong>อ่านก่อนใช้</strong><ul>
            <li>ในไทย การทำงาน HR ทั่วไปไม่มีกฎหมายบังคับว่าต้องจบสาขาใด บริษัทส่วนใหญ่ดูที่ความสามารถและประสบการณ์ (ตำแหน่งที่มีข้อกำหนดตามกฎหมาย เช่น จป. เป็นอีกเรื่อง)</li>
            <li>Job Description ด้านล่างเป็น <b>ตัวอย่างเพื่อปรับใช้</b> ไม่ใช่มาตรฐานตายตัว — ประสบการณ์/คุณสมบัติที่ระบุเป็นตัวอย่าง ให้ปรับตามขนาดและลักษณะธุรกิจของบริษัท</li>
            <li><span className="tag ok">ยืนยันแล้ว</span> = สอดคล้องกับผลค้นหา (บทความ/เว็บทั่วไป ส่วนมากเป็นแหล่งต่างประเทศ) · <span className="tag chk">ตรวจต้นฉบับ</span> = สรุปจากความรู้ทั่วไป</li>
          </ul></div>
        </section>

        <section id="degree" className="wrap sec">
          <h2>1. เรียนอะไร จบอะไร</h2>
          <div className="tablewrap">
            <table>
              <thead><tr><th>สาขา</th><th>เหมาะกับงาน HR ด้านไหน</th></tr></thead>
              <tbody>
                {degrees.map((d) => (
                  <tr key={d.d}><td data-l="สาขา"><b>{d.d}</b> <Tag v={d.v} /></td><td data-l="เหมาะกับ">{d.fit}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">ในโรงงาน: HR ที่มาจากสายเทคนิค/อุตสาหการมักเข้าใจงานผลิตและกะการทำงาน ⚠ ตำแหน่ง จป. (เจ้าหน้าที่ความปลอดภัย) แยกจาก HR และมีข้อกำหนดการอบรม/คุณสมบัติตามกฎหมาย</p>
        </section>

        <section className="wrap sec">
          <h2>2. ทักษะที่สำคัญกว่าสาขาที่จบ</h2>
          <div className="grid">
            {skills.map((s) => (<article className="card" key={s.t}><h3>{s.t}</h3><p className="mini">{s.w}</p></article>))}
          </div>
        </section>

        <section className="wrap sec">
          <h2>3. ใบรับรองและการอบรมที่เสริมได้ (ไม่บังคับ)</h2>
          <div className="grid">
            {certs.map((c) => (
              <a key={c.n} className="card link" href={c.u} target="_blank" rel="noopener noreferrer">
                <Ico e="🎓" /><strong>{c.n} ↗</strong><span>{c.d}</span><Tag v={c.v} />
              </a>
            ))}
          </div>
          <p className="muted">ค่าสอบ เงื่อนไขประสบการณ์ และหลักสูตรเปลี่ยนได้ — ตรวจที่เว็บ HRCI/SHRM โดยตรงก่อนวางแผน</p>
        </section>

        <section id="ladder" className="wrap sec">
          <h2>4. เส้นทางเติบโตในสาย HR</h2>
          <ol className="timeline">
            {ladder.map((l, i) => (
              <li key={l.t}><span className="num"><b style={{ color: "#fff", display: "grid", placeItems: "center", width: 42, height: 42, background: "var(--navy)", borderRadius: 10 }}>{i + 1}</b></span>
                <div><h3>{l.t} <small>({l.l})</small></h3><p>{l.d}</p></div></li>
            ))}
          </ol>
          <p className="muted">ชื่อตำแหน่งและลำดับขั้นต่างกันตามบริษัท — เป็นภาพรวมทั่วไป</p>
        </section>

        <section id="jd" className="wrap sec">
          <h2>5. ตัวอย่าง Job Description ของ HR แต่ละสายงาน</h2>
          <p className="muted">ดู KPI รายละเอียดและแผนงานประจำปีของแต่ละสายงานได้ที่หน้า <a href="/kpi">KPI/แผนงาน</a></p>
          <div className="jdlist">
            {jds.map((j, i) => (
              <details key={j.title} className="card jd" open={i === 0}>
                <summary><h3 style={{ display: "inline" }}>{j.title}</h3></summary>
                <p className="mini">{j.summary}</p>
                <div className="jdcols">
                  <div><h4>หน้าที่หลัก</h4><ul>{j.duties.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  <div><h4>คุณสมบัติ (ตัวอย่าง)</h4><ul>{j.quals.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  <div><h4>ตัวชี้วัดผลงาน (KPI ตัวอย่าง)</h4><ul>{j.kpi.map((x) => <li key={x}>{x}</li>)}</ul></div>
                </div>
              </details>
            ))}
          </div>
          <p className="note">ก่อนใช้ประกาศรับสมัครจริง ให้ปรับ JD ตามหน้างาน และตรวจให้ไม่มีเงื่อนไขที่เลือกปฏิบัติโดยไม่จำเป็นต่อลักษณะงาน (เช่น เพศ อายุ) · ขอ AI ช่วยร่าง JD ได้ที่หน้าแรก (ห้ามใส่ข้อมูลส่วนบุคคล)</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
