"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthLink from "./AuthLink";
import SearchBox from "./SearchBox";
import Icon from "./ui/Icon";
import { NAV, CRUMBS, type NavGroup, type NavItem } from "../lib/siteIndex";

const isGroup = (x: NavItem | NavGroup): x is NavGroup => "items" in x;

export default function Header() {
  const path = usePathname() || "/";
  const [openG, setOpenG] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const active = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(h + "/"));

  useEffect(() => { setOpenG(null); setMobile(false); setSearch(false); }, [path]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpenG(null); setSearch(false); setMobile(false); }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(true); }
    };
    const c = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenG(null); };
    document.addEventListener("keydown", k); document.addEventListener("mousedown", c);
    return () => { document.removeEventListener("keydown", k); document.removeEventListener("mousedown", c); };
  }, []);
  useEffect(() => { document.body.style.overflow = mobile || search ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobile, search]);

  // breadcrumb: สร้างอัตโนมัติจาก path (เฉพาะหน้าภายใน)
  const segs = path.split("/").filter(Boolean);
  const crumbs = segs.map((_, i) => { const h = "/" + segs.slice(0, i + 1).join("/"); return { h, l: CRUMBS[h] }; }).filter((c) => c.l);

  return (
    <>
      <a href="#main" className="skip">ข้ามไปยังเนื้อหา</a>
      <header className="nav">
        <div className="wrap nav-in">
          <Link href="/" className="brand" aria-label="HR Starter Hub หน้าแรก">
            <span className="logo" aria-hidden="true"><Icon name="users" size={20} strokeWidth={2} /></span>
            <span className="brand-t"><b>HR Starter Hub</b><small>ศูนย์รวมความรู้สำหรับคนทำงาน HR</small></span>
          </Link>

          <nav ref={navRef} className="menu" aria-label="เมนูหลัก">
            {NAV.map((n) =>
              isGroup(n) ? (
                <div key={n.label} className="dd" onMouseEnter={() => setOpenG(n.label)} onMouseLeave={() => setOpenG(null)}>
                  <button type="button" className={`mi${n.items.some((x) => active(x.href)) ? " act" : ""}`} aria-expanded={openG === n.label} aria-haspopup="true"
                    onClick={() => setOpenG(openG === n.label ? null : n.label)}>
                    {n.label}<Icon name="down" size={16} className="chev" />
                  </button>
                  {openG === n.label && (
                    <div className="dd-panel" role="menu">
                      {n.items.map((x) => (
                        <Link key={x.href} href={x.href} role="menuitem" className={active(x.href) ? "act" : ""} onClick={() => setOpenG(null)}>
                          <span className="dd-ic"><Icon name={x.icon} size={20} /></span>
                          <span><b>{x.label}</b><small>{x.desc}</small></span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={n.href} href={n.href} className={`mi${active(n.href) ? " act" : ""}`} aria-current={active(n.href) ? "page" : undefined}>{n.label}</Link>
              )
            )}
          </nav>

          <div className="nav-r">
            <button type="button" className="sbtn" onClick={() => setSearch(true)} aria-label="ค้นหา (Ctrl+K)">
              <Icon name="search" size={18} /><span className="sbtn-t">ค้นหา</span><kbd>Ctrl K</kbd>
            </button>
            <AuthLink />
            <button type="button" className="burger" aria-label={mobile ? "ปิดเมนู" : "เปิดเมนู"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
              <Icon name={mobile ? "x" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </header>

      {mobile && (
        <div className="drawer" role="dialog" aria-label="เมนู">
          {NAV.map((n) =>
            isGroup(n) ? (
              <div key={n.label} className="dr-g">
                <p>{n.label}</p>
                {n.items.map((x) => (
                  <Link key={x.href} href={x.href} className={active(x.href) ? "act" : ""}><Icon name={x.icon} size={20} />{x.label}</Link>
                ))}
              </div>
            ) : (
              <div key={n.href} className="dr-g"><Link href={n.href} className={active(n.href) ? "act" : ""}><Icon name={n.icon} size={20} />{n.label}</Link></div>
            )
          )}
          <div className="dr-g"><Link href="/news"><Icon name="megaphone" size={20} />ข่าวสารและการอัปเดต</Link></div>
        </div>
      )}

      {search && (
        <div className="smodal" role="dialog" aria-modal="true" aria-label="ค้นหา" onMouseDown={(e) => { if (e.target === e.currentTarget) setSearch(false); }}>
          <div className="smodal-in">
            <SearchBox autoFocus large onNavigate={() => setSearch(false)} />
            <p className="muted">↑↓ เลือก · Enter เปิด · Esc ปิด</p>
          </div>
        </div>
      )}

      {crumbs.length > 0 && (
        <nav className="crumbs noprint" aria-label="Breadcrumb">
          <ol className="wrap">
            <li><Link href="/">หน้าแรก</Link></li>
            {crumbs.map((c, i) => (
              <li key={c.h}>{i === crumbs.length - 1 ? <span aria-current="page">{c.l}</span> : <Link href={c.h}>{c.l}</Link>}</li>
            ))}
          </ol>
        </nav>
      )}
    </>
  );
}
