import { FormatOption, OptionCategory } from "./data/options";

export type DisplayLanguage = "en" | "ko";

export const languageLabels: Record<DisplayLanguage, string> = {
  en: "English",
  ko: "한국어",
};

export const uiText: Record<
  DisplayLanguage,
  {
    tagline: string;
    reset: string;
    options: string;
    languageControlLabel: string;
    sampleInput: string;
    resetSample: string;
    formattingPreview: string;
    fallbackPrefix: string;
    yamlModeLabel: string;
    compact: string;
    full: string;
    copyYaml: string;
    downloadYaml: string;
    collapsePanel: string;
    expandPanel: string;
    openOptionDocs: (optionKey: string) => string;
    since: (version: string) => string;
    deprecated: (version: string) => string;
  }
> = {
  en: {
    tagline: "Generate a typed .clang-format file and inspect the formatting impact.",
    reset: "Reset",
    options: "Options",
    languageControlLabel: "Display language",
    sampleInput: "Sample input",
    resetSample: "Reset sample",
    formattingPreview: "Formatting preview",
    fallbackPrefix: "lightweight fallback",
    yamlModeLabel: "YAML output mode",
    compact: "Compact",
    full: "Full",
    copyYaml: "Copy YAML",
    downloadYaml: "Download .clang-format",
    collapsePanel: "Collapse panel",
    expandPanel: "Expand panel",
    openOptionDocs: (optionKey) => `Open ${optionKey} documentation`,
    since: (version) => `Since clang-format ${version}`,
    deprecated: (version) => `Deprecated in clang-format ${version}`,
  },
  ko: {
    tagline: ".clang-format 파일을 만들고 설정에 따른 포매팅 변화를 확인합니다.",
    reset: "초기화",
    options: "옵션",
    languageControlLabel: "표시 언어",
    sampleInput: "샘플 입력",
    resetSample: "샘플 초기화",
    formattingPreview: "포매팅 미리보기",
    fallbackPrefix: "간이 미리보기",
    yamlModeLabel: "YAML 출력 모드",
    compact: "변경분",
    full: "전체",
    copyYaml: "YAML 복사",
    downloadYaml: ".clang-format 다운로드",
    collapsePanel: "패널 접기",
    expandPanel: "패널 펼치기",
    openOptionDocs: (optionKey) => `${optionKey} 문서 열기`,
    since: (version) => `clang-format ${version}부터`,
    deprecated: (version) => `clang-format ${version}에서 폐기됨`,
  },
};

export const localizedCategoryLabels: Record<DisplayLanguage, Record<OptionCategory, string>> = {
  en: {
    base: "Base",
    alignment: "Alignment",
    indent: "Indentation",
    lineBreaks: "Line breaks",
    braces: "Braces",
    spacing: "Spacing",
    includes: "Includes",
    comments: "Comments",
    macros: "Macros",
    penalties: "Penalties",
    languageCpp: "C++",
    languageObjC: "Objective-C",
    languageJavaScript: "JavaScript",
    languageJava: "Java",
    languageTableGen: "TableGen",
    languageVerilog: "Verilog",
    cleanup: "Cleanup",
    literals: "Literals",
    advanced: "Advanced",
  },
  ko: {
    base: "기본",
    alignment: "정렬",
    indent: "들여쓰기",
    lineBreaks: "줄바꿈",
    braces: "중괄호",
    spacing: "공백",
    includes: "인클루드",
    comments: "주석",
    macros: "매크로",
    penalties: "줄바꿈 비용",
    languageCpp: "C++",
    languageObjC: "Objective-C",
    languageJavaScript: "JavaScript",
    languageJava: "Java",
    languageTableGen: "TableGen",
    languageVerilog: "Verilog",
    cleanup: "정리",
    literals: "리터럴",
    advanced: "고급",
  },
};

