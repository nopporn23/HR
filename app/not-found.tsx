import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Icon from "../components/ui/Icon";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="state">
        <span className="state-ic"><Icon name="search" size={32} /></span>
        <h1>ไม่พบหน้าที่ต้องการ</h1>
        <p>ลิงก์อาจผิดหรือหน้านี้ถูกย้ายแล้ว ลองกลับไปหน้าแรกหรือใช้ช่องค้นหาด้านบน</p>
        <div className="row"><Link className="btn-p" href="/">กลับหน้าแรก</Link><Link className="btn-s" href="/apps">โปรแกรมช่วย HR</Link></div>
      </main>
      <Footer />
    </>
  );
}
