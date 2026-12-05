// ก้อน 3D ลอยหมุนด้วย CSS ล้วน (ไม่ใช้ไลบรารี)
export default function Hero3D() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="cube">
        <span className="f front">คน</span>
        <span className="f back">HR</span>
        <span className="f right">AI</span>
        <span className="f left">ฟอร์ม</span>
        <span className="f top">★</span>
        <span className="f bottom">✓</span>
      </div>
      <i className="orb o1" /><i className="orb o2" /><i className="orb o3" />
    </div>
  );
}