const koreanOptionLabels: Record<string, string> = {
  BasedOnStyle: "기본 스타일",
  Language: "대상 언어",
  AccessModifierOffset: "접근 지정자 들여쓰기",
  AlignAfterOpenBracket: "여는 괄호 뒤 정렬",
  AlignArrayOfStructures: "구조체 배열 필드 정렬",
  AlignConsecutiveAssignments: "연속 대입문 정렬",
  AlignConsecutiveBitFields: "연속 비트필드 정렬",
  AlignConsecutiveDeclarations: "연속 선언 정렬",
  AlignConsecutiveMacros: "연속 매크로 정렬",
  AlignConsecutiveShortCaseStatements: "짧은 case 문 연속 정렬",
  AlignEscapedNewlines: "백슬래시 줄바꿈 정렬",
  AlignOperands: "연산자 피연산자 정렬",
  AlignTrailingComments: "줄 끝 주석 정렬",
  AllowAllArgumentsOnNextLine: "모든 호출 인자를 다음 줄에 허용",
  AllowAllParametersOfDeclarationOnNextLine: "모든 선언 매개변수를 다음 줄에 허용",
  AllowShortBlocksOnASingleLine: "짧은 블록 한 줄 유지",
  AllowShortCaseLabelsOnASingleLine: "짧은 case 라벨 한 줄 유지",
  AllowShortEnumsOnASingleLine: "짧은 enum 한 줄 유지",
  AllowShortFunctionsOnASingleLine: "짧은 함수 한 줄 유지",
  AllowShortIfStatementsOnASingleLine: "짧은 if 문 한 줄 유지",
  AllowShortLambdasOnASingleLine: "짧은 람다 한 줄 유지",
  AllowShortLoopsOnASingleLine: "짧은 반복문 한 줄 유지",
  AllowShortNamespacesOnASingleLine: "짧은 네임스페이스 한 줄 유지",
  BinPackArguments: "호출 인자 촘촘히 배치",
  BinPackLongBracedList: "긴 중괄호 목록 촘촘히 배치",
  BinPackParameters: "선언 매개변수 촘촘히 배치",
  BreakBeforeBinaryOperators: "이항 연산자 앞에서 줄바꿈",
  BreakBeforeBraces: "중괄호 줄바꿈 방식",
  BreakBeforeConceptDeclarations: "concept 선언 앞 줄바꿈",
  BreakBeforeTernaryOperators: "삼항 연산자 앞에서 줄바꿈",
  ColumnLimit: "최대 줄 길이",
  CommentPragmas: "유지할 주석 패턴",
  CompactNamespaces: "네임스페이스 압축",
  ConstructorInitializerIndentWidth: "생성자 초기화 목록 들여쓰기",
  ContinuationIndentWidth: "이어지는 줄 들여쓰기",
  DerivePointerAlignment: "포인터 정렬 자동 추정",
  DisableFormat: "포매팅 비활성화",
  EmptyLineAfterAccessModifier: "접근 지정자 뒤 빈 줄",
  EmptyLineBeforeAccessModifier: "접근 지정자 앞 빈 줄",
  FixNamespaceComments: "네임스페이스 끝 주석 보정",
  IndentAccessModifiers: "접근 지정자 들여쓰기 적용",
  IndentCaseBlocks: "case 블록 들여쓰기",
  IndentCaseLabels: "case 라벨 들여쓰기",
  IndentExternBlock: "extern 블록 들여쓰기",
  IndentGotoLabels: "goto 라벨 들여쓰기",
  IndentPPDirectives: "전처리 지시문 들여쓰기",
  IndentRequiresClause: "requires 절 들여쓰기",
  IndentWidth: "들여쓰기 폭",
  InsertBraces: "중괄호 자동 삽입",
  InsertNewlineAtEOF: "파일 끝 줄바꿈 삽입",
  KeepEmptyLinesAtTheStartOfBlocks: "블록 시작의 빈 줄 유지",
  LambdaBodyIndentation: "람다 본문 들여쓰기",
  LineEnding: "줄 끝 문자",
  MaxEmptyLinesToKeep: "유지할 최대 빈 줄 수",
  NamespaceIndentation: "네임스페이스 들여쓰기",
  PointerAlignment: "포인터 정렬",
  QualifierAlignment: "한정자 정렬",
  ReferenceAlignment: "참조 정렬",
  ReflowComments: "주석 줄바꿈 재정리",
  SeparateDefinitionBlocks: "정의 블록 분리",
  ShortNamespaceLines: "짧은 네임스페이스 기준 줄 수",
  SortIncludes: "include 정렬",
  SortUsingDeclarations: "using 선언 정렬",
  SpaceAfterCStyleCast: "C 스타일 캐스트 뒤 공백",
  SpaceAfterLogicalNot: "논리 NOT 뒤 공백",
  SpaceAfterTemplateKeyword: "template 키워드 뒤 공백",
  SpaceBeforeAssignmentOperators: "대입 연산자 앞 공백",
  SpaceBeforeCaseColon: "case 콜론 앞 공백",
  SpaceBeforeCpp11BracedList: "C++11 중괄호 목록 앞 공백",
  SpaceBeforeCtorInitializerColon: "생성자 초기화 콜론 앞 공백",
  SpaceBeforeInheritanceColon: "상속 콜론 앞 공백",
  SpaceBeforeParens: "괄호 앞 공백",
  SpaceBeforeParensOptions: "괄호 앞 공백 세부 설정",
  SpaceBeforeRangeBasedForLoopColon: "범위 기반 for 콜론 앞 공백",
  SpaceBeforeSquareBrackets: "대괄호 앞 공백",
  SpacesBeforeTrailingComments: "줄 끝 주석 앞 공백",
  SpacesInAngles: "꺾쇠괄호 안 공백",
  SpacesInContainerLiterals: "컨테이너 리터럴 안 공백",
  SpacesInLineCommentPrefix: "줄 주석 시작 공백",
  SpacesInParens: "소괄호 안 공백",
  SpacesInParensOptions: "소괄호 안 공백 세부 설정",
  SpacesInSquareBrackets: "대괄호 안 공백",
  Standard: "C++ 표준",
  StatementMacros: "문장처럼 처리할 매크로",
  TabWidth: "탭 폭",
  TypeNames: "타입 이름 목록",
  UseTab: "탭 사용 방식",
  WhitespaceSensitiveMacros: "공백에 민감한 매크로",
  WrapNamespaceBodyWithEmptyLines: "네임스페이스 본문 빈 줄 감싸기",
};

