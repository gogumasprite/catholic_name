/**
 * Service Worker — Catholic Name PWA
 *
 * 전략:
 *  - STATIC_CACHE : 앱 셸(HTML, CSS, JS, JSON) → install 시 선캐싱
 *  - MODEL_CACHE  : MediaPipe .task 모델 → 별도 캐시, 실패해도 앱 계속 동작
 *  - 모든 캐시 : Cache-First → 없으면 Network, 응답을 캐시에 저장
 */

const CACHE_VERSION   = 'v10';
const STATIC_CACHE    = `catholic-static-${CACHE_VERSION}`;
const MODEL_CACHE     = `catholic-model-${CACHE_VERSION}`;
const ALL_CACHES      = [STATIC_CACHE, MODEL_CACHE];

/* ── 선캐싱 대상 ─────────────────────────────────────────────── */
const STATIC_ASSETS = [
  '/manifest.json',
  '/css/styles.css',
  '/js/state-machine.js',
  '/js/face-logic.js',
  '/js/vendor/qrcode.min.js',
  '/data/physiognomy.json',
  '/data/data.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

// 항상 네트워크에서 가져올 파일 (캐싱 안 함 — 배포 즉시 반영)
const NETWORK_ONLY = ['/', '/index.html', '/js/app.js'];

/** MediaPipe 모델 파일 — 대용량이므로 별도 캐시 + 오류 허용 */
const MODEL_ASSETS = [
  '/js/vendor/face_landmarker.task',
];

/* ── INSTALL ─────────────────────────────────────────────────── */
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      // 1) 앱 셸 선캐싱
      const staticCache = await caches.open(STATIC_CACHE);
      await staticCache.addAll(STATIC_ASSETS);
      console.log('[SW] Static assets cached.');

      // 2) 모델 파일 선캐싱 (실패 허용)
      const modelCache = await caches.open(MODEL_CACHE);
      for (const url of MODEL_ASSETS) {
        try {
          // cache: 'no-store' 로 요청해 HTTP 캐시를 거치지 않고 직접 받아 SW 캐시에 저장
          const req = new Request(url, { cache: 'no-store' });
          const res = await fetch(req);
          if (res.ok) {
            await modelCache.put(url, res);
            console.log(`[SW] Model cached: ${url}`);
          } else {
            console.warn(`[SW] Model fetch non-ok (${res.status}): ${url}`);
          }
        } catch (err) {
          console.warn(`[SW] Model cache failed (network?): ${url}`, err.message);
        }
      }

      // 3) 즉시 활성화 (waitingService Worker 대기 없이)
      await self.skipWaiting();
    })()
  );
});

/* ── ACTIVATE ────────────────────────────────────────────────── */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // 이전 버전 캐시 삭제
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => !ALL_CACHES.includes(k))
          .map((k) => {
            console.log(`[SW] Deleting old cache: ${k}`);
            return caches.delete(k);
          })
      );
      // 열려 있는 모든 탭을 즉시 이 SW로 제어
      await self.clients.claim();
      console.log('[SW] Activated & claimed clients.');
    })()
  );
});

/* ── FETCH ───────────────────────────────────────────────────── */
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 동일 오리진 GET 요청만 처리
  if (url.origin !== self.location.origin) return;
  if (request.method !== 'GET') return;

  // index.html / app.js 는 항상 네트워크 우선 (배포 즉시 반영)
  if (NETWORK_ONLY.some(p => url.pathname === p || url.pathname === p + '/')) {
    return; // SW를 거치지 않고 브라우저 기본 처리
  }

  event.respondWith(cacheFirst(request));
});

/**
 * Cache-First 전략
 * 1. 캐시 히트 → 즉시 반환
 * 2. 캐시 미스 → 네트워크 요청 → 응답 캐시 저장 후 반환
 */
async function cacheFirst(request) {
  // 모델 파일은 MODEL_CACHE 에서, 나머지는 STATIC_CACHE 에서 먼저 확인
  const isModel = MODEL_ASSETS.some((m) =>
    request.url.endsWith(m.replace(/^\//, ''))
  );
  const primaryCache = isModel ? MODEL_CACHE : STATIC_CACHE;

  // 두 캐시 모두 검색 (버전 업 과도기 대비)
  const cached =
    (await caches.match(request, { cacheName: primaryCache })) ||
    (await caches.match(request));

  if (cached) return cached;

  // 네트워크 폴백
  try {
    const networkRes = await fetch(request);

    // 유효한 응답만 캐싱 (opaque response 는 저장하지 않음)
    if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
      const cache = await caches.open(primaryCache);
      await cache.put(request, networkRes.clone());
    }

    return networkRes;
  } catch (err) {
    console.error('[SW] Network fetch failed:', request.url, err.message);
    // 오프라인 폴백: index.html 반환 (내비게이션 요청에만)
    if (request.mode === 'navigate') {
      return (await caches.match('/index.html')) || new Response('Offline', { status: 503 });
    }
    throw err;
  }
}
