/* Offline support for the Alef Bet Gan Letter Tet lesson. */
const TET_PATH = "/teachers/alef-bet-gan/tet/";
const CACHE_PREFIX = "123kriah-tet-";
// PRECACHE-START
const CACHE_NAME = CACHE_PREFIX + "v1-4cfefc1fbf8b";
const PRECACHE_URLS = [
  "/teachers/alef-bet-gan/tet/",
  "/_next/static/chunks/0cz1d0mv5g_q7.js",
  "/_next/static/chunks/0d5-zwjgwmyyy.js",
  "/_next/static/chunks/103y82gsv5_4_.js",
  "/_next/static/chunks/12zzghlqdi8c5.js",
  "/_next/static/chunks/14mqkiqkyhrj-.css",
  "/_next/static/chunks/1cxxaj_u_l4vq.js",
  "/_next/static/chunks/1gyf99v0xm-hn.js",
  "/_next/static/chunks/2-ue40fbvxqhl.js",
  "/_next/static/chunks/3syec8975u7z3.js",
  "/_next/static/chunks/turbopack-2lihmh2pdnr2x.js",
  "/_next/static/media/a2ad9851afd9a4d8-s.p.0jgv4ivu1938h.woff2",
  "/_next/static/media/a9100e500b4d53d7-s.3zp59tjmmltci.woff2",
  "/_next/static/media/ac2c0ac0bffc7253-s.0pbuaq42ok1zw.woff2",
  "/_next/static/media/af20f594d26ec4fd-s.p.06674-1f_j6ex.woff2",
  "/_next/static/media/d0c0bfa28634aa91-s.p.3dq6enaul-s3b.woff2",
  "/_next/static/media/d37bb8e2e4309fd8-s.1wi009tmolxy6.woff2",
  "/_next/static/media/f595011b4d8c1509-s.p.0xw0t0hr1xcps.woff2",
  "/_next/static/media/fee12c237e4892b3-s.00dlb18bxbl69.woff2",
  "/audio/abg-tet/keyboard_en.mp3",
  "/audio/abg-tet/keyboard_he.mp3",
  "/audio/abg-tet/letters_en.mp3",
  "/audio/abg-tet/letters_he.mp3",
  "/audio/abg-tet/maze_en.mp3",
  "/audio/abg-tet/maze_he.mp3",
  "/audio/abg-tet/memory_en.mp3",
  "/audio/abg-tet/memory_he.mp3",
  "/audio/abg-tet/menu_en.mp3",
  "/audio/abg-tet/menu_he.mp3",
  "/audio/abg-tet/pics_en.mp3",
  "/audio/abg-tet/pics_he.mp3",
  "/audio/abg-tet/spelling_en.mp3",
  "/audio/abg-tet/spelling_he.mp3",
  "/audio/abg-tet/train_en.mp3",
  "/audio/abg-tet/train_he.mp3",
  "/audio/abg-tet/word_letter_en.mp3",
  "/audio/abg-tet/word_letter_he.mp3",
  "/audio/abg-tet/words_en.mp3",
  "/audio/abg-tet/words_he.mp3",
  "/audio/abg-tet/workbook_en.mp3",
  "/audio/abg-tet/workbook_he.mp3",
  "/fonts/Tinos-Bold.ttf",
  "/fonts/Tinos-Regular.ttf",
  "/icon.svg",
  "/images/abg-tet/keys/banner-lichtov.png",
  "/images/abg-tet/keys/banner-likro.png",
  "/images/abg-tet/keys/banner-litzboa.png",
  "/images/abg-tet/keys/yehuda-coloring.png",
  "/images/abg-tet/keys/yehuda-reading.png",
  "/images/abg-tet/keys/yehuda-writing.png",
  "/images/abg-tet/match-vocab/abba.webp",
  "/images/abg-tet/match-vocab/aryeh.webp",
  "/images/abg-tet/match-vocab/balon.webp",
  "/images/abg-tet/match-vocab/banana.webp",
  "/images/abg-tet/match-vocab/buba.webp",
  "/images/abg-tet/match-vocab/challah.webp",
  "/images/abg-tet/match-vocab/chalon.webp",
  "/images/abg-tet/match-vocab/chatul.webp",
  "/images/abg-tet/match-vocab/dag.webp",
  "/images/abg-tet/match-vocab/dov.webp",
  "/images/abg-tet/match-vocab/dvora.webp",
  "/images/abg-tet/match-vocab/gamal.webp",
  "/images/abg-tet/match-vocab/gezer.webp",
  "/images/abg-tet/match-vocab/glida.webp",
  "/images/abg-tet/match-vocab/har.webp",
  "/images/abg-tet/match-vocab/havdala.webp",
  "/images/abg-tet/match-vocab/hegeh.webp",
  "/images/abg-tet/match-vocab/oto.webp",
  "/images/abg-tet/match-vocab/vav.webp",
  "/images/abg-tet/match-vocab/vered.webp",
  "/images/abg-tet/match-vocab/vilon.webp",
  "/images/abg-tet/match-vocab/zachal.webp",
  "/images/abg-tet/match-vocab/zaken-v2.webp",
  "/images/abg-tet/match-vocab/zaken.webp",
  "/images/abg-tet/match-vocab/zebra-v2.webp",
  "/images/abg-tet/match-vocab/zebra.webp",
  "/images/abg-tet/prev-vocab/aryeh.webp",
  "/images/abg-tet/prev-vocab/balon.webp",
  "/images/abg-tet/prev-vocab/buba.webp",
  "/images/abg-tet/prev-vocab/chalav.webp",
  "/images/abg-tet/prev-vocab/challah.webp",
  "/images/abg-tet/prev-vocab/dag.webp",
  "/images/abg-tet/prev-vocab/degel.webp",
  "/images/abg-tet/prev-vocab/dvash.webp",
  "/images/abg-tet/prev-vocab/gav.webp",
  "/images/abg-tet/prev-vocab/geshem.webp",
  "/images/abg-tet/prev-vocab/glida.webp",
  "/images/abg-tet/prev-vocab/hagada.webp",
  "/images/abg-tet/prev-vocab/har.webp",
  "/images/abg-tet/prev-vocab/oto.webp",
  "/images/abg-tet/prev-vocab/vered.webp",
  "/images/abg-tet/prev-vocab/vilon.webp",
  "/images/abg-tet/prev-vocab/zachal.webp",
  "/images/abg-tet/prev-vocab/zvuv.webp",
  "/images/abg-tet/spelling/dag.webp",
  "/images/abg-tet/spelling/gag.webp",
  "/images/abg-tet/spelling/gav.webp",
  "/images/abg-tet/vocab/drop.png",
  "/images/abg-tet/vocab/peacock.png",
  "/images/abg-tet/vocab/phone.png",
  "/images/abg-tet/vocab/ring.png",
  "/images/abg-tet/vocab/tallit.png",
  "/images/abg-tet/vocab/toast.png",
  "/images/abg-tet/vocab/tov.png",
  "/images/abg-tet/vocab/tractor.png",
  "/images/abg-tet/workbook/page-03.webp",
  "/images/abg-tet/workbook/page-04.webp",
  "/images/abg-tet/workbook/page-05.webp",
  "/images/abg-tet/workbook/page-06.webp",
  "/images/abg-tet/workbook/page-07.webp",
  "/images/abg-tet/workbook/page-08.webp",
  "/images/abg-tet/workbook/page-09.webp",
  "/images/abg-tet/workbook/page-10.webp",
  "/images/abg-tet/workbook/page-11.webp",
  "/images/abg-tet/workbook/page-12.webp",
  "/images/abg-tet/workbook/page-13.webp",
  "/images/abg-tet/workbook/page-14.webp",
  "/images/app-icon-192.png",
  "/images/app-icon-512.png",
  "/images/app-icon-maskable-512.png",
  "/images/apple-touch-icon.png",
  "/images/gan-cover-bet.png",
  "/images/home-hero.jpg",
  "/images/logo-gan-en.png",
  "/images/student/mark-gan-v2.png",
  "/manifest.webmanifest",
  "/videos/tet-gan-final.mp4?v=3",
  "/videos/tet-gan-poster.jpg?v=3"
];
// PRECACHE-END
const PRECACHE_SET = new Set(PRECACHE_URLS);

