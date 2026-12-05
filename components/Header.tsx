import Link from "next/link";

export default function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand">HR Starter Hub</Link>
        <nav>
          <Link href="/learn">เรียนรู้ HR</Link>
          <Link href="/#steps">ขั้นตอน</Link>
          <Link href="/#forms">ฟอร์ม</Link>
          <Link href="/#ai">AI ช่วยงาน</Link>
          <Link href="/#links">ลิงก์</Link>
        </nav>
      </div>
    </header>
  );
}
