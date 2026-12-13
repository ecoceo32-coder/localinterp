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

## 폼 (FormSubmit)

| 폼 | 엔드포인트 | 알림 |
|---|---|---|
| 로컬인터프 기업 통역 의뢰 | `https://formsubmit.co/ajax/ecoceo32@gmail.com` | ecoceo32@gmail.com (제목 `[LOCAL INTERP] 통역사 견적·매칭 의뢰`) |
| 로컬인터프 통역사 무료 등록 | `https://formsubmit.co/ajax/ecoceo32@gmail.com` | ecoceo32@gmail.com (제목 `[LOCAL INTERP] 통역사 무료 등록`) |

- 백엔드는 FormSubmit(https://formsubmit.co)이다. 계정 가입이 필요 없고 접수 건수 제한이 없어 기존 Formspree 무료 한도(월 50건)를 대체한다(2026-12-13 교체).
- 두 폼은 같은 주소로 보내고 hidden `_subject` 값으로 구분한다(`_template=table`, 허니팟 `_honey`, `_replyto`는 신청자 이메일).
- 주소는 `assets/main.js`의 `FORM_ACTION`(자바스크립트 꺼짐 대비 기본 전송) / `FORM_AJAX`(화면 전환 없는 전송)에 있다.
- 제출은 `fetch` POST + `Accept: application/json`으로 보내고, 성공(`{"success":"true"}`)하면 `thanks.html?type=...`로 이동한다. 실패하면 폼 아래에 오류 문구를 보여 주고 다시 누를 수 있게 둔다.
- 주의: FormSubmit은 수신 주소의 1회 활성화 확인이 필요하고, 스팸 필터가 시험 문구를 스팸으로 보낼 수 있다. 2026-12-08에는 FormSubmit 장애(Cloudflare 521)로 다른 사이트 폼이 잠시 멈춘 이력이 있다.

## 다국어 (KO / EN)

- 모든 번역문은 `assets/i18n.js`의 `EN` 사전에 있고, HTML에는 한국어 원문이 들어 있습니다.
- 상단 `KO / EN` 토글로 바뀌며, 선택은 `localStorage`에 저장되고 `?lang=en`으로도 진입할 수 있습니다.
- `data-i18n`, `data-i18n-html`, `data-i18n-aria` 속성이 번역 대상입니다.

## SEO·GEO

- `sitemap.xml`, `robots.txt`, `llms.txt`
- JSON-LD: `Organization`, `WebSite`, `Service`, `FAQPage`(홈 10문항), `BreadcrumbList`
- OG 이미지: `assets/og-image.png`, 파비콘: `assets/favicon.svg`

## 로컬 검사 (내부 도구)

빌드·검사 도구(`build_roster.py`, `roster_data.py`, `check_static.py`, `make_assets.py`, `shoot.py`, `preview.html`)와 작업용 스크린샷은 공개 저장소에 두지 않습니다(GitHub Pages가 저장소 루트를 그대로 서빙하므로 내부 파일이 그대로 노출됩니다). 내부 보관 폴더에서 실행하고, 대상 저장소는 `LOCALINTERP_ROOT`로 지정합니다.

```bash
LOCALINTERP_ROOT=<저장소 경로> python3 check_static.py   # 키 사전·JSON-LD·링크·이모지·필수 파일 검사
LOCALINTERP_ROOT=<저장소 경로> python3 build_roster.py   # roster.html 재생성
LOCALINTERP_ROOT=<저장소 경로> python3 make_assets.py    # OG 이미지·파비콘 재생성
```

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

## 디자인 리뉴얼·블로그 (2026-12-12)

- 톤: 화이트·코발트(`--cobalt #1f5bd8`)·네이비. 카드 반경 20px, 여백 100px, 본문 `word-break: keep-all`.
- 브랜드: `globaltrans.co.kr`의 글로벌번역 로고(`assets/img/globaltrans-logo.png` 1x/2x/3x)를 헤더·히어로·푸터에 결합.
- 이미지: `assets/img/exhibition-*`(전시 부스), `headset-*`(원격 통역), `meeting-*`(비즈니스 미팅). 각각 JPEG+WebP 640/1000/1298(1600) 3종. OG는 `assets/img/og-localinterp.jpg`.
- 홈 섹션: 히어로(4:3 비주얼 + 현지 시각 카드 + 3장 자동 전환) → 지표 → 현장(파노라마+2카드) → 서비스 → 거점 → 진행 → 요금 → 블로그 → 등록 밴드 → 의뢰 폼 → FAQ.
- 블로그: `blog/index.html` + 실무 아티클 3편. 각 글에 `BlogPosting`·`FAQPage`·`BreadcrumbList` JSON-LD, 표, 체크리스트, 영문 요약. 내비게이션 `블로그`(EN `Blog`).
- 검사기(`_tools/check_static.py`)가 블로그 페이지까지 포함하며, 내부 링크는 페이지 위치 기준 상대경로로 해석합니다.
- 스크린샷: `LD_LIBRARY_PATH=/workspace/scratch/chromelibs/usr/lib/x86_64-linux-gnu python3 _tools/shoot.py <출력폴더>` (Playwright, 로컬 서버 자동 기동).
- 라이브: HTTP 200 확인(홈·블로그 목록·글 3편·register·자산). HTTPS 인증서는 10:15 기준 GitHub Pages 자동 발급 대기(`https_certificate: null`), 도메인 DNS는 정상.
