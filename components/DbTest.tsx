"use client";
import { useState } from "react";

type R = { env_names?: Record<string, string>; source?: string | null; ok?: boolean; db?: string; env_set?: boolean; users_table?: boolean; code?: string };

const HINT: Record<string, string> = {
  "not-configured": "เว็บยังไม่เห็น DATABASE_URL — ตรวจ Variables ของ service HR แล้ว Deploy ใหม่",
  UNRESOLVED_REF: "ค่าตัวแปรยังเป็นข้อความ ${{...}} ที่ Railway ไม่แปลงให้ — ชื่อ service/ตัวแปรใน reference ไม่ตรง ให้คัดลอกจากปุ่ม Connect ของ Postgres",
  ENOTFOUND: "หาโฮสต์ฐานข้อมูลไม่เจอ — ตรวจชื่อ service ใน ${{Postgres.DATABASE_URL}}",
  ECONNREFUSED: "ต่อไม่ติด — Postgres อาจยังไม่ Online",
  "28P01": "รหัสผ่านฐานข้อมูลไม่ตรง",
  "3D000": "ไม่พบชื่อ database",
};

export default function DbTest() {
  const [r, setR] = useState<R | null>(null);
  const [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true);
    try { setR(await (await fetch("/api/health", { cache: "no-store" })).json()); }
    catch { setR({ ok: false, db: "error", code: "NETWORK" }); }
    setBusy(false);
  }
  const key = r?.code ?? (r?.db === "not-configured" ? "not-configured" : "");
  return (
    <div className="dbtest">
      <button type="button" className="btn-ghost" onClick={run} disabled={busy}>{busy ? "กำลังทดสอบ…" : "ทดสอบเชื่อมต่อฐานข้อมูล"}</button>
      {r && r.db !== "connected" && r.env_names && (
        <p className="mini">ตัวแปรที่เว็บเห็น: {Object.keys(r.env_names).length ? Object.entries(r.env_names).map(([k, v]) => `${k} (${v === "set" ? "มีค่า" : "ว่าง"})`).join(", ") : "ไม่พบตัวแปร DATABASE/PG เลย"}</p>
      )}
      {r && (
        <p className={"msg " + (r.db === "connected" ? "ok" : "err")} role="status">
          {r.db === "connected"
            ? `✅ เชื่อมต่อฐานข้อมูลสำเร็จ${r.users_table ? " (มีตาราง users แล้ว)" : " (ยังไม่มีตาราง — จะสร้างอัตโนมัติเมื่อมีคนสมัครคนแรก)"}`
            : `❌ ต่อไม่ได้ (${r.db}${r.code ? " / " + r.code : ""}; DATABASE_URL ${r.env_set ? "ถูกตั้งค่า" : "ไม่ถูกตั้งค่า"}) — ${HINT[key] ?? "ดู View logs ของ HR"}`}
        </p>
      )}
    </div>
  );
}
