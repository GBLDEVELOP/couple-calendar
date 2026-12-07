/* Service worker แบบง่าย: เก็บไฟล์ของแอปไว้เปิดเร็วและเปิดได้แม้เน็ตหลุด
   ข้อมูลปฏิทินมาจาก Firestore ซึ่งมีแคชในเครื่องของตัวเอง
   หมายเหตุ: ไม่ได้ส่ง push แจ้งเตือนตอนปิดแอป (ต้องมีเซิร์ฟเวอร์ ซึ่งไม่ฟรี) */
var CACHE = 'couple-cal-v1';
var FILES = ['./', 'index.html', 'platform.bundle.js', 'firebase-config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // ลองเน็ตก่อน ถ้าไม่ได้ใช้แคช (กันหน้าเก่าค้างหลังอัปเดต)
  e.respondWith(fetch(r).then(function (res) {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(r, copy); });
    return res;
  }).catch(function () { return caches.match(r).then(function (m) { return m || caches.match('index.html'); }); }));
});
