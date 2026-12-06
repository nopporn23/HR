// ดัชนีเมนูและการค้นหาของเว็บ — ใช้ข้อมูลที่มีอยู่จริงในระบบเท่านั้น (ไม่สร้างข้อมูลใหม่)
import { glossary } from "./handbook";
import { lawTopics } from "./law";
import { linkGroups, forms, prompts } from "./content";
import type { IconName } from "../components/ui/Icon";

export type NavItem = { href: string; label: string; desc: string; icon: IconName };
export type NavGroup = { label: string; items: NavItem[] };

export const PAGES: Record<string, NavItem> = {
  learn: { href: "/learn", label: "เรียนรู้ HR", desc: "HR คืออะไร ประเภทงาน หน้าที่ และขนาดทีม", icon: "book" },
  career: { href: "/career", label: "เส้นทาง HR & JD", desc: "เรียนอะไร จบอะไร พร้อมตัวอย่าง Job Description", icon: "compass" },
  handbook: { href: "/handbook", label: "คู่มือ HR", desc: "ศัพท์ HR สถานการณ์จริง และ PDPA", icon: "handbook" },
  apps: { href: "/apps", label: "โปรแกรมช่วย HR", desc: "เครื่องมือช่วยงาน 8 ขั้นตามวงจร HR", icon: "layout" },
  tools: { href: "/tools", label: "เครื่องมือคำนวณ", desc: "OT ประกันสังคม อายุงาน ค่าชดเชย", icon: "calc" },
  kpi: { href: "/kpi", label: "KPI และแผนงาน", desc: "ตัวอย่าง KPI และแผนงานประจำปีของแต่ละบทบาท HR", icon: "chart" },
  calendar: { href: "/calendar", label: "ปฏิทินงาน HR", desc: "งานรายเดือน/รายปีที่ห้ามลืม", icon: "calendar" },
  law: { href: "/law", label: "กฎหมายแรงงาน", desc: "เวลาทำงาน วันหยุด การลา OT ค่าชดเชย", icon: "scale" },
  foreign: { href: "/foreign", label: "แรงงานต่างด้าว", desc: "เมียนมา ลาว กัมพูชา จีน", icon: "globe" },
  supplies: { href: "/supplies", label: "ของใช้สำนักงาน HR", desc: "แฟ้ม ที่ใส่บัตร ปากกา หนังสือ", icon: "box" },
  forms: { href: "/#forms", label: "แบบฟอร์มและเอกสาร HR", desc: "ตัวอย่างหัวข้อฟอร์มที่ HR ใช้บ่อย", icon: "file" },
  ai: { href: "/#ai", label: "AI ผู้ช่วย HR", desc: "เทมเพลต Prompt และกฎใช้ AI อย่างปลอดภัย (PDPA)", icon: "sparkles" },
  news: { href: "/news", label: "ข่าวสารและการอัปเดต", desc: "ประกาศและการอัปเดตระบบ", icon: "megaphone" },
};

export const NAV: (NavItem | NavGroup)[] = [
  { label: "เรียนรู้", items: [PAGES.learn, PAGES.career, PAGES.handbook] },
  { label: "โปรแกรมและเครื่องมือ", items: [PAGES.apps, PAGES.tools, PAGES.kpi, PAGES.calendar] },
  { label: "กฎหมาย", items: [PAGES.law, PAGES.foreign] },
  PAGES.supplies,
];

export const CRUMBS: Record<string, string> = Object.fromEntries(
  Object.values(PAGES).filter((p) => !p.href.includes("#")).map((p) => [p.href, p.label])
);
CRUMBS["/apps/manpower"] = "วางแผนอัตรากำลัง";
CRUMBS["/account"] = "บัญชีของฉัน";
CRUMBS["/login"] = "เข้าสู่ระบบ";
CRUMBS["/register"] = "ลงทะเบียน";

export type SearchEntry = { title: string; desc: string; href: string; type: string; ext?: boolean };

export const SEARCH_INDEX: SearchEntry[] = [
  ...Object.values(PAGES).map((p) => ({ title: p.label, desc: p.desc, href: p.href, type: "หน้า" })),
  ...glossary.map((g) => ({ title: g.t, desc: g.d, href: "/handbook", type: "ศัพท์ HR" })),
  ...lawTopics.map((l) => ({ title: l.title, desc: l.items.map((i) => i.t).join(" "), href: "/law", type: "กฎหมาย" })),
  ...forms.map((f) => ({ title: f.name, desc: f.use, href: "/#forms", type: "แบบฟอร์ม" })),
  ...prompts.map((p) => ({ title: p.title, desc: "เทมเพลต Prompt สำหรับ AI", href: "/#ai", type: "AI Prompt" })),
  ...linkGroups.flatMap((g) => g.links.map((l) => ({ title: l.n, desc: l.d, href: l.u, type: "ลิงก์ภายนอก", ext: true }))),
];

export function searchSite(q: string, limit = 8): SearchEntry[] {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  const scored: { e: SearchEntry; n: number }[] = [];
  for (const e of SEARCH_INDEX) {
    const t = e.title.toLowerCase();
    const d = e.desc.toLowerCase();
    const n = t.startsWith(s) ? 4 : t.includes(s) ? 3 : d.includes(s) ? 1 : 0;
    if (n) scored.push({ e, n });
  }
  return scored.sort((a, b) => b.n - a.n).slice(0, limit).map((x) => x.e);
}
