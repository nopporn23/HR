export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>© {new Date().getFullYear()} HR Starter Hub — สงวนลิขสิทธิ์</p>
        <p className="muted"><a href="/news" style={{ color: "inherit" }}>ข่าวสารและการอัปเดตระบบ</a></p>
        <p className="muted">
          เนื้อหาและภาพประกอบในเว็บนี้จัดทำเพื่อการเรียนรู้ภายใน ห้ามคัดลอก ดัดแปลง เผยแพร่ หรือนำไปใช้ฝึกโมเดล AI / เก็บข้อมูลอัตโนมัติ (scraping) โดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร
          · ข้อมูลกฎหมายเป็นเพียงแนวทางเบื้องต้น ไม่ใช่คำแนะนำทางกฎหมาย
        </p>
      </div>
    </footer>
  );
}
