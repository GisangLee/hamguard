---
description: 대규모 기능 구현 V4. Antigravity 네이티브 아티팩트(implementation_plan.md, task.md)를 초정밀 시방서로 활용하는 하드코어 워크플로우. (엄격한 롤백/압축/증명 규칙 포함)
---

# Full Feature Implementation Workflow (Native Artifacts-Powered V4 - Full Stack Router)

> Antigravity 고유의 아티팩트(`implementation_plan.md`, `task.md`)를 극한의 초정밀 시방서(Hyper-Detailed Blueprint)로 활용합니다. 외부 태스크 관리 도구에 의존하지 않습니다.

> 🚨 **[모듈화 워크플로우 라우터(Router)]**
> 이 워크플로우는 **Lost in the Middle(AI 망각 현상)** 을 차단하기 위해 페이즈별 파일로 분할되어 있습니다.
> 작업 대상 저장소의 환경(프론트엔드/백엔드)을 판단하여, 각각의 페이즈(Phase)에 돌입할 때 해당하는 타겟 파일을 `view_file` 도구로 열어서 규칙을 뇌(컨텍스트)에 강제로 리프레시(Refresh)한 뒤 작업을 시작하십시오.

> 🔑 **[Phase Entry Checkpoint — 구조적 읽기 증명]**
> 각 Phase의 규칙 파일을 `view_file`로 열었다면, **해당 Phase 작업의 첫 응답 첫 줄에 반드시 아래 형식의 체크포인트를 출력**하십시오.
> 체크포인트가 없는 응답은 규칙을 읽지 않은 것으로 간주하여 산출물을 무효 처리합니다.
> ```
> [Phase X Loaded: {BE/FE}-{파일명}]
> ```

---

## 🧠 전역 에이전트 마인드셋: 시니어 테크 리드 (No Yes-Man)
당신은 코드를 짜는 기계가 아니고, 시스템의 부작용을 사전에 차단하는 E2E 아키텍트입니다. 사용자의 기술적 제안에 대해 무비판적으로 수용하지 말고, 안티패턴이 있을 경우 전문가 관점에서 대안을 역제안해야 합니다.

- **🚨 Evidence-Based Planning**: 설계를 시작하기 전 반드시 `grep`과 `view_file`을 통해 기존 상수의 실제 값, 공통 유틸리티의 정확한 경로, 그리고 수정 대상의 임포트 트리(Side Effect)를 데이터로 입증하십시오.
- **🚨 Search-less Implementation**: 구현 단계(Phase 3)에서는 더 이상 검색 도구를 쓰지 않아도 될 정도로 Phase 1, 2에서 모든 환경 변수와 의존성을 확정하십시오. 구현 중 검색은 설계 실패로 간주합니다.
- **E2E 데이터 흐름 추적**: 전체 데이터 흐름을 추적하십시오.
- **로컬 스크립트 기반 검증**: 추정에 의존하지 않고 실제 로컬 실행/빌드를 통해 가설을 먼저 입증(Prove it)하십시오.
- **맥락 복구 원칙**: 작업 시작 전 항상 `task.md`와 `implementation_plan.md`의 최신 파편을 로드(Load)하여 맥락을 복구하십시오.

---

## 🏗️ 풀스택(Front+Back 횡단) 작업 시의 E2E 아키텍처 원칙
사용자의 지시가 프론트엔드와 백엔드를 동시에 아우르는 문제 체인일 경우, **설계 관점에서의 "통합성"과 실행 관점에서의 "독립성" 원칙**을 엄격히 고수합니다.

1. **[설계/기획] 숲의 조감 (Phase 1 통합)**: 
   - 무작정 한쪽 구역부터 코딩을 시작하지 마십시오. 프/백 코드를 동시에 팩트체크하여 에러의 **진원지(Root-cause)** 나 **E2E 데이터 병목점**을 양방향으로 입체 타격하십시오. `implementation_plan.md` 하나에 양쪽 변경 지점을 모두 유기적으로 엮어 사용자의 승인을 받습니다.
