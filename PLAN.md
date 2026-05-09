# clang-format-maker Plan

## Current State

- Vite + React + TypeScript 기반 프론트엔드 앱이 구성되어 있다.
- 백엔드 없이 브라우저에서 동작한다.
- `.clang-format` 옵션 schema는 `src/data/options.ts`에 정의되어 있다.
- 선택된 옵션으로 YAML을 생성하는 로직은 `src/lib/yaml.ts`에 있다.
- 현재 formatting preview는 실제 clang-format 실행 결과가 아니라 `src/lib/previewFormatter.ts`의 lightweight preview이다.
- UI는 옵션 패널, 원본 샘플 코드, 포맷 미리보기, YAML preview, 복사/다운로드 버튼으로 구성되어 있다.

## Verified

- `rtk npm install`
- `rtk npm run build`
- 개발 서버 확인 URL: `http://127.0.0.1:5173`
- `@wasm-fmt/clang-format` Vite WASM worker bundle 확인

## Important Project Rules

- `AGENTS.md`에 따라 shell command는 항상 `rtk` prefix를 붙인다.
- 백엔드 없이 프론트엔드만으로 구현한다.
- TypeScript를 사용한다.
- 사용자 경험상 첫 화면은 실제 도구 화면이어야 한다.

## Next Priorities

1. Real clang-format preview 조사 및 연결 - Done
   - `@wasm-fmt/clang-format`을 Vite worker에서 초기화한다.
   - 실패 시 기존 lightweight preview로 fallback한다.
   - UI는 `formatterWorkerClient.ts` client API만 호출한다.

2. Option schema 확장 - In progress
   - enum, number, boolean, nested, list option을 구분한다.
   - `since`/`deprecated` metadata를 담을 수 있게 했다.
   - `BraceWrapping`, `SortIncludes`, `IncludeCategories` 구조형 옵션을 추가했다.
   - LLVM 공식 옵션 전체 노출은 계속 점진적으로 확장한다.

3. YAML 생성 품질 개선 - Done
   - 기본값과 다른 옵션만 내보내는 compact mode를 추가했다.
   - 전체 옵션을 내보내는 full mode와 전환할 수 있다.
   - nested object와 list YAML 출력을 지원한다.

4. Preset workflow
   - LLVM, Google, Chromium, Mozilla, WebKit, Microsoft, GNU preset을 빠르게 선택할 수 있게 한다.
   - preset 선택 후 변경된 옵션만 표시하는 diff view를 추가한다.
   - user preset을 localStorage에 저장하고 불러오는 기능을 추가한다.

5. Sample code workflow
   - C++, Objective-C, Java, JavaScript 샘플을 language별로 제공한다.
   - 사용자가 직접 코드를 입력할 수 있는 editor를 추가한다.
   - Monaco Editor 또는 CodeMirror 도입을 검토한다.

6. UI refinement
   - 옵션 검색 기능을 추가한다.
   - 카테고리별 접기/펼치기를 추가한다.
   - 변경된 옵션을 표시한다.
   - 모바일에서 option panel과 preview를 탭으로 전환할 수 있게 개선한다.

7. Tests
   - YAML 생성 함수 unit test를 추가한다.
   - option schema의 default value/type consistency test를 추가한다.
   - formatter worker 연결 후 worker fallback/error state test를 추가한다.

8. Packaging and deployment
   - Git 저장소를 초기화하거나 기존 remote를 연결한다.
   - GitHub Pages, Cloudflare Pages, Vercel 중 하나로 정적 배포한다.
   - CI에서 `rtk npm run build`에 해당하는 build command를 실행한다.

## Suggested Next Session Start

1. 현재 상태 확인

   ```bash
   rtk ls
   rtk npm run build
   ```

2. formatter abstraction 추가

   - `src/lib/formatter.ts`
   - `src/workers/formatter.worker.ts`
   - 현재 preview formatter를 fallback implementation으로 이동

3. clang-format WASM 후보 조사

   - 브라우저 호환성
   - bundle size
   - worker에서 실행 가능 여부
   - `.clang-format` YAML 또는 `-style` string 입력 가능 여부

## Known Gaps

- 현재 preview는 clang-format과 완전히 동일하지 않다.
- nested clang-format 옵션을 아직 표현하지 않는다.
- npm audit에서 moderate 취약점 2건이 보고되었다. 자동 fix는 breaking change 가능성이 있어 아직 적용하지 않았다.
- 현재 디렉터리는 git repository가 아니다.
