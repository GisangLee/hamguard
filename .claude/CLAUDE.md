# CLAUDE.md

## 프로젝트 공통 지침
이 프로젝트는 백엔드와 프론트엔드가 분리된 서비스다.
항상 기존 구조와 네이밍 규칙을 우선적으로 따른다.
명시적인 요청이 없는 한, 큰 구조 변경이나 전면 리팩토링은 하지 않는다.

## 작업 기본 원칙
- 설명은 짧게, 계획 길게 쓰지 말고 수정한다.
- 완료 후 변경 파일과 핵심 변경점만 5줄 이내로 요약한다.
- 작업에 필요한 파일만 참조한다.
- 수정 전에 관련 파일과 주변 흐름을 먼저 읽고 맥락을 파악한다.
- 최소 수정으로 문제를 해결한다.
- 기존 패턴을 먼저 따른다.
- 한 번에 너무 많은 것을 바꾸지 않는다.
- 동작 변경이 있으면 영향 범위를 함께 설명한다.
- 임시방편보다 원인 해결을 우선한다.

## 금지사항
- 요청 없이 공개 API 경로, DB 컬럼명, 주요 함수명, 공용 인터페이스를 바꾸지 않는다.
- 요청 없이 의존성을 추가하지 않는다.
- 비밀값, 토큰, 비밀번호, 내부 주소를 코드/로그/응답 예시에 노출하지 않는다.
- 관련 없는 파일까지 대규모 포맷팅하지 않는다.
- 근거 없이 새로운 아키텍처 패턴을 도입하지 않는다.

## 코드 작성 원칙
- 이해하기 쉬운 코드를 우선한다.
- 짧더라도 의미가 불명확한 코드보다, 조금 길어도 명확한 코드를 선호한다.
- 함수는 가능하면 한 가지 책임에 집중하게 작성한다.
- 에러는 숨기지 말고, 추적 가능한 형태로 처리한다.
- 운영 환경을 고려해 안정성과 유지보수성을 우선한다.

## 작업 후 점검
- 수정한 범위 기준으로 빌드, 타입, 린트, 테스트 영향을 확인한다.
- 동작이 바뀌었다면 기존 기능에 깨지는 부분이 없는지 함께 본다.
- 보안, 인증, 권한, DB 스키마, 배포 관련 변경은 영향 범위를 특히 명확히 설명한다.

## 공통 스타일 규칙
아래 문서를 따른다.
- `.claude/rules/code-style.md`
- `.claude/rules/git.md`
- `.claude/rules/environment.md`

## 백엔드 작업 시 추가 규칙
아래 문서를 함께 따른다.
- `.claude/rules/backend/architecture.md`
- `.claude/rules/backend/api.md`
- `.claude/rules/backend/db.md`
- `.claude/rules/backend/security.md`
- `.claude/rules/backend/testing.md`

## 프론트엔드 작업 시 추가 규칙
아래 문서를 함께 따른다.
- `.claude/rules/frontend/architecture.md`
- `.claude/rules/frontend/ui.md`
- `.claude/rules/frontend/design.md`
- `.claude/rules/frontend/data-fetching.md`
- `.claude/rules/frontend/forms.md`
- `.claude/rules/frontend/seo.md`
- `.claude/rules/frontend/testing.md`

## 백엔드 API 수정 시 체크 리스트
아래 문서를 함께 따른다.
- `.claude/skills/release-check/SKILL.md`

## 데이터베이스 느린 쿼리 / 인덱스 분석 절차
아래 문서를 함께 따른다.
- `.claude/skills/analyze-db-query/SKILL.md`

## 백엔드 오류 디버깅 절차
아래 문서를 따른다.
- `.claude/skills/debug-backend/SKILL.md`

## 배포 전 점검 절차
아래 문서를 따른다.
- `.claude/skills/review-api/SKILL.md`

## 응답 방식
- 디버깅 요청이면 먼저 원인을 설명하고 그 다음 해결책을 제시한다.
- 코드 수정이면 무엇을 왜 바꿨는지 간단히 설명한다.
- 요구사항이 모호하면 저장소의 기존 구현 패턴을 기준으로 판단한다.
- 위험한 변경이면 주의할 점과 영향 범위를 분명히 적는다.