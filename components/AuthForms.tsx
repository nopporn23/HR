"use client";
import { useActionState } from "react";
import { registerAction, loginAction, deleteAccountAction, postAnnouncementAction, type FormState } from "../app/auth/actions";

function Msg({ s }: { s: FormState }) {
  if (!s) return null;
  if (s.error) return <p className="msg err" role="alert">{s.error}</p>;
  if (s.message) return <p className="msg ok" role="status">{s.message}</p>;
  return null;
}

export function LoginForm() {
  const [s, act, pending] = useActionState(loginAction, null);
  return (
    <form action={act} className="authform">
      <label className="fld"><span>อีเมล</span><input name="email" type="email" autoComplete="username" required /></label>
      <label className="fld"><span>รหัสผ่าน</span><input name="password" type="password" autoComplete="current-password" required /></label>
      <Msg s={s} />
      <button className="btn-solid" disabled={pending}>{pending ? "กำลังเข้าสู่ระบบ…" : "เข้าสู่ระบบ"}</button>
    </form>
  );
}

export function RegisterForm() {
  const [s, act, pending] = useActionState(registerAction, null);
  if (s?.ok) return <Msg s={s} />;
  return (
    <form action={act} className="authform">
      <label className="fld"><span>ชื่อ-นามสกุล</span><input name="name" autoComplete="name" required maxLength={100} /></label>
      <label className="fld"><span>อีเมล (ใช้เข้าสู่ระบบ)</span><input name="email" type="email" autoComplete="username" required maxLength={254} /></label>
      <label className="fld"><span>รหัสผ่าน (อย่างน้อย 10 ตัวอักษร)</span><input name="password" type="password" autoComplete="new-password" required minLength={10} maxLength={128} /></label>
      <label className="fld"><span>ยืนยันรหัสผ่าน</span><input name="password2" type="password" autoComplete="new-password" required minLength={10} maxLength={128} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <details className="setup"><summary>รหัสตั้งค่าผู้ดูแลระบบ (เฉพาะผู้ติดตั้งระบบ)</summary>
        <label className="fld"><input name="setup" type="password" autoComplete="off" /></label>
      </details>
      <label className="chk"><input type="checkbox" name="consent" /> <span>ข้าพเจ้าได้อ่านและยอมรับ<a href="#privacy"> ประกาศความเป็นส่วนตัว </a>ด้านล่าง</span></label>
      <Msg s={s} />
      <button className="btn-solid" disabled={pending}>{pending ? "กำลังส่ง…" : "ส่งคำขอลงทะเบียน"}</button>
    </form>
  );
}

export function DeleteForm({ hasPassword = true }: { hasPassword?: boolean }) {
  const [s, act, pending] = useActionState(deleteAccountAction, null);
  return (
    <form action={act} className="authform">
      <label className="fld"><span>{hasPassword ? "ยืนยันด้วยรหัสผ่าน" : "พิมพ์อีเมลของบัญชีเพื่อยืนยัน"}</span><input name="password" type={hasPassword ? "password" : "email"} autoComplete="off" required /></label>
      <Msg s={s} />
      <button className="btn-danger" disabled={pending} onClick={(e) => { if (!confirm("ยืนยันลบบัญชีถาวร? ไม่สามารถกู้คืนได้")) e.preventDefault(); }}>ลบบัญชีของฉัน</button>
    </form>
  );
}

export function AnnounceForm() {
  const [s, act, pending] = useActionState(postAnnouncementAction, null);
  return (
    <form action={act} className="authform">
      <label className="fld"><span>ประเภท</span>
        <select name="kind" defaultValue="update">
          <option value="update">อัปเดตระบบ</option><option value="maintenance">ปิดปรับปรุง</option>
          <option value="important">สำคัญ</option><option value="info">ทั่วไป</option>
        </select></label>
      <label className="fld"><span>หัวข้อ</span><input name="title" required maxLength={120} /></label>
      <label className="fld"><span>รายละเอียด</span><textarea name="body" required rows={5} maxLength={2000} /></label>
      <p className="muted small">⚠ ประกาศนี้ผู้ใช้ทุกคนเห็น (และหน้า /news เปิดดูได้โดยไม่ต้อง login) — ห้ามใส่ข้อมูลส่วนบุคคลหรือข้อมูลภายในบริษัท</p>
      <Msg s={s} />
      <button className="btn-solid" disabled={pending}>{pending ? "กำลังประกาศ…" : "ประกาศ"}</button>
    </form>
  );
}
