import Link from "next/link";

export default function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand">HR Starter Hub</Link>
        <nav>
          <Link href="/learn">เรียนรู้ HR</Link>
          <Link href="/career">เส้นทาง & JD</Link>
          <Link href="/law">กฎหมายแรงงาน</Link>
          <Link href="/foreign">แรงงานต่างด้าว</Link>
          <Link href="/tools">เครื่องมือคำนวณ</Link>
          <Link href="/calendar">ปฏิทินงาน</Link>
          <Link href="/handbook">คู่มือ HR</Link>
          <Link href="/#ai">AI ช่วยงาน</Link>
          <Link href="/#links">ลิงก์</Link>
        </nav>
      </div>
    </header>
  );
}
