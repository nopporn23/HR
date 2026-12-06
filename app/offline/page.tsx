export const metadata = { title: "ออฟไลน์ | HR Starter Hub", robots: { index: false, follow: false } };

export default function Offline() {
  return (
    <main id="main" className="wrap authpage">
      <div className="card authcard" style={{ textAlign: "center" }}>
        <h1>ขณะนี้ออฟไลน์</h1>
        <p className="muted">เชื่อมต่ออินเทอร์เน็ตไม่ได้ — หน้าที่เคยเปิดไว้แล้วยังดูได้ ส่วนการเข้าสู่ระบบและสมัครสมาชิกต้องใช้อินเทอร์เน็ต</p>
        <a className="btn-solid" href="/">กลับหน้าแรก</a>
      </div>
    </main>
  );
}
