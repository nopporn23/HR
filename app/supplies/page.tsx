import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Ico from "../../components/Ico";
import { supplies, shopeeSearch } from "../../lib/supplies";

export const metadata: Metadata = { title: "ของใช้สำนักงาน HR — HR Starter Hub" };

export default function Supplies() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero small"><div className="wrap">
          <h1>ของใช้สำนักงาน HR</h1>
          <p>แฟ้มเอกสาร ที่ใส่บัตรพนักงาน ปากกา หนังสือ HR — ของใช้ที่ HR ใช้บ่อย พร้อมเหตุผลและเคล็ดลับการเลือก</p>
        </div></section>

        <section className="wrap sec">
          <div className="warn"><strong>ประกาศการแนะนำสินค้า</strong><ul>
            <li>ลิงก์ในหน้านี้พาไปยังร้านค้าบน Shopee (ภายนอกเว็บนี้) บางลิงก์อาจเป็นลิงก์พันธมิตร ซึ่งเว็บนี้อาจได้รับค่าคอมมิชชัน — รายการที่เป็นลิงก์พันธมิตรจะมีป้ายกำกับ</li>
            <li>เว็บนี้ไม่ได้ขายสินค้าและไม่รับผิดชอบคุณภาพ ราคา หรือการจัดส่ง — ตรวจรีวิว ร้านค้า และเงื่อนไขการคืนสินค้าก่อนซื้อ</li>
          </ul></div>
          <p className="note">⚠ ความปลอดภัย: หน้านี้ไม่แนะนำอุปกรณ์ป้องกันภัยส่วนบุคคล (PPE) หมวก หน้ากากกรองสารเคมี ถุงมือ — ของเหล่านี้ต้องได้มาตรฐานและซื้อผ่านฝ่ายจัดซื้อ/ฝ่าย Safety เท่านั้น สินค้าจากมาร์เก็ตเพลสอาจเป็นของไม่ได้มาตรฐานหรือของปลอม</p>
        </section>

        {supplies.map((c) => (
          <section key={c.cat} className="wrap sec">
            <h2>{c.cat}</h2>
            <div className="grid">
              {c.items.map((it) => {
                const aff = !!it.affiliateUrl;
                return (
                  <article className="card" key={it.name}>
                    <Ico e={it.icon} />
                    <h3>{it.name} {aff && <span className="tag chk">ลิงก์พันธมิตร</span>}</h3>
                    <p className="mini">{it.why}</p>
                    <p className="mini"><b>เคล็ดลับ:</b> {it.tip}</p>
                    <a className="btn-shop" href={it.affiliateUrl ?? shopeeSearch(it.q)} target="_blank" rel="sponsored nofollow noopener noreferrer">
                      {aff ? "ดูสินค้าบน Shopee ↗" : "ค้นหาบน Shopee ↗"}
                    </a>
                  </article>
                );
              })}
            </div>
          </section>
        ))}

        <section className="wrap sec">
          <p className="muted">ข้อมูลส่วนบุคคลพนักงานต้องเก็บในที่ปลอดภัยตาม PDPA (ดูหน้า คู่มือ HR) · ของใช้ที่เป็นทรัพย์สินบริษัทควรซื้อตามระเบียบการจัดซื้อของบริษัท</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