const koreanFieldLabels: Record<string, string> = {
  AcrossComments: "주석을 사이에 두고도 적용",
  AcrossEmptyLines: "빈 줄을 사이에 두고도 적용",
  AfterClass: "class 뒤",
  AfterControlStatements: "제어문 뒤",
  AfterEnum: "enum 뒤",
  AfterFunction: "함수 뒤",
  AfterFunctionDeclarationName: "함수 선언 이름 뒤",
  AfterFunctionDefinitionName: "함수 정의 이름 뒤",
  AfterNamespace: "namespace 뒤",
  AfterStruct: "struct 뒤",
  AfterUnion: "union 뒤",
  AlignCaseArrows: "case 화살표 정렬",
  AlignCaseColons: "case 콜론 정렬",
  AlignCompound: "복합 대입 연산자도 정렬",
  AlignFunctionDeclarations: "함수 선언도 정렬",
  AlignFunctionPointers: "함수 포인터도 정렬",
  AlignPPAndNotPP: "전처리 줄과 일반 줄 함께 정렬",
  BeforeCatch: "catch 앞",
  BeforeElse: "else 앞",
  BeforeLambdaBody: "람다 본문 앞",
  BeforeNonEmptyParentheses: "비어 있지 않은 괄호 앞",
  Enabled: "사용",
  ExceptDoubleParentheses: "이중 괄호 제외",
  IgnoreCase: "대소문자 무시",
  IgnoreExtension: "확장자 무시",
  InCStyleCasts: "C 스타일 캐스트 안",
  InConditionalStatements: "조건문 안",
  InEmptyParentheses: "빈 괄호 안",
  Kind: "방식",
  Maximum: "최대",
  Minimum: "최소",
  Other: "기타",
  OverEmptyLines: "빈 줄 너머까지",
  PadOperators: "연산자 폭 맞춤",
  SplitEmptyFunction: "빈 함수 분리",
  SplitEmptyNamespace: "빈 네임스페이스 분리",
  SplitEmptyRecord: "빈 record 분리",
};

