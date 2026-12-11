/**
 * Service Worker cho Ứng Dụng Chấm Thi QM 2025 - HCMUE
 * Hỗ trợ cài đặt PWA chuẩn trên Android, Samsung Internet, Chrome & iOS Safari
 * Tương thích hoàn toàn với Vercel cleanUrls
 */

const CACHE_NAME = 'qm2025-hcmue-v10';
const CORE_ASSETS = [
  '/chamthi',
  '/manifest.json',
  '/assets/css/chamthi.css',
  '/assets/js/qm2025-template.js',
  '/assets/js/qm2025-omr.js',
  '/assets/js/qm2025-app.js',
  '/assets/images/logo-hcmue.png',
  '/assets/images/logo-hcmue-official.png',
  '/assets/images/logo-minhtam.png',
  '/assets/images/pwa-icon-192.png',
  '/assets/images/pwa-icon-512.png',
  '/assets/images/pwa-maskable-512.png',
  '/assets/images/phieu-qm2025-toan-hcmue.png',
  '/assets/images/phieu-qm2025-khtn-hcmue.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: 'reload' }).then((res) => {
            if (res.ok) return cache.put(url, res);
          })
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first: luôn lấy bản mới nhất từ máy chủ (tôn trọng ?v=... cache-buster),
// chỉ dùng cache khi mất mạng (offline) để PWA Chấm thi vẫn hoạt động.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      })
      .catch(async () =>
        (await caches.match(event.request)) ||
        (await caches.match(event.request, { ignoreSearch: true })) ||
        caches.match('/chamthi')
      )
  );
});
