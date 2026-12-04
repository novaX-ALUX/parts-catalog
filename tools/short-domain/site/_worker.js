// novax-alux.pages.dev — 카탈로그 짧은 주소(2026-12-04 이사님 "페이지주소 너무어려운데 무료도메인찾아서 직접연결해봐").
// 사이트 정본은 GitHub Pages(https://novax-alux.github.io/parts-catalog/) 하나 — 여기서는 그 내용을 그대로 비춰 준다(두 벌로 빌드하지 않음).
//   짧은 주소의 /x  → 원본 /parts-catalog/x · 원본이 이미 /parts-catalog/... 로 거는 링크·그림도 그대로 통과
//   원본이 다른 곳으로 넘기면(301 등) 넘길 주소의 앞부분을 짧은 주소로 바꿔 준다
const ORIGIN = 'https://novax-alux.github.io';
const BASE = '/parts-catalog';
const PASS = ['accept', 'accept-language', 'range', 'if-none-match', 'if-modified-since', 'user-agent'];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    let path = url.pathname;
    if (path !== BASE && !path.startsWith(BASE + '/')) path = BASE + path;
    const headers = new Headers();
    for (const k of PASS) { const v = request.headers.get(k); if (v) headers.set(k, v); }
    const res = await fetch(ORIGIN + path + url.search, {
      method: request.method, headers, redirect: 'manual', cf: { cacheEverything: true, cacheTtl: 600 },
    });
    const out = new Headers(res.headers);
    const loc = out.get('location');
    if (loc) out.set('location', loc.replace(ORIGIN, url.origin));
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: out });
  },
};
