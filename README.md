# toss-openclaw

SvelteKit + Bun + remote Playwright(browserless) 기반으로 **토스 웹 차트 화면을 캡처하고 후속 분석 파이프라인을 붙이기 위한 스타터 프로젝트**.

## 목표

- browserless Docker 컨테이너에 원격으로 붙는 Playwright 실행
- 토스 차트 페이지 접속 및 특정 차트 영역 스크린샷 캡처
- SvelteKit UI에서 URL/selector를 조정하며 실험
- 향후 비전 모델 또는 규칙 기반 분석기 연결
- 주기 실행/알림/DB 적재로 확장 가능한 구조 확보

> 주의: 실제 운영 전에는 대상 서비스의 robots, 약관, 로그인 범위, 요청 빈도, 법적/정책적 제약을 먼저 확인하는 편이 안전합니다.

## 기술 스택

- SvelteKit 2
- Svelte 5
- Bun
- Playwright (remote browser connection)
- browserless/chromium Docker 이미지
- Adapter Node

## 빠른 시작

### 1) 환경 변수

```bash
cp .env.example .env
```

기본값으로도 로컬 개발은 가능하지만, 배포 시에는 토큰을 반드시 바꾸는 편이 좋습니다.

### 2) browserless 실행

```bash
bun run docker:browserless:up
```

기본 포트는 `3000`, 기본 토큰은 `local-dev-token` 입니다.

### 3) 앱 실행

```bash
bun install
bun run dev
```

### 4) 접속

- 앱: <http://localhost:5173>
- browserless: <http://localhost:3001>

## API

### `POST /api/capture`

요청 예시:

```json
{
	"url": "https://tossinvest.com",
	"selector": "canvas, [role='img'], svg",
	"waitForSelector": ""
}
```

응답:

- 캡처 메타데이터
- base64 PNG 이미지

### `POST /api/analyze`

현재는 **스캐폴드용 규칙 기반 응답**만 제공합니다.
다음 단계에서 OpenAI/Anthropic/Gemini 비전 모델을 연결하면 실제 차트 해석기로 확장할 수 있습니다.

## 디렉터리 구조

```text
src/
  lib/
    server/
      browserless.ts      # remote Playwright 연결
      env.ts              # 서버 환경값
      toss-capture.ts     # 캡처/분석 서버 로직
    types/
      toss.ts             # 요청/응답 타입
  routes/
    api/
      analyze/+server.ts  # 분석 API
      capture/+server.ts  # 캡처 API
    +page.server.ts
    +page.svelte          # 실험용 대시보드
```

## 다음 우선순위

1. 토스 실제 대상 URL/DOM 셀렉터 확정
2. 로그인 필요 여부와 세션 전략 결정
3. 차트 요소 안정 셀렉터 확보
4. 캡처 결과 저장소(S3, local, DB) 선택
5. 비전 모델 분석기 연결
6. 스케줄러/알림(Discord, Telegram 등) 연동

## 참고

- browserless: <https://www.browserless.io/>
- Playwright docs: <https://playwright.dev/>
- SvelteKit docs: <https://svelte.dev/docs/kit>
eKit docs: <https://svelte.dev/docs/kit>