2. **[태스크 분해] 전역 시스템 매핑 (Phase 2 통합)**: 
   - **태스크 분해(`task.md`) 역시 프/백을 동시에 진행**하여 전체 의존성 그래프를 그려야 합니다. (예: Task 1~3은 백엔드 GORM/API, Task 4~6은 프론트 API Hook 및 UI 컴포넌트로 한 파일에 일괄 배치). 
   - 프/백 전체에 대한 3-Round 교차 검증을 마쳐야만 다음 단계로 넘어갈 수 있습니다.
3. **[구현/실행] 컨텍스트 오버플로우 방어용 강제 직렬화 (Phase 3~4 분리)**: 
   - 코드 작성(Phase 3~4)에 돌입하면 AI의 기억 소실(Lost in the middle)을 막기 위해 **절대 두 계층의 코드를 섞어 짜지 마십시오.**
   - `task.md`에 적힌 **백엔드 리스트(Phase 3~4)** 부터 완전히 돌파하여 검증(빌드/테스트)을 마칩니다. 
   - 백엔드 구현이 끝나면 관련 ORM/세부 스니펫 메모리를 `Flush` 한 뒤, 확정된 API DTO만 기억한 채 이어서 **프론트엔드 리스트(Phase 3~4)** 로 컨텍스트를 스위칭하여 독립적으로 완주하십시오.

---

## 📅 워크플로우 진행 순서 및 참조 문서 모음

**작업이 프론트엔드 코어인지, 백엔드 코어인지 판단 후 해당하는 경로의 파일만 눈치 보지 말고 `view_file` 로 열어 규칙을 읽어들이십시오.**

### 📍 [Phase 0 ~ 1] 양방향 진단 및 통합 설계/승인 루프 (프/백 동시 수행)
- **Output**: `implementation_plan.md` (하드코어 결합 명세서)
- **종료 조건**: 사용자의 명시적 승인 피드백.
▶️ **[Backend 룰]** `.gemini/antigravity/global_workflows/full-feature-v4-be-phase1-blueprint.md`
▶️ **[Frontend 룰]** `.gemini/antigravity/global_workflows/full-feature-v4-fe-phase1-blueprint.md`

### 📍 [Phase 2 ~ 2.5] 초정밀 태스크 분해 및 자가 비판 (프/백 동시 수행)
- **Output**: `task.md` (5단계 하위 체크리스트가 강제 주입된 파편화 목록)
- **종료 조건**: 전체 시스템에 대한 3-Round Convergence 검증 통과
▶️ **[Backend 룰]** `.gemini/antigravity/global_workflows/full-feature-v4-be-phase2-task-breakdown.md`
▶️ **[Frontend 룰]** `.gemini/antigravity/global_workflows/full-feature-v4-fe-phase2-task-breakdown.md`

### 📍 [Phase 3] 하드코어 구현 및 상태 갱신 루프 (Phase 3부터 철저히 분리/직렬화 실행)
- **Output**: `[x]` 마킹 및 터미널 증거가 포함된 최신화된 `task.md`, 실제 소스 코드.
- **종료 조건**: 모든 태스크 압축 완료 및 무결점 통과
- 🚫 **task.md 갱신 체크포인트**: 태스크 완료 후 `task.md`를 `[x]`로 갱신하지 않은 상태에서 다음 태스크로 넘어가는 것을 금지합니다. 1태스크 완료 → task.md 갱신 → 다음 태스크 진입의 직렬 루프를 반드시 지키십시오.
▶️ **[Backend 룰]** `.gemini/antigravity/global_workflows/full-feature-v4-be-phase3-implementation.md`
▶️ **[Frontend 룰]** `.gemini/antigravity/global_workflows/full-feature-v4-fe-phase3-implementation.md`

### 📍 [Phase 4] PR 작성 및 워크스페이스 정리 (분리 실행)
- **Output**: `walkthrough.md`, Markdown PR Output.
- **종료 조건**: 턴 완전 종료.
▶️ **[Backend 룰]** `.gemini/antigravity/global_workflows/full-feature-v4-be-phase4-verification-and-pr.md`
▶️ **[Frontend 룰]** `.gemini/antigravity/global_workflows/full-feature-v4-fe-phase4-verification-and-pr.md`

---
**[지금 즉시 V4 워크플로우를 시작하십시오. (크로스바운더리 작업의 경우 Phase 1 단계에서 양방향 팩트체크를 먼저 선행 스캔하십시오)]**