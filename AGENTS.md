## clang-format-maker

`.clang-format` 파일을 생성해주는 웹서비스.

각 옵션을 선택해서 코드에서 어떻게 포매팅 되는지 보여준다.

백엔드 없이 프론트엔드만 가지고 동작한다.

타입스크립트를 사용해서 구현한다.

https://clang.llvm.org/docs/ClangFormatStyleOptions.html 에 있는 모든 스타일을 노출한다.

첫 화면은 마케팅/랜딩 페이지가 아니라 실제 `.clang-format` 생성 도구 화면이어야 한다.

포매팅 미리보기는 브라우저에서 실행되는 `@wasm-fmt/clang-format` 기반 worker를 우선 사용하고, 실패 시 lightweight preview로 fallback한다.

YAML 출력은 기본값과 다른 옵션만 내보내는 compact mode와 전체 옵션을 내보내는 full mode를 모두 유지한다.

clang-format 옵션 schema는 enum, number, boolean, nested, list option과 `since`/`deprecated` metadata를 표현할 수 있어야 한다.

shell command는 항상 `rtk` prefix를 붙인다.

작업한 후 자동으로 git 커밋한다.
