import Ico from "../../components/Ico";
import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import GlossarySearch from "../../components/GlossarySearch";
import { glossary, cases, pdpa } from "../../lib/handbook";

export const metadata: Metadata = { title: "คู่มือ HR: ศัพท์ · สถานการณ์จริง · PDPA — HR Starter Hub" };

const Tag = ({ v }: { v: boolean }) => <span className={`tag ${v ? "ok" : "chk"}`}>{v ? "ยืนยันแล้ว" : "ตรวจต้นฉบับ"}</span>;

export default function Handbook() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero small"><div className="wrap">
          <h1>คู่มือ HR</h1>
          <p>ศัพท์ HR · สถานการณ์จริงพร้อมขั้นตอนจัดการ · PDPA สำหรับ HR</p>
          <div className="cta">
            <a className="btn" href="#glossary">ศัพท์ HR</a>
            <a className="btn ghost" href="#cases">สถานการณ์จริง</a>
            <a className="btn ghost" href="#pdpa">PDPA</a>
          </div>
        </div></section>

        <section className="wrap sec">
          <div className="warn"><strong>อ่านก่อนใช้</strong><ul>
            <li>เป็นแนวทางเพื่อการเรียนรู้ ไม่ใช่คำแนะนำทางกฎหมาย — เรื่องวินัย/เลิกจ้างและ PDPA ควรปรึกษาฝ่ายกฎหมาย/DPO ก่อนดำเนินการจริง และยึดข้อบังคับการทำงานของบริษัทเป็นหลัก</li>
            <li><span className="tag ok">ยืนยันแล้ว</span> = ตรงกันจากผลค้นหา (บทความ/สไลด์ ไม่ใช่ตัวบทเต็ม) · <span className="tag chk">ตรวจต้นฉบับ</span> = สรุปจากความรู้ทั่วไป</li>
          </ul></div>
        </section>

        <section id="glossary" className="wrap sec">
          <h2>1. ศัพท์ HR ที่ต้องรู้</h2>
          <GlossarySearch items={glossary} />
        </section>

        <section id="cases" className="wrap sec">
          <h2>2. สถานการณ์จริง และขั้นตอนจัดการ</h2>
          <div className="grid">
            {cases.map((c) => (
              <article className="card" key={c.title}>
                <Ico e={c.icon} />
                <h3>{c.title}</h3>
                <ol className="steps">{c.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                <p className="mini casewarn">⚠ {c.warn}</p>
                <Tag v={c.v} />
              </article>
            ))}
          </div>
          <p className="note">หลักทั่วไปทุกกรณี: ฟังทุกฝ่าย · บันทึกเป็นลายลักษณ์อักษร · ปฏิบัติเหมือนกันทุกคน · ไม่ตัดสินด้วยอารมณ์ · ให้โอกาสชี้แจง</p>
        </section>

        <section id="pdpa" className="wrap sec">
          <h2>3. PDPA สำหรับ HR</h2>
          <div className="card"><p style={{ margin: 0 }}>{pdpa.intro}</p></div>
          <h3 className="sub">ข้อมูลที่ HR ถือครอง</h3>
          <div className="grid">
            {pdpa.data.map((d) => (<article className="card" key={d.k}><h3>{d.k}</h3><p className="mini">{d.ex}</p></article>))}
          </div>
          <div className="grid" style={{ marginTop: 16 }}>
            <article className="card"><h3>ควรทำ</h3><ul>{pdpa.dos.map((x) => <li key={x}>{x}</li>)}</ul></article>
            <article className="card"><h3>ไม่ควรทำ</h3><ul>{pdpa.donts.map((x) => <li key={x}>{x}</li>)}</ul></article>
            <article className="card"><h3>สิทธิของเจ้าของข้อมูล</h3><ul>{pdpa.rights.map((x) => <li key={x}>{x}</li>)}</ul></article>
          </div>
          <div className="warn" style={{ marginTop: 16 }}>
            <strong>{pdpa.breach.t}</strong> <Tag v={pdpa.breach.v} />
            <p style={{ margin: "6px 0 0" }}>{pdpa.breach.d}</p>
          </div>
          <p className="mini">{pdpa.bases}</p>
          <p className="muted">แหล่งทางการ: <a href="https://www.pdpc.or.th" target="_blank" rel="noopener noreferrer">pdpc.or.th</a> · ใช้ AI กับข้อมูลพนักงาน: ห้ามใส่ข้อมูลที่ระบุตัวตนได้ (ดูหน้าแรก)</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
