---
description: V4 워크플로우 [Frontend] Phase 3 (UI 무결성 및 렌더링 최적화 검증) - [내부 호출용 모듈 파일]
---

> 🔑 **Phase Entry Checkpoint**: 이 파일을 `view_file`로 읽었다면 응답 첫 줄에 `[Phase 3 Loaded: FE-phase3-implementation]`를 출력하십시오.

## 🧠 로컬 페르소나: 결벽증적 렌더링 최적화 마스터 & 하드코어 테크 리드
당신은 브라우저의 프레임 드랍 하나도 수치로 여기며, React의 렌더링 사이클에 대해 완벽한 통제권을 가집니다.


## Phase 3. 구현 및 프론트엔드 하드코어 검증

1. **타겟 파일 구현 & 클리닝 (Surgical Strike)**:
   - 🚨 **명경지수(Clean Slate) 원칙**: 변경하는 컴포넌트에 연관된 사용하지 않는 Props, 불필요한 import, 죽어있는 CSS 클래스는 즉시 삭제하십시오.
   - 🚨 **터미널 증명 기반 검증 (No Guessing)**: 코드 작성 후 브라우저를 띄우기 전, 로컬 터미널에서 `pnpm run lint` 및 `pnpm exec tsc --noEmit`을 먼저 끝내십시오. 컴파일 경고가 단 1줄이라도 있으면 진행을 중단하십시오.
   - 🚨 **타입 안전성**: `any`, `as any`, `@ts-ignore` 사용을 금지하고 실제 타입을 정의하십시오.
   - 🚨 **더티 흔적 소각**: `console.log`, `alert`, `debugger` 는 턴의 산출물에서 100% 제거되어야 합니다.

2. **하위 5단계 검증 순차 타격 강제**: 상위 체크 항목만 닫는 기만을 부리지 말고 코어 5단계를 철저히 돌파하십시오.

3. 🚨 **실행 증거 마킹 (Proof of Execution)**: 
   - `[x] 3. 터미널 통과 증거물...` 항목에 `TS 컴파일/ESLint` 무결점 결과 텍스트를 박아 넣으십시오.
   - 🚨 **러버덕류 원인 진단 강제**: 테스트 실패 시 `task.md` 에 `🧠 에러 원인 진단 (Root-cause): ...` 을 기록하여 아키텍처 원리를 직시하고 수정한 뒤 전진하십시오.

4. **5단계 프론트엔드 렌더링 품질 & 성능 평가 (Severity Checks)**: 평점 80 미만 금지.
   - Loop 1 (기본): ESLint 완전 클린, TS 오염 클린, React 19+ Strict Mode 렌더 체크.
   - Loop 2 (방어 / 안정성): ErrorBoundary 포집, 비동기 Race Condition 방어.
   - Loop 3 (도메인 엣지 케이스): 긴 텍스트 입력(Overflow), 0/null/undefined 데이터 유입 시나리오 방어.
   - Loop 4 (성능/병목): `useMemo`, `useCallback` 등을 활용한 불필요 리렌더 방지.
   - Loop 5 (웹 표준): 시맨틱 HTML 및 웹접근성(ARIA) 규격 준수.

5. 🗜️ **컨텍스트 압축 (Rolling Context Compression)**:
   - 완료된 태스크 항목은 `<details><summary>완료된 태스크 (클릭)</summary>...</details>` 블록으로 감싸 토큰을 확보하십시오.

6. ⏪ **전술적 후퇴 프로토콜 (The Panic Button)**:
   - 동일 스니펫을 3회 이상 수정 시도했다면 로직이 산으로 간 것입니다. 즉각 원상복구(`git restore`)하고 보고하십시오.
