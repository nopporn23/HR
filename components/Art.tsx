// ภาพประกอบเรขาคณิตเรียบๆ โทนกรมท่า–ฟ้า (SVG วาดเอง ไม่ใช้รูปภายนอก)
const defs = (
  <defs>
    <linearGradient id="n1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1a3a5c" /><stop offset="1" stopColor="#2471a3" /></linearGradient>
    <linearGradient id="n2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5dade2" /><stop offset="1" stopColor="#2471a3" /></linearGradient>
  </defs>
);

function Person({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="20" fill={c} />
      <path d="M-34 70a34 34 0 0 1 68 0z" fill={c} opacity=".85" />
    </g>
  );
}

export function TeamArt() {
  return (
    <svg viewBox="0 0 420 260" className="art" role="img" aria-label="ภาพประกอบ ทีมงาน HR">
      {defs}
      <rect x="10" y="20" width="400" height="220" rx="20" fill="#eaf1f8" />
      <rect x="36" y="42" width="120" height="70" rx="10" fill="#fff" stroke="#dbe4ee" />
      <rect x="50" y="58" width="52" height="8" rx="4" fill="url(#n1)" />
      <rect x="50" y="74" width="86" height="6" rx="3" fill="#c9d8e8" /><rect x="50" y="87" width="70" height="6" rx="3" fill="#c9d8e8" />
      <Person x={110} y={150} c="#1a3a5c" /><Person x={210} y={140} c="#2471a3" /><Person x={310} y={150} c="#5dade2" />
      <rect x="30" y="222" width="360" height="6" rx="3" fill="#1a3a5c" opacity=".25" />
      <circle cx="350" cy="64" r="22" fill="#fff" stroke="#dbe4ee" /><path d="m340 64 7 8 14-16" stroke="#2471a3" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AiArt() {
  return (
    <svg viewBox="0 0 420 260" className="art" role="img" aria-label="ภาพประกอบ AI ช่วยงาน">
      {defs}
      <rect x="10" y="20" width="400" height="220" rx="20" fill="#eaf1f8" />
      <rect x="40" y="42" width="200" height="54" rx="14" fill="#fff" stroke="#dbe4ee" />
      <rect x="56" y="60" width="120" height="8" rx="4" fill="#c9d8e8" /><rect x="56" y="74" width="80" height="8" rx="4" fill="#c9d8e8" />
      <rect x="150" y="112" width="230" height="66" rx="14" fill="url(#n1)" />
      <rect x="168" y="130" width="150" height="8" rx="4" fill="#fff" opacity=".9" /><rect x="168" y="146" width="190" height="8" rx="4" fill="#fff" opacity=".6" />
      <g stroke="#2471a3" strokeWidth="2" opacity=".6"><path d="M70 210 120 190 175 212 235 192" fill="none" /></g>
      <g fill="#2471a3"><circle cx="70" cy="210" r="7" /><circle cx="120" cy="190" r="7" /><circle cx="175" cy="212" r="7" /><circle cx="235" cy="192" r="7" /></g>
      <path d="M345 52l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#5dade2" />
    </svg>
  );
}

export function GrowthArt() {
  const bars = [40, 78, 116, 154, 190];
  return (
    <svg viewBox="0 0 420 260" className="art" role="img" aria-label="ภาพประกอบ ขนาดบริษัทที่เติบโต">
      {defs}
      <rect x="10" y="20" width="400" height="220" rx="20" fill="#eaf1f8" />
      {bars.map((h, i) => (
        <g key={i}>
          <rect x={44 + i * 70} y={226 - h} width="52" height={h} rx="8" fill={i % 2 ? "url(#n2)" : "url(#n1)"} />
          <circle cx={70 + i * 70} cy={226 - h - 14} r="8" fill="#fff" stroke="#2471a3" strokeWidth="3" />
        </g>
      ))}
      <rect x="30" y="228" width="360" height="5" rx="3" fill="#1a3a5c" opacity=".3" />
    </svg>
  );
}

// ภาพหัวหน้าแรก: วงกลมซ้อน + การ์ดข้อมูลเรียบๆ
export function HeroArt() {
  return (
    <svg viewBox="0 0 360 280" className="art hero-svg" role="img" aria-label="ภาพประกอบ HR Starter Hub">
      <circle cx="190" cy="140" r="120" fill="none" stroke="#fff" strokeOpacity=".18" />
      <circle cx="190" cy="140" r="84" fill="none" stroke="#fff" strokeOpacity=".25" />
      <circle cx="190" cy="140" r="48" fill="#fff" fillOpacity=".12" stroke="#fff" strokeOpacity=".5" />
      <g fill="#fff"><circle cx="190" cy="128" r="12" /><path d="M170 160a20 20 0 0 1 40 0z" /></g>
      <g>
        <rect x="20" y="40" width="130" height="58" rx="10" fill="#fff" fillOpacity=".95" />
        <rect x="34" y="56" width="50" height="7" rx="3.5" fill="#1a3a5c" /><rect x="34" y="71" width="86" height="6" rx="3" fill="#c9d8e8" />
        <rect x="214" y="180" width="130" height="58" rx="10" fill="#fff" fillOpacity=".95" />
        <rect x="228" y="196" width="60" height="7" rx="3.5" fill="#2471a3" /><rect x="228" y="211" width="96" height="6" rx="3" fill="#c9d8e8" />
        <rect x="238" y="30" width="96" height="46" rx="10" fill="#fff" fillOpacity=".16" stroke="#fff" strokeOpacity=".45" />
        <path d="M252 62l12-14 10 8 14-16" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
