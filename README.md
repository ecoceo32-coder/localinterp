# LOCAL INTERP (로컬인터프) — Phase 1 웹사이트

해외 현지 통역 매칭 서비스 로컬인터프의 Phase 1 공식 홈페이지입니다.
운영사: 글로벌씨엔에스 (대표 정주필, 사업자등록번호 211-08-02448)

- 라이브: https://localinterp.com/ (커스텀 도메인, 가비아 등록·DNS → GitHub Pages)
- 이전 주소: https://ecoceo32-coder.github.io/localinterp/ (GitHub Pages가 localinterp.com으로 리디렉션)
- 저장소: ecoceo32-coder/localinterp (GitHub Pages, `main` 브랜치 루트 배포, `CNAME` = localinterp.com)

## 페이지

| 파일 | 내용 |
|---|---|
| `index.html` | 홈 — 히어로, 거점 도시 18곳, 서비스 4종, 진행 5단계, 요금(Phase 1·2), 통역사 등록 배너, 기업 통역 의뢰 폼, FAQ 10문항 |
| `register.html` | 통역사 무료 등록 — 창립 멤버 혜택, 등록 폼 |
| `thanks.html` | 접수 완료 (`?type=request` / `?type=register`) |
| `privacy.html` | 개인정보처리방침 |
| `terms.html` | 이용약관 |

## 폼 (Formspree)

| 폼 | 엔드포인트 | 알림 |
|---|---|---|
| 로컬인터프 기업 통역 의뢰 | `https://formspree.io/f/xdezepwl` | 계정 메일 (별칭 → ecoceo32@gmail.com) |
| 로컬인터프 통역사 무료 등록 | `https://formspree.io/f/xaejelpp` | 위와 같음 |

- 두 엔드포인트는 공개 값이며 `assets/main.js`의 `FS_REQUEST` / `FS_REGISTER`에 있습니다.
- 제출은 `fetch` POST + `Accept: application/json`으로 보내고, 성공하면 `thanks.html?type=...`로 이동합니다. 실패하면 폼 아래에 오류 문구를 보여 주고 다시 누를 수 있게 둡니다.
- 계정 정보(이메일·비밀번호)는 저장소에 적지 않습니다. 금고의 `FORMSPREE_LOCALINTERP_PASSWORD` 참고.

## 다국어 (KO / EN)

- 모든 번역문은 `assets/i18n.js`의 `EN` 사전에 있고, HTML에는 한국어 원문이 들어 있습니다.
- 상단 `KO / EN` 토글로 바뀌며, 선택은 `localStorage`에 저장되고 `?lang=en`으로도 진입할 수 있습니다.
- `data-i18n`, `data-i18n-html`, `data-i18n-aria` 속성이 번역 대상입니다.

## SEO·GEO

- `sitemap.xml`, `robots.txt`, `llms.txt`
- JSON-LD: `Organization`, `WebSite`, `Service`, `FAQPage`(홈 10문항), `BreadcrumbList`
- OG 이미지: `assets/og-image.png`, 파비콘: `assets/favicon.svg`

## 로컬 검사

```bash
python3 _tools/check_static.py   # 키 사전·JSON-LD·링크·이모지·필수 파일 검사
python3 _tools/make_assets.py    # OG 이미지·파비콘 재생성
```

`_tools/preview.html`은 반응형 확인용 하네스입니다(`noindex`). `?w=390&h=844&y=0`처럼 폭·높이·스크롤 위치를 지정해 해당 폭의 뷰포트를 iframe으로 렌더링합니다.

## 배포 이력

- 2026-12-12: 최초 배포(커밋 ec4d745) 후 의뢰 섹션 레이아웃, 단위 간격, EN 접근성 라벨, 현지 시각 카드 다국어 순으로 수정·재배포
- 라이브 검증: 5개 페이지·정적 자산 HTTP 200, JSON-LD 파싱 정상, Formspree 두 폼 실제 제출 → 알림 메일 수신 확인(테스트 제출은 대시보드에서 삭제)
- 2026-12-12 09:40: 가비아 등록 완료(localinterp.com, 만료 2027-12-12) → 09:44 DNS 레코드 저장(A 4개·www CNAME) → 09:45 전파 확인. `https://localinterp.com`로 서비스 전환(커밋 1a5186b). HTTPS 인증서는 GitHub Pages 자동 발급 대기

## 도메인 (2026-12-12 연결)

- 가비아 등록 `localinterp.com` → GitHub Pages
  - `@` A: `185.199.108.153` · `185.199.109.153` · `185.199.110.153` · `185.199.111.153`
  - `www` CNAME: `ecoceo32-coder.github.io.`
- 저장소 `CNAME` 파일 = `localinterp.com`, Pages 커스텀 도메인 + Enforce HTTPS
- canonical·og:url·og:image·JSON-LD·sitemap·robots·llms의 모든 URL은 `https://localinterp.com` 기준
