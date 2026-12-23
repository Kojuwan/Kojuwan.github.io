# 고주완 포트폴리오 사이트 (GitHub Pages)

이 폴더는 포트폴리오 사이트 편집기에서 내보낸 정적 사이트다. 주소는 https://kojuwan.github.io (저장소: Kojuwan/Kojuwan.github.io, 브랜치 main, 루트에서 배포).

## 구조
- `site-data.js` — 사이트의 모든 글자와 파일 경로. 내용 수정은 거의 전부 여기서 한다. `window.SITE_DATA = { ... };` 형태의 JSON.
- `assets/` — 이미지·영상·PDF·로고·아이콘. 원래 파일 이름 그대로.
- `projects/workN/`, `projects/workN-M/` — Works 카드를 누르면 뜨는 프로젝트 페이지(프로젝트 페이지 편집기에서 내보낸 결과물). 묶음 카드는 -1, -2 …
- `fonts/` — 페이퍼로지 글꼴.
- `index.html` — 화면과 동작 코드. 사용자가 명시적으로 요청하지 않으면 고치지 않는다.
- `admin/index.html` — 관리자용 방문자 통계 페이지(GoatCounter, kojuwan.goatcounter.com). 집계 코드는 `index.html` 맨 끝의 `data-goatcounter` 줄이다. 사이트를 새로 내보내 덮어써도 둘 다 남겨 둔다. API 키는 절대 파일에 적지 않는다.
- `.nojekyll` — 지우지 않는다.

## 수정 규칙
- 글자 수정: `site-data.js`에서 해당 값만 바꾼다. 줄바꿈은 `\n`, 따옴표는 `\"`. 쉼표·중괄호 등 JSON 문법이 깨지지 않게 하고, 수정 후 `node -e "global.window={};require('./site-data.js');console.log('ok')"`로 문법을 확인한다.
- 파일 교체: 새 파일을 `assets/`에 넣고 `site-data.js`의 경로를 바꾼다. 같은 이름으로 덮어쓰는 경우 경로는 그대로 둔다. 더 이상 쓰지 않는 예전 파일은 사용자에게 물어본 뒤 지운다.
- 파일 크기: GitHub는 100MB 넘는 파일을 받지 않는다. 50MB가 넘는 영상은 올리기 전에 사용자에게 알리고, 가능하면 ffmpeg로 압축하자고 제안한다.
- 프로젝트 페이지 교체: 사용자가 준 ZIP을 풀어 해당 `projects/workN` 폴더 안을 통째로 교체한다(`_editor` 폴더는 제외).
- Works 카드·Timeline 항목 추가: `works.items`, `timeline.items`에서 기존 항목을 복사해 붙이고 `id`를 겹치지 않는 새 값으로 바꾼다.
- 디자인·레이아웃은 바꾸지 않는다. 디자인 변경 요청이 오면 먼저 어떤 값(`site-data.js` 안의 설정)으로 가능한지 설명한다.

## 확인과 배포
- 수정 후 `python -m http.server 8000`(또는 `npx serve`)으로 띄워 바뀐 부분이 보이는지 확인할 수 있으면 확인한다.
- 사용자가 "올려줘/배포해줘"라고 하면: 변경 내용을 한국어로 요약한 커밋 메시지로 commit 후 `git push`. 푸시 뒤 몇 분 안에 https://kojuwan.github.io 에 반영된다고 알려준다.
- 답변은 한국어로, 디자이너가 이해하기 쉬운 말로 한다.