function isTetPage(url) {
  return url.pathname === TET_PATH || url.pathname === TET_PATH.slice(0, -1) ||
    url.pathname === TET_PATH + "index.html";
}

function cleanResponse(response) {
  if (!response.redirected) return response;
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

async function fetchAndStore(cache, key, request) {
  const response = await fetch(request || key, { cache: "no-cache" });
  if (response && response.status === 200 && response.type === "basic") {
    const clean = cleanResponse(response);
    try {
      await cache.put(key, clean.clone());
    } catch (error) {
      console.warn("Offline cache could not store", key, error);
      throw error;
    }
    return clean;
  }
  return response;
}

let precaching = null;
function precache() {
  if (precaching) return precaching;
  precaching = (async () => {
    const cache = await caches.open(CACHE_NAME);
    const queue = PRECACHE_URLS.slice();
    const failed = [];
    async function worker() {
      while (queue.length) {
        const url = queue.shift();
        if (await cache.match(url)) continue;
        let saved = false;
        for (let attempt = 0; attempt < 2 && !saved; attempt++) {
          try {
            const response = await fetchAndStore(cache, url);
            saved = response.status === 200;
          } catch (error) {
            // Retry once; a later visit will retry any remaining files.
          }
        }
        if (!saved) failed.push(url);
      }
    }
    await Promise.all(Array.from({ length: 6 }, worker));
    if (failed.length) {
      throw new Error("Offline caching incomplete: " + failed.join(", "));
    }
  })().finally(() => {
    precaching = null;
  });
  return precaching;
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "TET_PRECACHE") {
    event.waitUntil(precache().catch((error) => console.warn(error)));
  }
});

