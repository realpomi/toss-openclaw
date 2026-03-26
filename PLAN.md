# toss-openclaw 작업계획서

## 1. 목표 정의

토스 웹 페이지에서 관심 종목 또는 지표 페이지에 접속한 뒤,
차트 영역을 캡처하고 분석 가능한 형태로 파이프라인을 구성한다.

초기 목표는 다음 세 가지다.

1. Playwright + browserless 원격 실행 환경 안정화
2. 대상 화면 캡처 자동화
3. 캡처 결과를 후속 분석기로 넘길 수 있는 API/UI 구조 마련

---

## 2. 아키텍처 초안

### 프런트엔드

- SvelteKit 기반 대시보드
- 대상 URL, selector, 대기 selector, 분석 메모 입력
- 캡처 이미지와 분석 결과 미리보기

### 백엔드

- SvelteKit server routes 사용
- `/api/capture`: browserless 원격 크롬 접속 → 차트 캡처
- `/api/analyze`: 캡처 후 분석기 호출

### 브라우저 실행 계층

- browserless/chromium Docker 컨테이너
- Playwright는 리모트 WebSocket endpoint에 연결
- 앱 서버와 브라우저 실행 계층 분리

### 향후 확장

- 종목 프리셋 저장
- 주기적 배치 실행
- 캡처 히스토리 저장
- Discord/Telegram 알림 전송
- 비전 모델 기반 패턴 분석

---

## 3. 작업 단계

### Phase 1 — 환경 구성

- [x] Bun + SvelteKit 프로젝트 생성
- [x] Playwright 추가
- [x] Node adapter 적용
- [x] browserless Docker Compose 추가 (호스트 포트 3001)
- [x] 환경변수 예제 추가

### Phase 2 — 캡처 파이프라인

- [x] browserless 원격 연결 모듈 작성
- [x] 기본 캡처 API 작성
- [x] 테스트용 대시보드 작성
- [ ] Toss 실제 종목 페이지 selector 검증
- [ ] 로그인/쿠키 전략 필요 여부 검토

### Phase 3 — 분석 파이프라인

- [x] 분석 API 뼈대 작성
- [ ] 이미지 분석 모델 연결
- [ ] 분석 결과 schema 고정
- [ ] 결과 저장 전략 수립

### Phase 4 — 운영 자동화

- [ ] 스케줄링
- [ ] 알림 채널 연결
- [ ] 실패 재시도/로깅
- [ ] rate limiting / robots / policy 체크

---

## 4. 리스크

### 기술 리스크

- 토스 차트 DOM 구조 변경 가능성
- 캔버스 렌더링 구조로 selector 고정이 어려울 수 있음
- 로그인 필요 페이지면 세션 관리가 추가로 필요함
- 브라우저리스 연결 실패 시 재시도 정책 필요

### 정책/운영 리스크

- 대상 서비스 약관 및 접근 정책 확인 필요
- 요청 빈도 과다 시 차단 위험
- 투자 분석 자동화는 오탐/과신 리스크 큼

---

## 5. 바로 다음 액션

1. 실제 캡처 대상 Toss URL 목록 정리
2. 차트가 존재하는 selector 후보 수집
3. 로그인 필요 여부 판단
4. Vision 모델 붙일지, 룰 기반 분석부터 갈지 결정
5. 저장/알림까지 포함한 MVP 범위 확정

---

## 6. MVP 정의

MVP 완료 기준:

- 입력한 Toss URL에 Playwright가 접속한다.
- 차트 영역을 안정적으로 캡처한다.
- 캡처 이미지를 UI에서 확인할 수 있다.
- 분석 결과를 JSON schema로 반환한다.
- 실패 시 원인(접속/selector/timeout)을 명확히 보여준다.