const koreanOptionDescriptions: Record<string, string> = {
  BasedOnStyle: "기본으로 삼을 clang-format 스타일입니다. 여기서 선택한 스타일 위에 다른 옵션 값이 덮어써집니다.",
  Language: "이 설정이 대상으로 하는 언어입니다. C++, JavaScript, Java 같은 언어별 규칙에 영향을 줍니다.",
  AccessModifierOffset: "public, protected, private 같은 접근 지정자를 주변 코드보다 얼마나 들여쓰거나 내어쓸지 정합니다.",
  AlignAfterOpenBracket: "여는 괄호 뒤에서 줄이 나뉠 때 인자나 요소를 괄호 기준으로 맞출지 정합니다.",
  AlignArrayOfStructures: "구조체 배열 초기화 목록의 필드를 열처럼 맞춰 보여줄지 정합니다.",
  AlignConsecutiveAssignments: "연속된 대입문의 등호 위치를 세로로 맞출지 정합니다.",
  AlignConsecutiveBitFields: "연속된 비트필드 선언의 콜론 위치를 세로로 맞출지 정합니다.",
  AlignConsecutiveDeclarations: "연속된 변수나 함수 선언을 세로로 맞출지 정합니다.",
  AlignConsecutiveMacros: "연속된 매크로 정의의 값을 세로로 맞출지 정합니다.",
  AlignTrailingComments: "코드 뒤에 붙은 줄 끝 주석을 주변 줄과 맞출지 정합니다.",
  AllowShortBlocksOnASingleLine: "짧은 블록을 한 줄로 유지할 수 있는지 정합니다.",
  AllowShortCaseLabelsOnASingleLine: "짧은 switch case 라벨과 본문을 한 줄에 둘 수 있는지 정합니다.",
  AllowShortEnumsOnASingleLine: "짧은 enum 선언을 한 줄로 유지할 수 있는지 정합니다.",
  AllowShortFunctionsOnASingleLine: "짧은 함수 정의를 한 줄로 유지할 수 있는지 정합니다.",
  AllowShortIfStatementsOnASingleLine: "짧은 if 문을 한 줄로 유지할 수 있는지 정합니다.",
  AllowShortLambdasOnASingleLine: "짧은 람다식을 한 줄로 유지할 수 있는지 정합니다.",
  AllowShortLoopsOnASingleLine: "짧은 반복문을 한 줄로 유지할 수 있는지 정합니다.",
  BinPackArguments: "함수 호출 인자를 가능한 한 한 줄에 많이 배치할지 정합니다.",
  BinPackParameters: "함수 선언의 매개변수를 가능한 한 한 줄에 많이 배치할지 정합니다.",
  BreakBeforeBinaryOperators: "긴 식을 줄바꿈할 때 이항 연산자를 줄 앞에 둘지, 줄 끝에 둘지 정합니다.",
  BreakBeforeBraces: "함수, 클래스, 네임스페이스 등의 여는 중괄호를 어디에 둘지 정합니다.",
  BreakBeforeTernaryOperators: "삼항 연산자를 줄바꿈할 때 물음표와 콜론의 위치를 정합니다.",
  ColumnLimit: "한 줄의 최대 길이입니다. 0이면 줄 길이 제한을 거의 적용하지 않습니다.",
  CompactNamespaces: "중첩 네임스페이스를 한 줄에 붙여 쓸 수 있는지 정합니다.",
  ConstructorInitializerIndentWidth: "생성자 초기화 목록이 줄바꿈될 때 사용할 들여쓰기 폭입니다.",
  ContinuationIndentWidth: "긴 표현식, 함수 호출, 초기화 목록이 다음 줄로 이어질 때 사용할 들여쓰기 폭입니다.",
  DerivePointerAlignment: "파일의 기존 코드를 보고 포인터/참조 정렬 방식을 추정할지 정합니다.",
  FixNamespaceComments: "네임스페이스 닫는 중괄호 뒤의 주석을 추가하거나 고칠지 정합니다.",
  IndentCaseLabels: "switch 문 안의 case 라벨을 switch 본문보다 들여쓸지 정합니다.",
  IndentWidth: "일반 들여쓰기 한 단계의 폭입니다.",
  NamespaceIndentation: "네임스페이스 내부 코드를 들여쓸지 정합니다.",
  PointerAlignment: "포인터 별표(*)를 타입 쪽, 변수명 쪽, 또는 가운데 어디에 붙일지 정합니다.",
  ReferenceAlignment: "참조 기호(&)를 타입 쪽, 변수명 쪽, 또는 포인터 설정을 따라 배치할지 정합니다.",
  SortIncludes: "include 문을 정렬할지, 정렬한다면 어떤 기준을 사용할지 정합니다.",
  SpaceBeforeAssignmentOperators: "대입 연산자 앞뒤 공백을 둘지 정합니다.",
  SpaceBeforeParens: "if, for, 함수 호출 같은 괄호 앞에 공백을 넣는 규칙입니다.",
  SpacesBeforeTrailingComments: "코드 뒤에 붙는 줄 끝 주석 앞에 둘 공백 개수입니다.",
  SpacesInParens: "소괄호 안쪽에 공백을 넣을지 정합니다.",
  Standard: "C++ 코드를 해석할 때 사용할 언어 표준입니다.",
  TabWidth: "탭 문자 하나가 차지하는 표시 폭입니다.",
  UseTab: "들여쓰기와 정렬에 탭 문자를 사용할지 정합니다.",
};