async function rangeResponse(response, rangeHeader) {
  if (!rangeHeader || !response || response.status !== 200) return response;
  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
  if (!match || (!match[1] && !match[2])) return response;
  const buffer = await response.arrayBuffer();
  const size = buffer.byteLength;
  let start;
  let end;
  if (!match[1]) {
    const suffix = Number(match[2]);
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  }
  if (start >= size || start > end) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + size },
    });
  }
  const headers = new Headers(response.headers);
  headers.delete("Content-Encoding");
  headers.set("Content-Range", "bytes " + start + "-" + end + "/" + size);
  headers.set("Content-Length", String(end - start + 1));
  headers.set("Accept-Ranges", "bytes");
  return new Response(buffer.slice(start, end + 1), {
    status: 206,
    statusText: "Partial Content",
    headers,
  });
}

async function handle(event, key, immutable) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(key);
  const range = event.request.headers.get("range");

  if (cached) {
    return rangeResponse(cached, range);
  }

  try {
    const response = await fetchAndStore(cache, key);
    return rangeResponse(response, range);
  } catch (error) {
    const fallback = await cache.match(key);
    if (fallback) return rangeResponse(fallback, range);
    return Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/preview-segol-05" || url.pathname.startsWith("/preview-segol-05/")) return;

  if (isTetPage(url)) {
    event.respondWith(handle(event, TET_PATH, true));
    return;
  }

  const key = url.pathname + url.search;
  if (PRECACHE_SET.has(key)) {
    event.respondWith(handle(event, key, true));
    return;
  }

  // Cache additional same-origin lesson assets requested during use.
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/images/abg-tet/") ||
    url.pathname.startsWith("/audio/abg-tet/") ||
    url.pathname.startsWith("/fonts/") ||
    url.pathname === "/videos/tet-gan-final.mp4" ||
    url.pathname === "/videos/tet-gan-poster.jpg"
  ) {
    event.respondWith(handle(event, key, url.pathname.startsWith("/_next/static/")));
  }
});
