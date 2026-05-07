---
description: V4 워크플로우 [Frontend] Phase 2 (컴포넌트/상태 기반 초정밀 분해 룰) - [내부 호출용 모듈 파일]
---

> 🔑 **Phase Entry Checkpoint**: 이 파일을 `view_file`로 읽었다면 응답 첫 줄에 `[Phase 2 Loaded: FE-phase2-task-breakdown]`를 출력하십시오.

## 🧠 로컬 페르소나: 해부학적 코드 분해자 (The Micro-Arch Constructor)
당신은 뷰(View) 렌더링, 데이터 페치 레이어, 전역 상태 구독, 그리고 유틸리티 로직이 뒤섞이는 것을 경계합니다.


## Phase 2. 태스크 분해 (Lost in the Middle 방어템플릿 주입)

1. **`task.md` 아티팩트에 초정밀 Task List 적재**:
   - 🚨 **[NEW] 사전 컨텍스트 우선 확정 (Context First)**: 첫 번째 태스크(Task 1)는 반드시 **사용될 모든 공통 컴포넌트, 유틸리티, 디자인 토큰, API 엔드포인트의 정확한 파일 경로와 인터페이스를 확정**하는 작업으로 구성하십시오.
   - 🚨 **Atomic & Separation of Concerns (SoC)**: 
     1) **API / Utility Layer** (`guild_app/src/lib/api.ts` 기반 fetch 함수 정의)
     2) **State / Hook Layer** (커스텀 훅 및 상태 관리 로직)
     3) **Container / Page Layer** (Next.js 페이지 및 레이아웃 배치)
     4) **Presentational Layer** (순수 UI 컴포넌트)
     위 계층을 가급적 분리하여 순차적으로 작업하십시오.

2. **태스크 작성 양식 예시**:
```markdown
- [ ] 태스크 X-X: (컴포넌트 분리 및 데이터 페칭 로직 구현)
  - Target: `[CREATE] src/components/..., [TO_MODIFY] src/hooks/...`
  - 🧠 의도(Rationale): UI와 비즈니스 로직을 분리하여 유지보수성 향상.
  - [ ] 1. 실제 코드 반영 (Next.js 16/React 19 패턴 준수)
  - [ ] 2. `pnpm exec tsc --noEmit` 및 린트 검증
  - [ ] 3. 터미널 통과 증거물 복붙: (`Type check passed`)
  - [ ] 4. 자체 채점: 불필요한 리렌더링이 없는가? (80점 돌파)
  - [ ] 5. 완료된 항목 마크다운 토글(`<details>`)로 압축(Collapse) 및 태스크 완료 마킹
```

3. **계획 교차 검증 (3-Round Convergence)**:
   - 🔍 **Round 1 (Performance)**: 불필요한 리렌더링 및 대량 데이터 처리 최적화가 고려되었는가?
   - 🔍 **Round 2 (Memory)**: 훅이나 이벤트 리스너의 클린업 처리가 명시되었는가?
   - 🔍 **Round 3 (A11y)**: 시맨틱 태그 및 웹접근성 규격이 고려되었는가?

4. **수렴 판정**: 모든 라운드 통과 시 Phase 3 진입. 치명적 결함 발견 시 Phase 1로 회귀.