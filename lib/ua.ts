// สรุป User-Agent เป็นข้อความสั้นๆ เช่น "Chrome · Windows" — ไม่เก็บ IP และไม่เก็บ UA เต็ม (ลดข้อมูลส่วนบุคคลตาม PDPA)
export function deviceLabel(ua: string | null | undefined): string {
  const u = ua ?? "";
  if (!u) return "ไม่ทราบอุปกรณ์";
  const browser = /edg\//i.test(u) ? "Edge" : /opr\/|opera/i.test(u) ? "Opera" : /firefox|fxios/i.test(u) ? "Firefox"
    : /chrome|crios/i.test(u) ? "Chrome" : /safari/i.test(u) ? "Safari" : "เบราว์เซอร์อื่น";
  const os = /android/i.test(u) ? "Android" : /iphone|ipad|ipod/i.test(u) ? "iOS" : /windows/i.test(u) ? "Windows"
    : /mac os|macintosh/i.test(u) ? "macOS" : /linux|cros/i.test(u) ? "Linux" : "ระบบอื่น";
  return `${browser} · ${os}`;
}
