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
    formattingPreview: string;
    fallbackPrefix: string;
    yamlModeLabel: string;
    compact: string;
    full: string;
    copyYaml: string;
    downloadYaml: string;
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
    formattingPreview: "Formatting preview",
    fallbackPrefix: "lightweight fallback",
    yamlModeLabel: "YAML output mode",
    compact: "Compact",
    full: "Full",
    copyYaml: "Copy YAML",
    downloadYaml: "Download .clang-format",
    since: (version) => `Since clang-format ${version}`,
    deprecated: (version) => `Deprecated in clang-format ${version}`,
  },
  ko: {
    tagline: "타입이 지정된 .clang-format 파일을 만들고 포매팅 변화를 확인합니다.",
    reset: "초기화",
    options: "옵션",
    languageControlLabel: "표시 언어",
    sampleInput: "샘플 입력",
    formattingPreview: "포매팅 미리보기",
    fallbackPrefix: "경량 미리보기",
    yamlModeLabel: "YAML 출력 모드",
    compact: "간단히",
    full: "전체",
    copyYaml: "YAML 복사",
    downloadYaml: ".clang-format 다운로드",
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
    includes: "Include",
    comments: "주석",
    macros: "매크로",
    penalties: "페널티",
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

const wordTranslations: Record<string, string> = {
  access: "접근",
  across: "가로질러",
  after: "뒤",
  align: "정렬",
  alignment: "정렬",
  all: "모든",
  allow: "허용",
  always: "항상",
  array: "배열",
  arrays: "배열",
  assignment: "대입",
  assignments: "대입",
  attribute: "속성",
  before: "앞",
  bin: "bin",
  binary: "이진",
  bit: "비트",
  block: "블록",
  body: "본문",
  boolean: "불리언",
  brace: "중괄호",
  braces: "중괄호",
  bracket: "괄호",
  brackets: "괄호",
  break: "줄바꿈",
  breaks: "줄바꿈",
  case: "case",
  cast: "캐스트",
  char: "문자",
  class: "클래스",
  classes: "클래스",
  clause: "절",
  colon: "콜론",
  columns: "열",
  comma: "쉼표",
  comment: "주석",
  comments: "주석",
  compact: "압축",
  compound: "복합",
  constructor: "생성자",
  constructors: "생성자",
  container: "컨테이너",
  continuation: "연속",
  control: "제어",
  cpp: "C++",
  crlf: "CRLF",
  custom: "사용자 지정",
  declaration: "선언",
  declarations: "선언",
  define: "define",
  definitions: "정의",
  delimiter: "구분자",
  disable: "비활성화",
  empty: "빈",
  enabled: "활성화",
  end: "끝",
  expression: "표현식",
  expressions: "표현식",
  extern: "extern",
  false: "false",
  field: "필드",
  fields: "필드",
  file: "파일",
  for: "for",
  format: "포맷",
  function: "함수",
  functions: "함수",
  include: "include",
  includes: "include",
  indent: "들여쓰기",
  indentation: "들여쓰기",
  initialize: "초기화",
  initializer: "초기화",
  integer: "정수",
  java: "Java",
  javascript: "JavaScript",
  json: "JSON",
  keep: "유지",
  label: "레이블",
  language: "언어",
  left: "왼쪽",
  length: "길이",
  line: "줄",
  lines: "줄",
  literal: "리터럴",
  literals: "리터럴",
  macro: "매크로",
  macros: "매크로",
  maximum: "최대",
  minimum: "최소",
  modifier: "지정자",
  namespace: "네임스페이스",
  names: "이름",
  none: "없음",
  non: "비",
  obj: "ObjC",
  objc: "ObjC",
  open: "여는",
  operator: "연산자",
  operators: "연산자",
  option: "옵션",
  options: "옵션",
  pad: "패딩",
  parameter: "매개변수",
  parameters: "매개변수",
  paren: "소괄호",
  parens: "소괄호",
  parentheses: "소괄호",
  pointer: "포인터",
  pointers: "포인터",
  qualifier: "한정자",
  qualifiers: "한정자",
  raw: "raw",
  reference: "참조",
  references: "참조",
  remove: "제거",
  requires: "requires",
  return: "return",
  right: "오른쪽",
  short: "짧은",
  single: "단일",
  sort: "정렬",
  space: "공백",
  spaces: "공백",
  standard: "표준",
  statement: "문",
  statements: "문",
  string: "문자열",
  strings: "문자열",
  struct: "구조체",
  tab: "탭",
  table: "테이블",
  template: "템플릿",
  templates: "템플릿",
  trailing: "후행",
  true: "true",
  type: "타입",
  types: "타입",
  typename: "typename",
  use: "사용",
  using: "using",
  value: "값",
  values: "값",
  variable: "변수",
  variables: "변수",
  verilog: "Verilog",
  whitespace: "공백 문자",
  width: "너비",
  wrap: "감싸기",
};

const splitTitleWords = (label: string) =>
  label
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .split(/[\s_-]+/)
    .filter(Boolean);

export const translateOptionLabel = (label: string, language: DisplayLanguage) => {
  if (language === "en") {
    return label;
  }

  return splitTitleWords(label)
    .map((word) => wordTranslations[word.toLowerCase()] ?? word)
    .join(" ");
};

const translateDescription = (option: FormatOption) => {
  const description = option.description;
  const label = translateOptionLabel(option.label, "ko");

  const nestedSetting = description.match(/^(.+) setting for (.+)\.$/);
  if (nestedSetting) {
    return `${translateOptionLabel(nestedSetting[1], "ko")} 설정입니다.`;
  }

  if (description.startsWith("If `true`,")) {
    return `켜면 ${label} 동작을 적용합니다.`;
  }

  if (description.startsWith("If `false`,")) {
    return `끄면 ${label} 동작을 적용하지 않습니다.`;
  }

  if (description.startsWith("This option is deprecated")) {
    return `폐기된 옵션입니다. 호환이 필요할 때만 사용하세요.`;
  }

  if (description.startsWith("The number of")) {
    return `${label}에 사용할 개수를 지정합니다.`;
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
    return `${label} 목록을 지정합니다.`;
  }

  return `${label} 옵션입니다.`;
};

export const getOptionDisplay = (option: FormatOption, language: DisplayLanguage) => ({
  label: translateOptionLabel(option.label, language),
  description: language === "en" ? option.description : translateDescription(option),
});
