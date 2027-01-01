# LOCAL INTERPRETER (로컬인터프) — 공식 홈페이지

해외 현지 통역 매칭 서비스 로컬인터프의 공식 홈페이지입니다.
운영사: 글로벌씨엔에스 (대표 정주필, 사업자등록번호 211-08-02448)

- 라이브: https://localinterp.com/ (커스텀 도메인, 가비아 등록·DNS → GitHub Pages)
- 이전 주소: https://ecoceo32-coder.github.io/localinterp/ (GitHub Pages가 localinterp.com으로 리디렉션)
- 저장소: ecoceo32-coder/localinterp (GitHub Pages, `main` 브랜치 루트 배포, `CNAME` = localinterp.com)

## 페이지

| 파일 | 내용 |
|---|---|
| `index.html` | 홈 — 히어로, 거점 도시 18곳, 서비스 4종, 진행 5단계, 요금(기본 3시간·추가 1시간 요금제·후보 3인 3단계), 통역사 등록 배너, 기업 통역 의뢰 폼, FAQ 10문항 |
| `roster.html` | 통역사 현황 — 국가·도시별 공개 명단(248명·27개국), 국가 탭·도시·언어 필터, 국가별 가이드, FAQ. 2026-12-15 공개 전환 |
| `register.html` | 통역사 무료 등록 — 창립 멤버 혜택, 등록 폼 |
| `thanks.html` | 접수 완료 (`?type=request` / `?type=register`) |
| `privacy.html` | 개인정보처리방침 |
| `terms.html` | 이용약관 |

## 폼 (Google Apps Script 통합 접수)

| 폼 | 사이트 키 | 관리자 알림 | 신청자 확인 메일 |
|---|---|---|---|
| 로컬인터프 기업 통역 의뢰 | `localinterp` | info@localinterp.com (cc ecoceo32@gmail.com) | 의뢰자용 — 견적·통역사 매칭 안내 |
| 로컬인터프 통역사 무료 등록 | `localinterp-register` | info@localinterp.com (cc ecoceo32@gmail.com) | 통역사 등록 안내 (명의 `LOCAL INTERPRETER (로컬인터프) · 글로벌씨엔에스`) |

- 두 폼 모두 `assets/intake.js`가 공용 웹앱 `홈페이지 통합 접수 웹앱`(서버 코드 사본 `work/form-intake/Code.gs`)으로 JSON POST 한다. 2026-12-14에 FormSubmit에서 전환했다.
- 사이트 키에 따라 명의·알림 주소·확인 메일 문구가 갈린다. 옛 페이지(캐시)가 `localinterp` + form `통역사 등록`으로 보내도 서버가 `localinterp-register`로 돌려 받는다.
- 통역사 등록 확인 메일 문구: 등록 신청이 접수되었다는 안내, 내부 인력 DB 검토 후 맞는 현지 통역·전시 프로젝트가 있을 때 info@localinterp.com으로 개별 연락, 등록만으로 배정·보수가 확정·보장되지 않는다는 안내, 문의는 이메일로만 받는다는 안내. 전화번호·이모지는 넣지 않는다.
- 접수 내용은 구글 시트 `홈페이지_통합_접수_DB`에 1줄씩 쌓이고, 같은 내용의 10분 내 재전송은 중복으로 걸러진다. 허니팟에 값이 차면 조용히 버린다.
- 제출에 성공하면 `thanks.html?type=request|register`로 이동한다.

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

- 2027-01-01: 푸터의 `CNS | GLOBAL TRANS`(글로벌번역) 로고·`footer-partner` 래퍼와 CSS 제거(21개 HTML). 상단 `CNS | LOCAL INTERPRETER` 로고·푸터 링크·사업자 정보·히어로 문구는 유지.
- 2026-12-24: Global CNS 패밀리 CI 보정본 적용 — `CNS | LOCAL INTERPRETER` 헤더·푸터 로고를 글자 속공간 매트 제거·`COMMUNICATION & SERVICE` 선명한 흰색 보정본으로 교체, 히어로 하단·푸터의 흰 박스 구 `글로벌번역 Global Translation` 로고를 `CNS | GLOBAL TRANS` 다크 투명 락업으로 교체(14개 HTML), CSS·이미지 `?v=20261224k` 캐시 버스팅.
- 2026-12-24: 요금제 개편 — 크레딧·패스 예정 카드 삭제, 「기본 3시간 · 추가 1시간 요금제」와 후보 3인 3단계(견적 신청 → 후보 3인 제안 → 선택·확정) 안내로 교체. register.html에 통화 단위·기본 3시간 희망 요금·추가 1시간당 희망 요금 필드 추가, roster.html 상단·FAQ에 동일 요금 기준 안내.
- 2026-12-15: 통역사 현황 공개 전환 — DB 104명(21개국·47개 도시·21개 언어) 반영, 국가 탭·도시·언어 필터 가독성 개선, `robots` index/follow, 메뉴·푸터·sitemap·llms.txt 링크 복원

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
- 브랜드: Global CNS 패밀리 CI — 헤더·푸터 `CNS | LOCAL INTERPRETER` 락업(`assets/img/cns_local_interpreter_dark.png`), 히어로 하단 `CNS | GLOBAL TRANS` 락업(`assets/img/cns_global_trans_dark.png`, 다크 배경용 투명 PNG)을 결합(푸터 로고는 2027-01-01 제거). 2026-12-24 구 글로벌번역 화이트박스 로고 교체.
- 이미지: `assets/img/exhibition-*`(전시 부스), `headset-*`(원격 통역), `meeting-*`(비즈니스 미팅). 각각 JPEG+WebP 640/1000/1298(1600) 3종. OG는 `assets/img/og-localinterp.jpg`.
- 홈 섹션: 히어로(4:3 비주얼 + 현지 시각 카드 + 3장 자동 전환) → 지표 → 현장(파노라마+2카드) → 서비스 → 거점 → 진행 → 요금 → 블로그 → 등록 밴드 → 의뢰 폼 → FAQ.
- 블로그: `blog/index.html` + 실무 아티클 3편. 각 글에 `BlogPosting`·`FAQPage`·`BreadcrumbList` JSON-LD, 표, 체크리스트, 영문 요약. 내비게이션 `블로그`(EN `Blog`).
- 검사기(`_tools/check_static.py`)가 블로그 페이지까지 포함하며, 내부 링크는 페이지 위치 기준 상대경로로 해석합니다.
- 스크린샷: `LD_LIBRARY_PATH=/workspace/scratch/chromelibs/usr/lib/x86_64-linux-gnu python3 _tools/shoot.py <출력폴더>` (Playwright, 로컬 서버 자동 기동).
- 라이브: HTTP 200 확인(홈·블로그 목록·글 3편·register·자산). HTTPS 인증서는 10:15 기준 GitHub Pages 자동 발급 대기(`https_certificate: null`), 도메인 DNS는 정상.
