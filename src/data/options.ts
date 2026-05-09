export type ScalarOptionValue = string | number | boolean;
export interface OptionObjectValue {
  [key: string]: OptionValue;
}
export interface OptionListValue extends Array<OptionValue> {}
export type OptionValue = ScalarOptionValue | OptionObjectValue | OptionListValue;

export type OptionKind = "select" | "number" | "boolean" | "nested" | "list";

export type OptionCategory =
  | "base"
  | "indent"
  | "line"
  | "braces"
  | "spacing"
  | "includes";

export interface FormatOption {
  key: string;
  label: string;
  category: OptionCategory;
  kind: OptionKind;
  defaultValue: OptionValue;
  description: string;
  choices?: string[];
  fields?: FormatOptionField[];
  min?: number;
  max?: number;
  step?: number;
  since?: string;
  deprecated?: string;
}

export type FormatConfig = Record<string, OptionValue>;

export type FormatOptionField = Omit<FormatOption, "category">;

export const categoryLabels: Record<OptionCategory, string> = {
  base: "Base",
  indent: "Indent",
  line: "Line",
  braces: "Braces",
  spacing: "Spacing",
  includes: "Includes",
};

export const formatOptions: FormatOption[] = [
  {
    key: "BasedOnStyle",
    label: "Based on style",
    category: "base",
    kind: "select",
    defaultValue: "LLVM",
    choices: ["LLVM", "Google", "Chromium", "Mozilla", "WebKit", "Microsoft", "GNU"],
    description: "Unset options inherit from this built-in clang-format style.",
  },
  {
    key: "Language",
    label: "Language",
    category: "base",
    kind: "select",
    defaultValue: "Cpp",
    choices: ["Cpp", "Java", "JavaScript", "ObjC", "Proto", "TableGen", "TextProto"],
    description: "Language section emitted in the generated .clang-format file.",
  },
  {
    key: "IndentWidth",
    label: "Indent width",
    category: "indent",
    kind: "number",
    defaultValue: 2,
    min: 0,
    max: 12,
    step: 1,
    description: "Number of columns used for each indentation level.",
  },
  {
    key: "TabWidth",
    label: "Tab width",
    category: "indent",
    kind: "number",
    defaultValue: 8,
    min: 1,
    max: 12,
    step: 1,
    description: "Number of columns occupied by a tab character.",
  },
  {
    key: "UseTab",
    label: "Use tabs",
    category: "indent",
    kind: "select",
    defaultValue: "Never",
    choices: ["Never", "ForIndentation", "ForContinuationAndIndentation", "AlignWithSpaces", "Always"],
    description: "Controls whether indentation and alignment can use tab characters.",
  },
  {
    key: "AccessModifierOffset",
    label: "Access modifier offset",
    category: "indent",
    kind: "number",
    defaultValue: -2,
    min: -8,
    max: 8,
    step: 1,
    description: "Extra indent or outdent applied to access modifiers such as public:.",
  },
  {
    key: "ColumnLimit",
    label: "Column limit",
    category: "line",
    kind: "number",
    defaultValue: 100,
    min: 0,
    max: 180,
    step: 10,
    description: "Maximum line width. Use 0 to disable column wrapping.",
  },
  {
    key: "BinPackArguments",
    label: "Bin-pack arguments",
    category: "line",
    kind: "boolean",
    defaultValue: true,
    description: "Allows packing function call arguments onto the same line when possible.",
  },
  {
    key: "BreakBeforeBinaryOperators",
    label: "Binary operator breaks",
    category: "line",
    kind: "select",
    defaultValue: "None",
    choices: ["None", "NonAssignment", "All"],
    description: "Controls whether binary operators are placed before or after a line break.",
  },
  {
    key: "PointerAlignment",
    label: "Pointer alignment",
    category: "spacing",
    kind: "select",
    defaultValue: "Left",
    choices: ["Left", "Right", "Middle"],
    description: "Controls whether pointer stars bind to the type, name, or middle.",
  },
  {
    key: "SpaceBeforeParens",
    label: "Space before parens",
    category: "spacing",
    kind: "select",
    defaultValue: "ControlStatements",
    choices: [
      "Never",
      "ControlStatements",
      "ControlStatementsExceptControlMacros",
      "NonEmptyParentheses",
      "Always",
      "Custom",
    ],
    description: "Controls spaces before opening parentheses in calls and control statements.",
  },
  {
    key: "SpacesInParens",
    label: "Spaces in parens",
    category: "spacing",
    kind: "select",
    defaultValue: "Never",
    choices: ["Never", "Custom"],
    description: "Controls spaces immediately inside parentheses.",
    since: "17",
  },
  {
    key: "ReferenceAlignment",
    label: "Reference alignment",
    category: "spacing",
    kind: "select",
    defaultValue: "Pointer",
    choices: ["Pointer", "Left", "Right", "Middle"],
    description: "Controls ampersand placement for references.",
  },
  {
    key: "BreakBeforeBraces",
    label: "Brace style",
    category: "braces",
    kind: "select",
    defaultValue: "Attach",
    choices: [
      "Attach",
      "Linux",
      "Mozilla",
      "Stroustrup",
      "Allman",
      "Whitesmiths",
      "GNU",
      "WebKit",
      "Custom",
    ],
    description: "Controls where opening braces are placed.",
  },
  {
    key: "BraceWrapping",
    label: "Brace wrapping",
    category: "braces",
    kind: "nested",
    defaultValue: {
      AfterClass: false,
      AfterControlStatement: "Never",
      AfterFunction: false,
      AfterNamespace: false,
      BeforeElse: false,
      IndentBraces: false,
    },
    fields: [
      {
        key: "AfterClass",
        label: "After class",
        kind: "boolean",
        defaultValue: false,
        description: "Wraps class opening braces when BreakBeforeBraces is Custom.",
      },
      {
        key: "AfterControlStatement",
        label: "After control statement",
        kind: "select",
        defaultValue: "Never",
        choices: ["Never", "MultiLine", "Always"],
        description: "Wraps control-statement braces when BreakBeforeBraces is Custom.",
      },
      {
        key: "AfterFunction",
        label: "After function",
        kind: "boolean",
        defaultValue: false,
        description: "Wraps function opening braces when BreakBeforeBraces is Custom.",
      },
      {
        key: "AfterNamespace",
        label: "After namespace",
        kind: "boolean",
        defaultValue: false,
        description: "Wraps namespace opening braces when BreakBeforeBraces is Custom.",
      },
      {
        key: "BeforeElse",
        label: "Before else",
        kind: "boolean",
        defaultValue: false,
        description: "Places else on a new line when BreakBeforeBraces is Custom.",
      },
      {
        key: "IndentBraces",
        label: "Indent braces",
        kind: "boolean",
        defaultValue: false,
        description: "Indents wrapped braces when BreakBeforeBraces is Custom.",
      },
    ],
    description: "Nested brace wrapping controls used when BreakBeforeBraces is Custom.",
  },
  {
    key: "AllowShortFunctionsOnASingleLine",
    label: "Short functions",
    category: "braces",
    kind: "select",
    defaultValue: "All",
    choices: ["None", "InlineOnly", "Empty", "Inline", "All"],
    description: "Controls when short functions may stay on one line.",
  },
  {
    key: "AllowShortIfStatementsOnASingleLine",
    label: "Short if statements",
    category: "braces",
    kind: "select",
    defaultValue: "Never",
    choices: ["Never", "WithoutElse", "OnlyFirstIf", "AllIfsAndElse"],
    description: "Controls when short if statements may stay on one line.",
  },
  {
    key: "SortIncludes",
    label: "Sort includes",
    category: "includes",
    kind: "nested",
    defaultValue: {
      Enabled: true,
      IgnoreCase: false,
      IgnoreExtension: false,
    },
    fields: [
      {
        key: "Enabled",
        label: "Enabled",
        kind: "boolean",
        defaultValue: true,
        description: "Sorts include directives when enabled.",
      },
      {
        key: "IgnoreCase",
        label: "Ignore case",
        kind: "boolean",
        defaultValue: false,
        description: "Ignores case while sorting include directives.",
      },
      {
        key: "IgnoreExtension",
        label: "Ignore extension",
        kind: "boolean",
        defaultValue: false,
        description: "Ignores file extensions while sorting include directives.",
      },
    ],
    description: "Nested include sorting configuration.",
    since: "13",
  },
  {
    key: "IncludeBlocks",
    label: "Include blocks",
    category: "includes",
    kind: "select",
    defaultValue: "Preserve",
    choices: ["Preserve", "Merge", "Regroup"],
    description: "Controls whether separated include blocks are preserved, merged, or regrouped.",
  },
  {
    key: "IncludeCategories",
    label: "Include categories",
    category: "includes",
    kind: "list",
    defaultValue: [
      { Regex: "^<.*\\.h>", Priority: 1, SortPriority: 0, CaseSensitive: false },
      { Regex: "^<.*", Priority: 2, SortPriority: 0, CaseSensitive: false },
      { Regex: ".*", Priority: 3, SortPriority: 0, CaseSensitive: false },
    ],
    description: "Default regrouping categories emitted as a YAML list.",
  },
  {
    key: "NamespaceIndentation",
    label: "Namespace indentation",
    category: "indent",
    kind: "select",
    defaultValue: "None",
    choices: ["None", "Inner", "All"],
    description: "Controls indentation inside namespace declarations.",
  },
];

export const createDefaultConfig = (): FormatConfig =>
  Object.fromEntries(formatOptions.map((option) => [option.key, option.defaultValue]));
