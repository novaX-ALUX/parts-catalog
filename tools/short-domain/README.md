# 짧은 주소 — https://novaxalux.pages.dev

2026-12-04 이사님 "페이지주소 너무어려운데 무료도메인찾아서 직접연결해봐".

- **무엇:** Cloudflare Pages 무료 주소 `novaxalux.pages.dev` 가 카탈로그 정본(GitHub Pages `https://novax-alux.github.io/parts-catalog/`)을 그대로 비춰 보여 준다(`site/_worker.js`). 사이트를 두 벌로 빌드하지 않는다 — 카탈로그를 고쳐 GitHub Pages 에 올리면 짧은 주소에도 그대로 나온다(가장자리 저장 10 분).
- **왜 이 이름:** `novax.pages.dev` 는 남의 게임 사이트(12-04 확인) · `page.dev` 는 남의 도메인 → GitHub 조직 이름에서 '-' 를 뺀 `novaxalux`(12-04 이사님 "- 이거빼자"). 처음 만든 `novax-alux.pages.dev` 는 같은 날 지움.
- **계정:** Cloudflare 계정·열쇠 = `D:\1_Work\1_project\0_env\.env` 의 `CF_ACCOUNT_ID` · `CF_API_TOKEN`(값은 출력·커밋하지 않음). 우리 도메인은 Cloudflare 에 없다(zones 0).
- **고친 뒤 다시 올리기:** `python tools/short-domain/deploy.py` — Cloudflare API 직접(white 에서 `npx wrangler` 는 npm 임시 폴더 지우기에서 멈춤 · 12-04). 연결기(`_worker.js`)를 바꿀 때만. 카탈로그 내용은 다시 올릴 것 없음.
- **확인:** `https://novaxalux.pages.dev/` 첫 화면 · `/fc/af-h7-nano-v2/` · `/update/` 가 200, 그림 해시가 GitHub Pages 와 같은지.