export const translateOptionLabel = (option: FormatOption, language: DisplayLanguage) => {
  if (language === "en") {
    return option.label;
  }

  return koreanOptionLabels[option.key] ?? koreanFieldLabels[option.key] ?? option.label;
};

const translateDescription = (option: FormatOption) => {
  const description = option.description;
  const label = translateOptionLabel(option, "ko");

  if (koreanOptionDescriptions[option.key]) {
    return koreanOptionDescriptions[option.key];
  }

  const nestedSetting = description.match(/^(.+) setting for (.+)\.$/);
  if (nestedSetting) {
    return `${nestedSetting[2]} 안의 ${nestedSetting[1]} 세부 설정입니다.`;
  }

  if (description.startsWith("If `true`,")) {
    return `true이면 ${label} 동작을 켭니다.`;
  }

  if (description.startsWith("If `false`,")) {
    return `false이면 ${label} 동작을 끕니다.`;
  }

  if (description.startsWith("This option is deprecated")) {
    return "폐기된 옵션입니다. 기존 설정과의 호환이 필요할 때만 사용하세요.";
  }

  if (description.startsWith("The number of")) {
    return `${label}에 사용할 숫자 값을 지정합니다.`;
  }

  if (description.startsWith("The style") || description.startsWith("Style of")) {
    return `${label} 스타일을 지정합니다.`;
  }

  if (description.startsWith("Specifies")) {
    return `${label} 값을 지정합니다.`;
  }

  if (description.startsWith("Defines")) {
    return `${label} 규칙을 정의합니다.`;
  }

  if (description.startsWith("A vector of")) {
    return `${label}에 사용할 항목 목록을 지정합니다.`;
  }

  return `clang-format의 ${label} 옵션입니다. 생성되는 YAML 키는 ${option.key}입니다.`;
};

export const getOptionDisplay = (option: FormatOption, language: DisplayLanguage) => ({
  label: translateOptionLabel(option, language),
  description: language === "en" ? option.description : translateDescription(option),
});
