import Ico from "../../components/Ico";
import type { Metadata } from "next";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import OrgChart from "../../components/OrgChart";
import Iso3D from "../../components/Iso3D";
import { GrowthArt } from "../../components/Art";
import { hrTypeIcons, sizeIcons } from "../../lib/icons";
import { whatIsHr, hrTypes, sizes, factors } from "../../lib/learn";

export const metadata: Metadata = { title: "เรียนรู้ HR — HR Starter Hub" };

export default function Learn() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero small">
          <div className="wrap hero-grid">
            <div>
            <h1>เรียนรู้พื้นฐาน HR</h1>
            <p>HR คืออะไร · HR มีกี่ประเภท · แต่ละตำแหน่งทำอะไร · บริษัทขนาดไหนควรมี HR กี่คน</p>
            <div className="cta">
              <a className="btn" href="#what">HR คืออะไร</a>
              <a className="btn ghost" href="#types">ประเภท HR</a>
              <a className="btn ghost" href="#size">ขนาดบริษัท</a>
              <a className="btn ghost" href="/career">เส้นทาง & JD</a>
            </div>
            </div>
            <Iso3D />
          </div>
        </section>

        <section id="what" className="wrap sec">
          <h2>1. HR คืออะไร</h2>
          <div className="card"><p style={{ margin: 0 }}>{whatIsHr.def}</p></div>
          <h3 className="sub">วงจรงาน HR (Employee Lifecycle)</h3>
          <ol className="chips">
            {whatIsHr.cycle.map((c, i) => <li key={c}><b>{i + 1}</b> {c}</li>)}
          </ol>
          <h3 className="sub">เป้าหมายของ HR</h3>
          <ul className="plain">{whatIsHr.goals.map((g) => <li key={g}>{g}</li>)}</ul>
        </section>

        <section id="types" className="wrap sec">
          <h2>2. ประเภท HR และหน้าที่</h2>
          <div className="grid">
            {hrTypes.map((t, i) => (
              <article className="card" key={t.name}>
                <Ico e={hrTypeIcons[i]} />
                <h3>{t.name}</h3>
                <p className="mini"><b>หน้าที่:</b> {t.duty}</p>
                <p className="mini"><b>ทักษะ:</b> {t.skill}</p>
                <small>พบใน: {t.where}</small>
              </article>
            ))}
          </div>
          <p className="note">⚠ ความปลอดภัย: ในโรงงาน HR ต้องทำงานร่วมกับเจ้าหน้าที่ความปลอดภัย (จป.) เช่น Safety Induction พนักงานใหม่ และการตรวจสุขภาพตามความเสี่ยงของงาน</p>
        </section>

        <section id="size" className="wrap sec">
          <h2>3. ขนาดบริษัท กับโครงสร้าง HR</h2>
          <div className="split rev"><GrowthArt /><p className="lead">บริษัทเล็กมักมี HR คนเดียวทำทุกอย่าง เมื่อโตขึ้นจึงแยกเป็นทีมเฉพาะทาง — ตารางด้านล่างเป็นแนวทางคร่าวๆ</p></div>
          <div className="tablewrap">
            <table>
              <thead><tr><th>ขนาด (จำนวนพนักงาน)</th><th>ทีม HR ที่เหมาะ (ประมาณ)</th><th>ข้อแนะนำ</th></tr></thead>
              <tbody>
                {sizes.map((s) => (
                  <tr key={s.size}><td data-l="ขนาด"><b><Ico e={sizeIcons[sizes.indexOf(s)]} sm /> {s.size}</b></td><td data-l="ทีม HR">{s.team}</td><td data-l="ข้อแนะนำ">{s.tips}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card" style={{ marginTop: 14 }}>
            <h3>กฎคร่าวๆ (Rule of thumb)</h3>
            <p className="mini">จำนวน HR ≈ จำนวนพนักงาน ÷ 100 (อัตราส่วนประมาณ HR 1 : พนักงาน 100 คน)</p>
            <p className="mini">ตัวอย่าง: 200 คน ≈ 2 HR · 500 คน ≈ 5 HR · 1,000 คน ≈ 10 HR</p>
            <small>* เป็นค่าประมาณ/ข้อเสนอแนะ ไม่ใช่มาตรฐานตามกฎหมาย — ในทางปฏิบัติช่วงที่ใช้กันมักอยู่ราว 1:60 ถึง 1:150 ขึ้นกับลักษณะธุรกิจ</small>
          </div>
          <h3 className="sub">ตัวอย่างผังองค์กรฝ่าย HR ตามขนาดบริษัท</h3>
          <OrgChart />
          <h3 className="sub">ปัจจัยที่ทำให้ต้องการ HR มากหรือน้อยกว่ากฎข้างต้น</h3>
          <ul className="plain">{factors.map((f) => <li key={f}>{f}</li>)}</ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
