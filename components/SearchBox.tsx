"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "./ui/Icon";
import { searchSite } from "../lib/siteIndex";

// ช่องค้นหาทั้งเว็บ (ฝั่ง client ค้นจากดัชนีที่มีอยู่) — ใช้ได้ทั้งแบบ inline ในหน้าแรก และในหน้าต่างค้นหา (modal)
export default function SearchBox({ autoFocus = false, onNavigate, large = false }: { autoFocus?: boolean; onNavigate?: () => void; large?: boolean }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const [focus, setFocus] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLInputElement>(null);
  const id = useId();
  const res = useMemo(() => searchSite(q), [q]);
  useEffect(() => { if (autoFocus) ref.current?.focus(); }, [autoFocus]);
  useEffect(() => setI(0), [q]);

  const go = (href: string, ext?: boolean) => {
    onNavigate?.();
    if (ext) window.open(href, "_blank", "noopener,noreferrer");
    else router.push(href);
  };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(x + 1, res.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
    else if (e.key === "Enter" && res[i]) { e.preventDefault(); go(res[i].href, res[i].ext); }
  };
  const open = focus && q.trim().length > 0;

  return (
    <div className={`sbox${large ? " lg" : ""}`}>
      <label className="sbox-in">
        <Icon name="search" size={large ? 22 : 18} />
        <span className="sr">ค้นหาในเว็บ</span>
        <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
          placeholder="ค้นหา เช่น OT, ประกันสังคม, Onboarding, PDPA…" role="combobox" aria-expanded={open} aria-controls={id} aria-autocomplete="list"
          aria-activedescendant={open && res[i] ? `${id}-${i}` : undefined} autoComplete="off" />
      </label>
      {open && (
        <ul className="sres" id={id} role="listbox">
          {res.length === 0 && (
            <li className="sempty" role="presentation">
              <Icon name="inbox" size={22} /><b>ไม่พบผลลัพธ์สำหรับ “{q}”</b><span>ลองใช้คำสั้นลง หรือคำศัพท์ HR เช่น OT, ลาออก, สัญญาจ้าง</span>
            </li>
          )}
          {res.map((r, n) => (
            <li key={r.type + r.title + n} id={`${id}-${n}`} role="option" aria-selected={n === i}>
              <button type="button" className={n === i ? "on" : ""} onMouseDown={(e) => e.preventDefault()} onClick={() => go(r.href, r.ext)} onMouseEnter={() => setI(n)}>
                <span className="stype">{r.type}</span>
                <span className="stext"><b>{r.title}</b><small>{r.desc.length > 90 ? r.desc.slice(0, 90) + "…" : r.desc}</small></span>
                <Icon name={r.ext ? "external" : "right"} size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
