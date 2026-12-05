// ภาพประกอบ SVG วาดเอง (ไม่พึ่งรูปภายนอก โหลดเร็ว ไม่มีปัญหาลิขสิทธิ์)
function Person({ x, y, c, h }: { x: number; y: number; c: string; h: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="62" rx="34" ry="7" fill="#1e1b4b" opacity=".12" />
      <rect x="-26" y="14" width="52" height="48" rx="22" fill={c} />
      <circle cx="0" cy="-6" r="19" fill="#ffd9b8" />
      <path d="M-20 -8c0-20 40-20 40 0-8-8-30-8-40 0z" fill={h} />
      <circle cx="-6" cy="-4" r="2" fill="#1e1b4b" /><circle cx="6" cy="-4" r="2" fill="#1e1b4b" />
      <path d="M-5 4q5 5 10 0" stroke="#1e1b4b" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

const defs = (
  <defs>
    <linearGradient id="gA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4f46e5" /><stop offset="1" stopColor="#ec4899" /></linearGradient>
    <linearGradient id="gB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#14b8a6" /><stop offset="1" stopColor="#06b6d4" /></linearGradient>
    <linearGradient id="gC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f59e0b" /><stop offset="1" stopColor="#ec4899" /></linearGradient>
  </defs>
);

export function TeamArt() {
  return (
    <svg viewBox="0 0 420 260" className="art" role="img" aria-label="ภาพประกอบ ทีม HR ต้อนรับพนักงานใหม่">
      {defs}
      <rect x="10" y="20" width="400" height="220" rx="28" fill="url(#gA)" opacity=".12" />
      <circle cx="350" cy="55" r="30" fill="url(#gC)" opacity=".85" />
      <rect x="40" y="40" width="96" height="64" rx="12" fill="#fff" stroke="#e4e1fb" />
      <rect x="52" y="54" width="48" height="8" rx="4" fill="url(#gA)" /><rect x="52" y="70" width="72" height="6" rx="3" fill="#c7c2f5" /><rect x="52" y="82" width="60" height="6" rx="3" fill="#c7c2f5" />
      <Person x={110} y={140} c="#4f46e5" h="#1e1b4b" />
      <Person x={210} y={130} c="#ec4899" h="#7c2d12" />
      <Person x={310} y={140} c="#14b8a6" h="#1e1b4b" />
      <rect x="40" y="206" width="340" height="14" rx="7" fill="#1e1b4b" opacity=".85" />
      <g transform="translate(300 62)"><circle r="20" fill="#fff" /><path d="M-9 0l6 7 12-14" stroke="#14b8a6" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  );
}

export function AiArt() {
  return (
    <svg viewBox="0 0 420 260" className="art" role="img" aria-label="ภาพประกอบ AI ช่วยงาน HR">
      {defs}
      <rect x="10" y="20" width="400" height="220" rx="28" fill="url(#gB)" opacity=".13" />
      <rect x="40" y="40" width="190" height="52" rx="18" fill="#fff" stroke="#e4e1fb" />
      <rect x="56" y="58" width="120" height="8" rx="4" fill="#c7c2f5" /><rect x="56" y="72" width="80" height="8" rx="4" fill="#c7c2f5" />
      <rect x="150" y="108" width="230" height="64" rx="18" fill="url(#gA)" />
      <rect x="166" y="126" width="150" height="8" rx="4" fill="#fff" opacity=".9" /><rect x="166" y="142" width="190" height="8" rx="4" fill="#fff" opacity=".7" />
      <g transform="translate(300 215)">
        <rect x="-38" y="-32" width="76" height="52" rx="16" fill="#1e1b4b" />
        <circle cx="-14" cy="-8" r="7" fill="#22d3ee" /><circle cx="14" cy="-8" r="7" fill="#22d3ee" />
        <path d="M-10 8q10 7 20 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="-2" y="-46" width="4" height="14" fill="#1e1b4b" /><circle cy="-50" r="6" fill="#f59e0b" />
      </g>
      <path d="M80 190l8 18 18 8-18 8-8 18-8-18-18-8 18-8z" fill="url(#gC)" />
      <path d="M365 62l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="#f59e0b" />
    </svg>
  );
}

export function GrowthArt() {
  const bars = [
    { x: 40, h: 40, c: "#14b8a6" }, { x: 110, h: 75, c: "#06b6d4" }, { x: 180, h: 115, c: "#4f46e5" },
    { x: 250, h: 150, c: "#7c3aed" }, { x: 320, h: 185, c: "#ec4899" },
  ];
  return (
    <svg viewBox="0 0 420 260" className="art" role="img" aria-label="ภาพประกอบ ขนาดบริษัทที่เติบโตขึ้น ทีม HR ใหญ่ขึ้น">
      {defs}
      <rect x="10" y="20" width="400" height="220" rx="28" fill="url(#gC)" opacity=".13" />
      {bars.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={225 - b.h} width="56" height={b.h} rx="12" fill={b.c} />
          <circle cx={b.x + 28} cy={225 - b.h - 16} r="11" fill="#ffd9b8" stroke="#fff" strokeWidth="3" />
        </g>
      ))}
      <path d="M50 150C130 130 200 90 350 36" stroke="#1e1b4b" strokeWidth="3" strokeDasharray="7 7" fill="none" opacity=".35" />
      <path d="M350 36l-12 2 6 9z" fill="#1e1b4b" opacity=".5" />
      <rect x="30" y="228" width="350" height="8" rx="4" fill="#1e1b4b" opacity=".8" />
    </svg>
  );
}
