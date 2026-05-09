## clang-format-maker

`.clang-format` 파일을 생성해주는 웹서비스.

각 옵션을 선택해서 코드에서 어떻게 포매팅 되는지 보여준다.

백엔드 없이 프론트엔드만 가지고 동작한다.

타입스크립트를 사용해서 구현한다.

https://clang.llvm.org/docs/ClangFormatStyleOptions.html 에 있는 모든 스타일을 노출한다.

작업한 후 자동으로 git 커밋한다.
