"use client";
import Icon from "../components/ui/Icon";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="state err" role="alert">
      <span className="state-ic"><Icon name="alert" size={32} /></span>
      <h1>เกิดข้อผิดพลาดบางอย่าง</h1>
      <p>ระบบแสดงหน้านี้ไม่ได้ในขณะนี้ ลองโหลดใหม่อีกครั้ง หากยังเป็นอยู่ให้แจ้งผู้ดูแลระบบ</p>
      <div className="row"><button className="btn-p" onClick={reset}>ลองอีกครั้ง</button><a className="btn-s" href="/">กลับหน้าแรก</a></div>
    </main>
  );
}
