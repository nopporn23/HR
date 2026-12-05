/* Service Worker — HR Starter Hub
 * หลักการ: แคชเฉพาะหน้า "สาธารณะ" และไฟล์ static เพื่อใช้ออฟไลน์
 * ไม่แคชหน้า/ข้อมูลที่เกี่ยวกับบัญชีผู้ใช้ (login, register, account, admin, api) เด็ดขาด */
const VERSION = "v1";
const STATIC = "hr-static-" + VERSION;
const PAGES = "hr-pages-" + VERSION;
const PRECACHE = ["/offline", "/icons/icon-192.png"];
const PRIVATE = [/^\/api\//, /^\/account/, /^\/admin/, /^\/login/, /^\/register/, /^\/auth/];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => ![STATIC, PAGES].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;                 // POST/Server Actions ผ่านตรง
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (PRIVATE.some((re) => re.test(url.pathname))) {
    // ไม่แคชข้อมูลส่วนบุคคล — ถ้าออฟไลน์ แสดงเพียงหน้า /offline
    if (req.mode === "navigate") e.respondWith(fetch(req).catch(() => caches.match("/offline")));
    return;
  }

  // ไฟล์ static ของ Next: cache-first (ชื่อไฟล์มี hash)
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    e.respondWith(
      caches.open(STATIC).then(async (c) => {
        const hit = await c.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) c.put(req, res.clone());
        return res;
      })
    );
    return;
  }

  // หน้าเว็บ: network-first, ตกมาใช้แคช, สุดท้ายหน้า /offline
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(PAGES).then((c) => c.put(req, copy)); }
          return res;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match("/offline")))
    );
  }
});
