import Link from "next/link";
import AuthLink from "./AuthLink";

export default function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="brand">HR Starter Hub</Link>
        <nav>
          <Link href="/learn">เรียนรู้ HR</Link>
          <Link href="/apps">โปรแกรมช่วย HR</Link>
          <Link href="/career">เส้นทาง HR</Link>
          <Link href="/kpi">KPI/แผนงาน</Link>
          <Link href="/law">กฎหมายแรงงาน</Link>
          <Link href="/foreign">แรงงานต่างด้าว</Link>
          <Link href="/tools">เครื่องมือ</Link>
          <Link href="/calendar">ปฏิทินงาน</Link>
          <Link href="/supplies">ของใช้ HR</Link>
          <Link href="/handbook">คู่มือ HR</Link>
          <Link href="/#links">ลิงก์</Link>
        </nav>
        <AuthLink />
      </div>
    </header>
  );
}
