export type ScalarOptionValue = string | number | boolean;
export interface OptionObjectValue {
  [key: string]: OptionValue;
}
export interface OptionListValue extends Array<OptionValue> {}
export type OptionValue = ScalarOptionValue | OptionObjectValue | OptionListValue;

export type OptionKind = "select" | "number" | "boolean" | "text" | "nested" | "list";

export type OptionCategory =
  | "base"
  | "alignment"
  | "indent"
  | "lineBreaks"
  | "braces"
  | "spacing"
  | "includes"
  | "comments"
  | "macros"
  | "penalties"
  | "languageCpp"
  | "languageObjC"
  | "languageJavaScript"
  | "languageJava"
  | "languageTableGen"
  | "languageVerilog"
  | "cleanup"
  | "literals"
  | "advanced";

export type ClangFormatLanguage =
  | "None"
  | "C"
  | "Cpp"
  | "CSharp"
  | "Java"
  | "JavaScript"
  | "Json"
  | "ObjC"
  | "Proto"
  | "TableGen"
  | "TextProto"
  | "Verilog";

export interface FormatOption {
  key: string;
  label: string;
  category: OptionCategory;
  kind: OptionKind;
  defaultValue: OptionValue;
  description: string;
  choices?: string[];
  allowCustomValue?: boolean;
  fields?: FormatOptionField[];
  min?: number;
  max?: number;
  step?: number;
  since?: string;
  deprecated?: string;
  supportedByFormatter?: boolean;
  languages?: ClangFormatLanguage[];
  dependsOn?: { key: string; value: string };
}

export type FormatConfig = Record<string, OptionValue>;

export type FormatOptionField = Omit<FormatOption, "category">;

export const optionCategories: OptionCategory[] = [
  "base",
  "alignment",
  "indent",
  "lineBreaks",
  "braces",
  "spacing",
  "includes",
  "comments",
  "macros",
  "penalties",
  "languageCpp",
  "languageObjC",
  "languageJavaScript",
  "languageJava",
  "languageTableGen",
  "languageVerilog",
  "cleanup",
  "literals",
  "advanced"
];

export const categoryLabels: Record<OptionCategory, string> = {
  "base": "Base",
  "alignment": "Alignment",
  "indent": "Indentation",
  "lineBreaks": "Line breaks",
  "braces": "Braces",
  "spacing": "Spacing",
  "includes": "Includes",
  "comments": "Comments",
  "macros": "Macros",
  "penalties": "Penalties",
  "languageCpp": "C++",
  "languageObjC": "Objective-C",
  "languageJavaScript": "JavaScript",
  "languageJava": "Java",
  "languageTableGen": "TableGen",
  "languageVerilog": "Verilog",
  "cleanup": "Cleanup",
  "literals": "Literals",
  "advanced": "Advanced"
};

export const formatOptions: FormatOption[] = [
  {
    "key": "BasedOnStyle",
    "label": "Based On Style",
    "category": "base",
    "kind": "select",
    "defaultValue": "LLVM",
    "description": "The style used for all options not specifically set in the configuration.",
    "choices": [
      "LLVM",
      "Google",
      "Chromium",
      "Mozilla",
      "WebKit",
      "Microsoft",
      "GNU",
      "InheritParentConfig"
    ],
    "allowCustomValue": true
  },
  {
    "key": "Language",
    "label": "Language",
    "category": "base",
    "kind": "select",
    "defaultValue": "Cpp",
    "description": "The language that this format style targets.",
    "choices": [
      "None",
      "C",
      "Cpp",
      "CSharp",
      "Java",
      "JavaScript",
      "Json",
      "ObjC",
      "Proto",
      "TableGen",
      "TextProto",
      "Verilog"
    ],
    "since": "3.5"
  },
  {
    "key": "AccessModifierOffset",
    "label": "Access Modifier Offset",
    "category": "indent",
    "kind": "number",
    "defaultValue": -2,
    "description": "The extra indent or outdent of access modifiers, e.g. `public:`.",
    "step": 1,
    "since": "3.3"
  },
  {
    "key": "AlignAfterOpenBracket",
    "label": "Align After Open Bracket",
    "category": "alignment",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `true`, horizontally aligns arguments after an open bracket.",
    "since": "3.8"
  },
  {
    "key": "AlignArrayOfStructures",
    "label": "Align Array Of Structures",
    "category": "alignment",
    "kind": "select",
    "defaultValue": "None",
    "description": "If not `None`, when using initialization for an array of structs aligns the fields into columns.",
    "choices": [
      "None",
      "Left",
      "Right"
    ],
    "since": "13"
  },
  {
    "key": "AlignConsecutiveAssignments",
    "label": "Align Consecutive Assignments",
    "category": "alignment",
    "kind": "nested",
    "defaultValue": {
      "Enabled": false,
      "AcrossEmptyLines": false,
      "AcrossComments": false,
      "AlignCompound": false,
      "AlignFunctionDeclarations": false,
      "AlignFunctionPointers": false,
      "PadOperators": true
    },
    "description": "Style of aligning consecutive assignments.",
    "fields": [
      {
        "key": "Enabled",
        "label": "Enabled",
        "kind": "boolean",
        "defaultValue": false,
        "description": "Enabled setting for AlignConsecutiveAssignments."
      },
      {
        "key": "AcrossEmptyLines",
        "label": "Across Empty Lines",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossEmptyLines setting for AlignConsecutiveAssignments."
      },
      {
        "key": "AcrossComments",
        "label": "Across Comments",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossComments setting for AlignConsecutiveAssignments."
      },
      {
        "key": "AlignCompound",
        "label": "Align Compound",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignCompound setting for AlignConsecutiveAssignments."
      },
      {
        "key": "AlignFunctionDeclarations",
        "label": "Align Function Declarations",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionDeclarations setting for AlignConsecutiveAssignments."
      },
      {
        "key": "AlignFunctionPointers",
        "label": "Align Function Pointers",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionPointers setting for AlignConsecutiveAssignments."
      },
      {
        "key": "PadOperators",
        "label": "Pad Operators",
        "kind": "boolean",
        "defaultValue": true,
        "description": "PadOperators setting for AlignConsecutiveAssignments."
      }
    ],
    "since": "3.8"
  },
  {
    "key": "AlignConsecutiveBitFields",
    "label": "Align Consecutive Bit Fields",
    "category": "alignment",
    "kind": "nested",
    "defaultValue": {
      "Enabled": false,
      "AcrossEmptyLines": false,
      "AcrossComments": false,
      "AlignCompound": false,
      "AlignFunctionDeclarations": false,
      "AlignFunctionPointers": false,
      "PadOperators": false
    },
    "description": "Style of aligning consecutive bit fields.",
    "fields": [
      {
        "key": "Enabled",
        "label": "Enabled",
        "kind": "boolean",
        "defaultValue": false,
        "description": "Enabled setting for AlignConsecutiveBitFields."
      },
      {
        "key": "AcrossEmptyLines",
        "label": "Across Empty Lines",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossEmptyLines setting for AlignConsecutiveBitFields."
      },
      {
        "key": "AcrossComments",
        "label": "Across Comments",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossComments setting for AlignConsecutiveBitFields."
      },
      {
        "key": "AlignCompound",
        "label": "Align Compound",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignCompound setting for AlignConsecutiveBitFields."
      },
      {
        "key": "AlignFunctionDeclarations",
        "label": "Align Function Declarations",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionDeclarations setting for AlignConsecutiveBitFields."
      },
      {
        "key": "AlignFunctionPointers",
        "label": "Align Function Pointers",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionPointers setting for AlignConsecutiveBitFields."
      },
      {
        "key": "PadOperators",
        "label": "Pad Operators",
        "kind": "boolean",
        "defaultValue": false,
        "description": "PadOperators setting for AlignConsecutiveBitFields."
      }
    ],
    "since": "11"
  },
  {
    "key": "AlignConsecutiveDeclarations",
    "label": "Align Consecutive Declarations",
    "category": "alignment",
    "kind": "nested",
    "defaultValue": {
      "Enabled": false,
      "AcrossEmptyLines": false,
      "AcrossComments": false,
      "AlignCompound": false,
      "AlignFunctionDeclarations": true,
      "AlignFunctionPointers": false,
      "PadOperators": false
    },
    "description": "Style of aligning consecutive declarations.",
    "fields": [
      {
        "key": "Enabled",
        "label": "Enabled",
        "kind": "boolean",
        "defaultValue": false,
        "description": "Enabled setting for AlignConsecutiveDeclarations."
      },
      {
        "key": "AcrossEmptyLines",
        "label": "Across Empty Lines",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossEmptyLines setting for AlignConsecutiveDeclarations."
      },
      {
        "key": "AcrossComments",
        "label": "Across Comments",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossComments setting for AlignConsecutiveDeclarations."
      },
      {
        "key": "AlignCompound",
        "label": "Align Compound",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignCompound setting for AlignConsecutiveDeclarations."
      },
      {
        "key": "AlignFunctionDeclarations",
        "label": "Align Function Declarations",
        "kind": "boolean",
        "defaultValue": true,
        "description": "AlignFunctionDeclarations setting for AlignConsecutiveDeclarations."
      },
      {
        "key": "AlignFunctionPointers",
        "label": "Align Function Pointers",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionPointers setting for AlignConsecutiveDeclarations."
      },
      {
        "key": "PadOperators",
        "label": "Pad Operators",
        "kind": "boolean",
        "defaultValue": false,
        "description": "PadOperators setting for AlignConsecutiveDeclarations."
      }
    ],
    "since": "3.8"
  },
  {
    "key": "AlignConsecutiveMacros",
    "label": "Align Consecutive Macros",
    "category": "alignment",
    "kind": "nested",
    "defaultValue": {
      "Enabled": false,
      "AcrossEmptyLines": false,
      "AcrossComments": false,
      "AlignCompound": false,
      "AlignFunctionDeclarations": false,
      "AlignFunctionPointers": false,
      "PadOperators": false
    },
    "description": "Style of aligning consecutive macro definitions.",
    "fields": [
      {
        "key": "Enabled",
        "label": "Enabled",
        "kind": "boolean",
        "defaultValue": false,
        "description": "Enabled setting for AlignConsecutiveMacros."
      },
      {
        "key": "AcrossEmptyLines",
        "label": "Across Empty Lines",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossEmptyLines setting for AlignConsecutiveMacros."
      },
      {
        "key": "AcrossComments",
        "label": "Across Comments",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossComments setting for AlignConsecutiveMacros."
      },
      {
        "key": "AlignCompound",
        "label": "Align Compound",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignCompound setting for AlignConsecutiveMacros."
      },
      {
        "key": "AlignFunctionDeclarations",
        "label": "Align Function Declarations",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionDeclarations setting for AlignConsecutiveMacros."
      },
      {
        "key": "AlignFunctionPointers",
        "label": "Align Function Pointers",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionPointers setting for AlignConsecutiveMacros."
      },
      {
        "key": "PadOperators",
        "label": "Pad Operators",
        "kind": "boolean",
        "defaultValue": false,
        "description": "PadOperators setting for AlignConsecutiveMacros."
      }
    ],
    "since": "9"
  },
  {
    "key": "AlignConsecutiveShortCaseStatements",
    "label": "Align Consecutive Short Case Statements",
    "category": "alignment",
    "kind": "nested",
    "defaultValue": {
      "Enabled": false,
      "AcrossEmptyLines": false,
      "AcrossComments": false,
      "AlignCaseArrows": false,
      "AlignCaseColons": false
    },
    "description": "Style of aligning consecutive short case labels. Only applies if `AllowShortCaseExpressionOnASingleLine` or `AllowShortCaseLabelsOnASingleLine` is `true`.",
    "fields": [
      {
        "key": "Enabled",
        "label": "Enabled",
        "kind": "boolean",
        "defaultValue": false,
        "description": "Enabled setting for AlignConsecutiveShortCaseStatements."
      },
      {
        "key": "AcrossEmptyLines",
        "label": "Across Empty Lines",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossEmptyLines setting for AlignConsecutiveShortCaseStatements."
      },
      {
        "key": "AcrossComments",
        "label": "Across Comments",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossComments setting for AlignConsecutiveShortCaseStatements."
      },
      {
        "key": "AlignCaseArrows",
        "label": "Align Case Arrows",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignCaseArrows setting for AlignConsecutiveShortCaseStatements."
      },
      {
        "key": "AlignCaseColons",
        "label": "Align Case Colons",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignCaseColons setting for AlignConsecutiveShortCaseStatements."
      }
    ],
    "since": "17"
  },
  {
    "key": "AlignConsecutiveTableGenBreakingDAGArgColons",
    "label": "Align Consecutive Table Gen Breaking DAGArg Colons",
    "category": "alignment",
    "kind": "nested",
    "defaultValue": {
      "Enabled": false,
      "AcrossEmptyLines": false,
      "AcrossComments": false,
      "AlignCompound": false,
      "AlignFunctionDeclarations": false,
      "AlignFunctionPointers": false,
      "PadOperators": false
    },
    "description": "Style of aligning consecutive TableGen DAGArg operator colons. If enabled, align the colon inside DAGArg which have line break inside. This works only when TableGenBreakInsideDAGArg is BreakElements or BreakAll and the DAGArg is not excepted by TableGenBreakingDAGArgOperators’s effect.",
    "fields": [
      {
        "key": "Enabled",
        "label": "Enabled",
        "kind": "boolean",
        "defaultValue": false,
        "description": "Enabled setting for AlignConsecutiveTableGenBreakingDAGArgColons."
      },
      {
        "key": "AcrossEmptyLines",
        "label": "Across Empty Lines",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossEmptyLines setting for AlignConsecutiveTableGenBreakingDAGArgColons."
      },
      {
        "key": "AcrossComments",
        "label": "Across Comments",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossComments setting for AlignConsecutiveTableGenBreakingDAGArgColons."
      },
      {
        "key": "AlignCompound",
        "label": "Align Compound",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignCompound setting for AlignConsecutiveTableGenBreakingDAGArgColons."
      },
      {
        "key": "AlignFunctionDeclarations",
        "label": "Align Function Declarations",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionDeclarations setting for AlignConsecutiveTableGenBreakingDAGArgColons."
      },
      {
        "key": "AlignFunctionPointers",
        "label": "Align Function Pointers",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionPointers setting for AlignConsecutiveTableGenBreakingDAGArgColons."
      },
      {
        "key": "PadOperators",
        "label": "Pad Operators",
        "kind": "boolean",
        "defaultValue": false,
        "description": "PadOperators setting for AlignConsecutiveTableGenBreakingDAGArgColons."
      }
    ],
    "since": "19"
  },
  {
    "key": "AlignConsecutiveTableGenCondOperatorColons",
    "label": "Align Consecutive Table Gen Cond Operator Colons",
    "category": "alignment",
    "kind": "nested",
    "defaultValue": {
      "Enabled": false,
      "AcrossEmptyLines": false,
      "AcrossComments": false,
      "AlignCompound": false,
      "AlignFunctionDeclarations": false,
      "AlignFunctionPointers": false,
      "PadOperators": false
    },
    "description": "Style of aligning consecutive TableGen cond operator colons. Align the colons of cases inside !cond operators.",
    "fields": [
      {
        "key": "Enabled",
        "label": "Enabled",
        "kind": "boolean",
        "defaultValue": false,
        "description": "Enabled setting for AlignConsecutiveTableGenCondOperatorColons."
      },
      {
        "key": "AcrossEmptyLines",
        "label": "Across Empty Lines",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossEmptyLines setting for AlignConsecutiveTableGenCondOperatorColons."
      },
      {
        "key": "AcrossComments",
        "label": "Across Comments",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossComments setting for AlignConsecutiveTableGenCondOperatorColons."
      },
      {
        "key": "AlignCompound",
        "label": "Align Compound",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignCompound setting for AlignConsecutiveTableGenCondOperatorColons."
      },
      {
        "key": "AlignFunctionDeclarations",
        "label": "Align Function Declarations",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionDeclarations setting for AlignConsecutiveTableGenCondOperatorColons."
      },
      {
        "key": "AlignFunctionPointers",
        "label": "Align Function Pointers",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionPointers setting for AlignConsecutiveTableGenCondOperatorColons."
      },
      {
        "key": "PadOperators",
        "label": "Pad Operators",
        "kind": "boolean",
        "defaultValue": false,
        "description": "PadOperators setting for AlignConsecutiveTableGenCondOperatorColons."
      }
    ],
    "since": "19"
  },
  {
    "key": "AlignConsecutiveTableGenDefinitionColons",
    "label": "Align Consecutive Table Gen Definition Colons",
    "category": "alignment",
    "kind": "nested",
    "defaultValue": {
      "Enabled": false,
      "AcrossEmptyLines": false,
      "AcrossComments": false,
      "AlignCompound": false,
      "AlignFunctionDeclarations": false,
      "AlignFunctionPointers": false,
      "PadOperators": false
    },
    "description": "Style of aligning consecutive TableGen definition colons. This aligns the inheritance colons of consecutive definitions.",
    "fields": [
      {
        "key": "Enabled",
        "label": "Enabled",
        "kind": "boolean",
        "defaultValue": false,
        "description": "Enabled setting for AlignConsecutiveTableGenDefinitionColons."
      },
      {
        "key": "AcrossEmptyLines",
        "label": "Across Empty Lines",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossEmptyLines setting for AlignConsecutiveTableGenDefinitionColons."
      },
      {
        "key": "AcrossComments",
        "label": "Across Comments",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AcrossComments setting for AlignConsecutiveTableGenDefinitionColons."
      },
      {
        "key": "AlignCompound",
        "label": "Align Compound",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignCompound setting for AlignConsecutiveTableGenDefinitionColons."
      },
      {
        "key": "AlignFunctionDeclarations",
        "label": "Align Function Declarations",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionDeclarations setting for AlignConsecutiveTableGenDefinitionColons."
      },
      {
        "key": "AlignFunctionPointers",
        "label": "Align Function Pointers",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AlignFunctionPointers setting for AlignConsecutiveTableGenDefinitionColons."
      },
      {
        "key": "PadOperators",
        "label": "Pad Operators",
        "kind": "boolean",
        "defaultValue": false,
        "description": "PadOperators setting for AlignConsecutiveTableGenDefinitionColons."
      }
    ],
    "since": "19"
  },
  {
    "key": "AlignEscapedNewlines",
    "label": "Align Escaped Newlines",
    "category": "alignment",
    "kind": "text",
    "defaultValue": "Right",
    "description": "Options for aligning backslashes in escaped newlines.",
    "choices": [
      "DontAlign",
      "Left",
      "Right",
      "LeftWithLastLine"
    ],
    "since": "5"
  },
  {
    "key": "AlignOperands",
    "label": "Align Operands",
    "category": "alignment",
    "kind": "select",
    "defaultValue": "Align",
    "description": "If `true`, horizontally align operands of binary and ternary expressions.",
    "choices": [
      "Align",
      "AlignAfterOperator",
      "DontAlign"
    ],
    "since": "3.5"
  },
  {
    "key": "AlignTrailingComments",
    "label": "Align Trailing Comments",
    "category": "alignment",
    "kind": "nested",
    "defaultValue": {
      "AlignPPAndNotPP": true,
      "Kind": "Always",
      "OverEmptyLines": 0
    },
    "description": "Control of trailing comments.",
    "fields": [
      {
        "key": "AlignPPAndNotPP",
        "label": "Align PPAnd Not PP",
        "kind": "boolean",
        "defaultValue": true,
        "description": "AlignPPAndNotPP setting for AlignTrailingComments."
      },
      {
        "key": "Kind",
        "label": "Kind",
        "kind": "text",
        "defaultValue": "Always",
        "description": "Kind setting for AlignTrailingComments.",
        "choices": [
          "Leave",
          "Always",
          "Never"
        ]
      },
      {
        "key": "OverEmptyLines",
        "label": "Over Empty Lines",
        "kind": "number",
        "defaultValue": 0,
        "description": "OverEmptyLines setting for AlignTrailingComments."
      }
    ],
    "since": "3.7"
  },
  {
    "key": "AllowAllArgumentsOnNextLine",
    "label": "Allow All Arguments On Next Line",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If a function call or braced initializer list doesn’t fit on a line, allow putting all arguments onto the next line, even if `BinPackArguments` is `false`.",
    "since": "9"
  },
  {
    "key": "AllowAllConstructorInitializersOnNextLine",
    "label": "Allow All Constructor Initializers On Next Line",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "This option is deprecated . See `NextLine` of `PackConstructorInitializers`.",
    "since": "9",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "AllowAllParametersOfDeclarationOnNextLine",
    "label": "Allow All Parameters Of Declaration On Next Line",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If the function declaration doesn’t fit on a line, allow putting all parameters of a function declaration onto the next line even if `BinPackParameters` is `OnePerLine`.",
    "since": "3.3"
  },
  {
    "key": "AllowBreakBeforeNoexceptSpecifier",
    "label": "Allow Break Before Noexcept Specifier",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "Never",
    "description": "Controls if there could be a line break before a `noexcept` specifier.",
    "choices": [
      "Never",
      "OnlyWithParen",
      "Always"
    ],
    "since": "18"
  },
  {
    "key": "AllowBreakBeforeQtProperty",
    "label": "Allow Break Before Qt Property",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Allow breaking before `Q_Property` keywords `READ`, `WRITE`, etc. as if they were preceded by a comma (`,`). This allows them to be formatted according to `BinPackParameters`.",
    "since": "22"
  },
  {
    "key": "AllowShortBlocksOnASingleLine",
    "label": "Allow Short Blocks On ASingle Line",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "Never",
    "description": "Dependent on the value, `while (true) { continue; }` can be put on a single line.",
    "choices": [
      "Never",
      "Empty",
      "Always"
    ],
    "since": "3.5"
  },
  {
    "key": "AllowShortCaseExpressionOnASingleLine",
    "label": "Allow Short Case Expression On ASingle Line",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "Whether to merge a short switch labeled rule into a single line.",
    "since": "19"
  },
  {
    "key": "AllowShortCaseLabelsOnASingleLine",
    "label": "Allow Short Case Labels On ASingle Line",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, short case labels will be contracted to a single line.",
    "since": "3.6"
  },
  {
    "key": "AllowShortCompoundRequirementOnASingleLine",
    "label": "Allow Short Compound Requirement On ASingle Line",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "Allow short compound requirement on a single line.",
    "since": "18"
  },
  {
    "key": "AllowShortEnumsOnASingleLine",
    "label": "Allow Short Enums On ASingle Line",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "Allow short enums on a single line.",
    "since": "11"
  },
  {
    "key": "AllowShortFunctionsOnASingleLine",
    "label": "Allow Short Functions On ASingle Line",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "All",
    "description": "Dependent on the value, `int f() { return 0; }` can be put on a single line.",
    "choices": [
      "None",
      "InlineOnly",
      "Empty",
      "Inline",
      "All"
    ],
    "since": "3.5"
  },
  {
    "key": "AllowShortIfStatementsOnASingleLine",
    "label": "Allow Short If Statements On ASingle Line",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "Never",
    "description": "Dependent on the value, `if (a) return;` can be put on a single line.",
    "choices": [
      "Never",
      "WithoutElse",
      "OnlyFirstIf",
      "AllIfsAndElse"
    ],
    "since": "3.3"
  },
  {
    "key": "AllowShortLambdasOnASingleLine",
    "label": "Allow Short Lambdas On ASingle Line",
    "category": "lineBreaks",
    "kind": "select",
    "defaultValue": "All",
    "description": "Dependent on the value, `auto lambda []() { return 0; }` can be put on a single line.",
    "choices": [
      "None",
      "Empty",
      "Inline",
      "All"
    ],
    "since": "9"
  },
  {
    "key": "AllowShortLoopsOnASingleLine",
    "label": "Allow Short Loops On ASingle Line",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, `while (true) continue;` can be put on a single line.",
    "since": "3.7"
  },
  {
    "key": "AllowShortNamespacesOnASingleLine",
    "label": "Allow Short Namespaces On ASingle Line",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, `namespace a { class b; }` can be put on a single line.",
    "since": "20"
  },
  {
    "key": "AllowShortRecordOnASingleLine",
    "label": "Allow Short Record On ASingle Line",
    "category": "lineBreaks",
    "kind": "select",
    "defaultValue": "",
    "description": "Dependent on the value, `struct bar { int i; };` can be put on a single line.",
    "choices": [
      "",
      "Never",
      "EmptyAndAttached",
      "Empty",
      "Always"
    ],
    "since": "23",
    "supportedByFormatter": false
  },
  {
    "key": "AlwaysBreakAfterDefinitionReturnType",
    "label": "Always Break After Definition Return Type",
    "category": "lineBreaks",
    "kind": "select",
    "defaultValue": "None",
    "description": "The function definition return type breaking style to use. This option is deprecated and is retained for backwards compatibility.",
    "choices": [
      "None",
      "All",
      "TopLevel"
    ],
    "since": "3.7",
    "deprecated": "true"
  },
  {
    "key": "AlwaysBreakAfterReturnType",
    "label": "Always Break After Return Type",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "",
    "description": "This option is renamed to `BreakAfterReturnType`.",
    "since": "3.8",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "AlwaysBreakBeforeMultilineStrings",
    "label": "Always Break Before Multiline Strings",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, always break before multiline string literals.",
    "since": "3.4"
  },
  {
    "key": "AlwaysBreakTemplateDeclarations",
    "label": "Always Break Template Declarations",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "",
    "description": "This option is renamed to `BreakTemplateDeclarations`.",
    "since": "3.4",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "AttributeMacros",
    "label": "Attribute Macros",
    "category": "macros",
    "kind": "list",
    "defaultValue": [
      "__capability"
    ],
    "description": "A vector of strings that should be interpreted as attributes/qualifiers instead of identifiers. This can be useful for language extensions or static analyzer annotations.",
    "since": "12"
  },
  {
    "key": "BinPackArguments",
    "label": "Bin Pack Arguments",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "This option is deprecated . See `BinPack` of `PackArguments`.",
    "since": "3.7",
    "deprecated": "true"
  },
  {
    "key": "BinPackLongBracedList",
    "label": "Bin Pack Long Braced List",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `BinPackLongBracedList` is `true` it overrides `BinPackArguments` if there are 20 or more items in a braced initializer list.",
    "since": "21"
  },
  {
    "key": "BinPackParameters",
    "label": "Bin Pack Parameters",
    "category": "lineBreaks",
    "kind": "select",
    "defaultValue": "BinPack",
    "description": "This option is deprecated . See `BinPack` of `PackParameters`.",
    "choices": [
      "BinPack",
      "OnePerLine",
      "AlwaysOnePerLine",
      "UseBreakAfter"
    ],
    "since": "3.7",
    "deprecated": "true"
  },
  {
    "key": "BitFieldColonSpacing",
    "label": "Bit Field Colon Spacing",
    "category": "advanced",
    "kind": "text",
    "defaultValue": "Both",
    "description": "The BitFieldColonSpacingStyle to use for bitfields.",
    "choices": [
      "Both",
      "None",
      "Before",
      "After"
    ],
    "since": "12"
  },
  {
    "key": "BraceWrapping",
    "label": "Brace Wrapping",
    "category": "braces",
    "kind": "nested",
    "defaultValue": {
      "AfterCaseLabel": false,
      "AfterClass": false,
      "AfterControlStatement": "Never",
      "AfterEnum": false,
      "AfterExternBlock": false,
      "AfterFunction": false,
      "AfterNamespace": false,
      "AfterObjCDeclaration": false,
      "AfterStruct": false,
      "AfterUnion": false,
      "BeforeCatch": false,
      "BeforeElse": false,
      "BeforeLambdaBody": false,
      "BeforeWhile": false,
      "IndentBraces": false,
      "SplitEmptyFunction": true,
      "SplitEmptyRecord": true,
      "SplitEmptyNamespace": true
    },
    "description": "Control of individual brace wrapping cases.",
    "fields": [
      {
        "key": "AfterCaseLabel",
        "label": "After Case Label",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterCaseLabel setting for BraceWrapping."
      },
      {
        "key": "AfterClass",
        "label": "After Class",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterClass setting for BraceWrapping."
      },
      {
        "key": "AfterControlStatement",
        "label": "After Control Statement",
        "kind": "text",
        "defaultValue": "Never",
        "description": "AfterControlStatement setting for BraceWrapping.",
        "choices": [
          "Never",
          "MultiLine",
          "Always"
        ]
      },
      {
        "key": "AfterEnum",
        "label": "After Enum",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterEnum setting for BraceWrapping."
      },
      {
        "key": "AfterExternBlock",
        "label": "After Extern Block",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterExternBlock setting for BraceWrapping."
      },
      {
        "key": "AfterFunction",
        "label": "After Function",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterFunction setting for BraceWrapping."
      },
      {
        "key": "AfterNamespace",
        "label": "After Namespace",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterNamespace setting for BraceWrapping."
      },
      {
        "key": "AfterObjCDeclaration",
        "label": "After ObjCDeclaration",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterObjCDeclaration setting for BraceWrapping."
      },
      {
        "key": "AfterStruct",
        "label": "After Struct",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterStruct setting for BraceWrapping."
      },
      {
        "key": "AfterUnion",
        "label": "After Union",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterUnion setting for BraceWrapping."
      },
      {
        "key": "BeforeCatch",
        "label": "Before Catch",
        "kind": "boolean",
        "defaultValue": false,
        "description": "BeforeCatch setting for BraceWrapping."
      },
      {
        "key": "BeforeElse",
        "label": "Before Else",
        "kind": "boolean",
        "defaultValue": false,
        "description": "BeforeElse setting for BraceWrapping."
      },
      {
        "key": "BeforeLambdaBody",
        "label": "Before Lambda Body",
        "kind": "boolean",
        "defaultValue": false,
        "description": "BeforeLambdaBody setting for BraceWrapping."
      },
      {
        "key": "BeforeWhile",
        "label": "Before While",
        "kind": "boolean",
        "defaultValue": false,
        "description": "BeforeWhile setting for BraceWrapping."
      },
      {
        "key": "IndentBraces",
        "label": "Indent Braces",
        "kind": "boolean",
        "defaultValue": false,
        "description": "IndentBraces setting for BraceWrapping."
      },
      {
        "key": "SplitEmptyFunction",
        "label": "Split Empty Function",
        "kind": "boolean",
        "defaultValue": true,
        "description": "SplitEmptyFunction setting for BraceWrapping."
      },
      {
        "key": "SplitEmptyRecord",
        "label": "Split Empty Record",
        "kind": "boolean",
        "defaultValue": true,
        "description": "SplitEmptyRecord setting for BraceWrapping."
      },
      {
        "key": "SplitEmptyNamespace",
        "label": "Split Empty Namespace",
        "kind": "boolean",
        "defaultValue": true,
        "description": "SplitEmptyNamespace setting for BraceWrapping."
      }
    ],
    "since": "3.8",
    "dependsOn": { "key": "BreakBeforeBraces", "value": "Custom" }
  },
  {
    "key": "BracedInitializerIndentWidth",
    "label": "Braced Initializer Indent Width",
    "category": "indent",
    "kind": "number",
    "defaultValue": -1,
    "description": "The number of columns to use to indent the contents of braced init lists. If unset or negative, `ContinuationIndentWidth` is used.",
    "step": 1,
    "since": "17"
  },
  {
    "key": "BreakAdjacentStringLiterals",
    "label": "Break Adjacent String Literals",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "Break between adjacent string literals.",
    "since": "18"
  },
  {
    "key": "BreakAfterAttributes",
    "label": "Break After Attributes",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "Leave",
    "description": "Break after a group of C++11 attributes before variable or function (including constructor/destructor) declaration/definition names or before control statements, i.e. `if`, `switch` (including `case` and `default` labels), `for`, and `while` statements.",
    "choices": [
      "Leave",
      "Always",
      "LeaveAll",
      "Never"
    ],
    "since": "16",
    "deprecated": "true"
  },
  {
    "key": "BreakAfterJavaFieldAnnotations",
    "label": "Break After Java Field Annotations",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Break after each annotation on a field in Java files.",
    "since": "3.8"
  },
  {
    "key": "BreakAfterOpenBracketBracedList",
    "label": "Break After Open Bracket Braced List",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break after the left bracket of a braced initializer list (when `Cpp11BracedListStyle` is `true`) when the list exceeds the column limit.",
    "since": "22"
  },
  {
    "key": "BreakAfterOpenBracketFunction",
    "label": "Break After Open Bracket Function",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break after the left parenthesis of a function (declaration, definition, call) when the parameters exceed the column limit.",
    "since": "22"
  },
  {
    "key": "BreakAfterOpenBracketIf",
    "label": "Break After Open Bracket If",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break after the left parenthesis of an if control statement when the expression exceeds the column limit.",
    "since": "22"
  },
  {
    "key": "BreakAfterOpenBracketLoop",
    "label": "Break After Open Bracket Loop",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break after the left parenthesis of a loop control statement when the expression exceeds the column limit.",
    "since": "22"
  },
  {
    "key": "BreakAfterOpenBracketSwitch",
    "label": "Break After Open Bracket Switch",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break after the left parenthesis of a switch control statement when the expression exceeds the column limit.",
    "since": "22"
  },
  {
    "key": "BreakAfterReturnType",
    "label": "Break After Return Type",
    "category": "lineBreaks",
    "kind": "select",
    "defaultValue": "None",
    "description": "The function declaration return type breaking style to use.",
    "choices": [
      "None",
      "Automatic",
      "ExceptShortType",
      "All",
      "TopLevel",
      "AllDefinitions",
      "TopLevelDefinitions"
    ],
    "since": "19",
    "deprecated": "true"
  },
  {
    "key": "BreakArrays",
    "label": "Break Arrays",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `true`, clang-format will always break after a Json array `[` otherwise it will scan until the closing `]` to determine if it should add newlines between elements (prettier compatible).",
    "since": "16"
  },
  {
    "key": "BreakBeforeBinaryOperators",
    "label": "Break Before Binary Operators",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "None",
    "description": "The way to wrap binary operators.",
    "choices": [
      "None",
      "NonAssignment",
      "All"
    ],
    "since": "3.6"
  },
  {
    "key": "BreakBeforeBraces",
    "label": "Break Before Braces",
    "category": "lineBreaks",
    "kind": "select",
    "defaultValue": "Attach",
    "description": "The brace breaking style to use.",
    "choices": [
      "Attach",
      "Linux",
      "Mozilla",
      "Stroustrup",
      "Allman",
      "Whitesmiths",
      "GNU",
      "WebKit",
      "Custom"
    ],
    "since": "3.7"
  },
  {
    "key": "BreakBeforeCloseBracketBracedList",
    "label": "Break Before Close Bracket Braced List",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break before the right bracket of a braced initializer list (when `Cpp11BracedListStyle` is `true`) when the list exceeds the column limit. The break before the right bracket is only made if there is a break after the opening bracket.",
    "since": "22"
  },
  {
    "key": "BreakBeforeCloseBracketFunction",
    "label": "Break Before Close Bracket Function",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break before the right parenthesis of a function (declaration, definition, call) when the parameters exceed the column limit.",
    "since": "22"
  },
  {
    "key": "BreakBeforeCloseBracketIf",
    "label": "Break Before Close Bracket If",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break before the right parenthesis of an if control statement when the expression exceeds the column limit. The break before the closing parenthesis is only made if there is a break after the opening parenthesis.",
    "since": "22"
  },
  {
    "key": "BreakBeforeCloseBracketLoop",
    "label": "Break Before Close Bracket Loop",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break before the right parenthesis of a loop control statement when the expression exceeds the column limit. The break before the closing parenthesis is only made if there is a break after the opening parenthesis.",
    "since": "22"
  },
  {
    "key": "BreakBeforeCloseBracketSwitch",
    "label": "Break Before Close Bracket Switch",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Force break before the right parenthesis of a switch control statement when the expression exceeds the column limit. The break before the closing parenthesis is only made if there is a break after the opening parenthesis.",
    "since": "22"
  },
  {
    "key": "BreakBeforeConceptDeclarations",
    "label": "Break Before Concept Declarations",
    "category": "lineBreaks",
    "kind": "select",
    "defaultValue": "Always",
    "description": "The concept declaration style to use.",
    "choices": [
      "Never",
      "Allowed",
      "Always"
    ],
    "since": "12"
  },
  {
    "key": "BreakBeforeInlineASMColon",
    "label": "Break Before Inline ASMColon",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "OnlyMultiline",
    "description": "The inline ASM colon style to use.",
    "choices": [
      "Never",
      "OnlyMultiline",
      "Always"
    ],
    "since": "16"
  },
  {
    "key": "BreakBeforeTemplateCloser",
    "label": "Break Before Template Closer",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, break before a template closing bracket (`>`) when there is a line break after the matching opening bracket (`<`).",
    "since": "21"
  },
  {
    "key": "BreakBeforeTernaryOperators",
    "label": "Break Before Ternary Operators",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `true`, ternary operators will be placed after line breaks.",
    "since": "3.7"
  },
  {
    "key": "BreakBinaryOperations",
    "label": "Break Binary Operations",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "Never",
    "description": "The break binary operations style to use.",
    "choices": [
      "Never",
      "OnePerLine",
      "RespectPrecedence"
    ],
    "since": "20"
  },
  {
    "key": "BreakConstructorInitializers",
    "label": "Break Constructor Initializers",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "BeforeColon",
    "description": "The break constructor initializers style to use.",
    "choices": [
      "BeforeColon",
      "BeforeComma",
      "AfterColon",
      "AfterComma"
    ],
    "since": "5"
  },
  {
    "key": "BreakFunctionDefinitionParameters",
    "label": "Break Function Definition Parameters",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, clang-format will always break before function definition parameters.",
    "since": "19"
  },
  {
    "key": "BreakInheritanceList",
    "label": "Break Inheritance List",
    "category": "lineBreaks",
    "kind": "list",
    "defaultValue": "BeforeColon",
    "description": "The inheritance list style to use.",
    "since": "7"
  },
  {
    "key": "BreakStringLiterals",
    "label": "Break String Literals",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": true,
    "description": "Allow breaking string literals when formatting.",
    "since": "3.9"
  },
  {
    "key": "BreakTemplateDeclarations",
    "label": "Break Template Declarations",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "MultiLine",
    "description": "The template declaration breaking style to use.",
    "choices": [
      "Leave",
      "No",
      "MultiLine",
      "Yes"
    ],
    "since": "19"
  },
  {
    "key": "ColumnLimit",
    "label": "Column Limit",
    "category": "lineBreaks",
    "kind": "number",
    "defaultValue": 80,
    "description": "The column limit.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "CommentPragmas",
    "label": "Comment Pragmas",
    "category": "comments",
    "kind": "text",
    "defaultValue": "^ IWYU pragma:",
    "description": "A regular expression that describes comments with special meaning, which should not be split into lines or otherwise changed.",
    "since": "3.7"
  },
  {
    "key": "CompactNamespaces",
    "label": "Compact Namespaces",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, consecutive namespace declarations will be on the same line. If `false`, each namespace is declared on a new line.",
    "since": "5"
  },
  {
    "key": "ConstructorInitializerAllOnOneLineOrOnePerLine",
    "label": "Constructor Initializer All On One Line Or One Per Line",
    "category": "braces",
    "kind": "boolean",
    "defaultValue": false,
    "description": "This option is deprecated . See `CurrentLine` of `PackConstructorInitializers`.",
    "since": "3.7",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "ConstructorInitializerIndentWidth",
    "label": "Constructor Initializer Indent Width",
    "category": "indent",
    "kind": "number",
    "defaultValue": 4,
    "description": "The number of characters to use for indentation of constructor initializer lists as well as inheritance lists.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "ContinuationIndentWidth",
    "label": "Continuation Indent Width",
    "category": "indent",
    "kind": "number",
    "defaultValue": 4,
    "description": "Indent width for line continuations.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "Cpp11BracedListStyle",
    "label": "Cpp11 Braced List Style",
    "category": "braces",
    "kind": "select",
    "defaultValue": "AlignFirstComment",
    "description": "The style to handle braced lists.",
    "choices": [
      "AlignFirstComment",
      "FunctionCall",
      "Block"
    ],
    "since": "3.4"
  },
  {
    "key": "DeriveLineEnding",
    "label": "Derive Line Ending",
    "category": "advanced",
    "kind": "boolean",
    "defaultValue": false,
    "description": "This option is deprecated . See `DeriveLF` and `DeriveCRLF` of `LineEnding`.",
    "since": "10",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "DerivePointerAlignment",
    "label": "Derive Pointer Alignment",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, analyze the formatted file for the most common alignment of `&` and `*`. Pointer and reference alignment styles are going to be updated according to the preferences found in the file. `PointerAlignment` is then used only as fallback.",
    "since": "3.7"
  },
  {
    "key": "DisableFormat",
    "label": "Disable Format",
    "category": "base",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Disables formatting completely.",
    "since": "3.7"
  },
  {
    "key": "EmptyLineAfterAccessModifier",
    "label": "Empty Line After Access Modifier",
    "category": "advanced",
    "kind": "select",
    "defaultValue": "Never",
    "description": "Defines when to put an empty line after access modifiers. `EmptyLineBeforeAccessModifier` configuration handles the number of empty lines between two access modifiers.",
    "choices": [
      "Never",
      "Leave",
      "Always"
    ],
    "since": "13"
  },
  {
    "key": "EmptyLineBeforeAccessModifier",
    "label": "Empty Line Before Access Modifier",
    "category": "advanced",
    "kind": "select",
    "defaultValue": "LogicalBlock",
    "description": "Defines in which cases to put empty line before access modifiers.",
    "choices": [
      "LogicalBlock",
      "Never",
      "Leave",
      "Always"
    ],
    "since": "12"
  },
  {
    "key": "EnumTrailingComma",
    "label": "Enum Trailing Comma",
    "category": "advanced",
    "kind": "text",
    "defaultValue": "Leave",
    "description": "Insert a comma (if missing) or remove the comma at the end of an `enum` enumerator list.",
    "choices": [
      "Leave",
      "Insert",
      "Remove"
    ],
    "since": "21"
  },
  {
    "key": "ExperimentalAutoDetectBinPacking",
    "label": "Experimental Auto Detect Bin Packing",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, clang-format detects whether function calls and definitions are formatted with one parameter per line.",
    "since": "3.7"
  },
  {
    "key": "FixNamespaceComments",
    "label": "Fix Namespace Comments",
    "category": "comments",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `true`, clang-format adds missing namespace end comments for namespaces and fixes invalid existing ones. This doesn’t affect short namespaces, which are controlled by `ShortNamespaceLines`.",
    "since": "5"
  },
  {
    "key": "ForEachMacros",
    "label": "For Each Macros",
    "category": "macros",
    "kind": "list",
    "defaultValue": [
      "foreach",
      "Q_FOREACH",
      "BOOST_FOREACH"
    ],
    "description": "A vector of macros that should be interpreted as foreach loops instead of as function calls.",
    "since": "3.7"
  },
  {
    "key": "IfMacros",
    "label": "If Macros",
    "category": "macros",
    "kind": "list",
    "defaultValue": [
      "KJ_IF_MAYBE"
    ],
    "description": "A vector of macros that should be interpreted as conditionals instead of as function calls.",
    "since": "13"
  },
  {
    "key": "IncludeBlocks",
    "label": "Include Blocks",
    "category": "includes",
    "kind": "text",
    "defaultValue": "Preserve",
    "description": "Dependent on the value, multiple `#include` blocks can be sorted as one and divided based on category.",
    "choices": [
      "Preserve",
      "Merge",
      "Regroup"
    ],
    "since": "6"
  },
  {
    "key": "IncludeCategories",
    "label": "Include Categories",
    "category": "includes",
    "kind": "list",
    "defaultValue": [
      {
        "Regex": "^\"(llvm|llvm-c|clang|clang-c)/",
        "Priority": 2,
        "SortPriority": 0,
        "CaseSensitive": false
      },
      {
        "Regex": "^(<|\"(gtest|gmock|isl|json)/)",
        "Priority": 3,
        "SortPriority": 0,
        "CaseSensitive": false
      },
      {
        "Regex": ".*",
        "Priority": 1,
        "SortPriority": 0,
        "CaseSensitive": false
      }
    ],
    "description": "Regular expressions denoting the different `#include` categories used for ordering `#includes`.",
    "since": "3.8"
  },
  {
    "key": "IncludeIsMainRegex",
    "label": "Include Is Main Regex",
    "category": "includes",
    "kind": "text",
    "defaultValue": "(Test)?$",
    "description": "Specify a regular expression of suffixes that are allowed in the file-to-main-include mapping.",
    "since": "3.9"
  },
  {
    "key": "IncludeIsMainSourceRegex",
    "label": "Include Is Main Source Regex",
    "category": "includes",
    "kind": "text",
    "defaultValue": "",
    "description": "Specify a regular expression for files being formatted that are allowed to be considered “main” in the file-to-main-include mapping.",
    "since": "10"
  },
  {
    "key": "IndentAccessModifiers",
    "label": "Indent Access Modifiers",
    "category": "indent",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Specify whether access modifiers should have their own indentation level.",
    "since": "13"
  },
  {
    "key": "IndentCaseBlocks",
    "label": "Indent Case Blocks",
    "category": "indent",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Indent case label blocks one level from the case label.",
    "since": "11"
  },
  {
    "key": "IndentCaseLabels",
    "label": "Indent Case Labels",
    "category": "indent",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Indent case labels one level from the switch statement.",
    "since": "3.3"
  },
  {
    "key": "IndentExportBlock",
    "label": "Indent Export Block",
    "category": "indent",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `true`, clang-format will indent the body of an `export { ... }` block. This doesn’t affect the formatting of anything else related to exported declarations.",
    "since": "20"
  },
  {
    "key": "IndentExternBlock",
    "label": "Indent Extern Block",
    "category": "indent",
    "kind": "text",
    "defaultValue": "AfterExternBlock",
    "description": "IndentExternBlockStyle is the type of indenting of extern blocks.",
    "choices": [
      "AfterExternBlock",
      "NoIndent",
      "Indent"
    ],
    "since": "11"
  },
  {
    "key": "IndentGotoLabels",
    "label": "Indent Goto Labels",
    "category": "indent",
    "kind": "boolean",
    "defaultValue": true,
    "description": "The goto label indenting style to use.",
    "since": "10"
  },
  {
    "key": "IndentPPDirectives",
    "label": "Indent PPDirectives",
    "category": "indent",
    "kind": "text",
    "defaultValue": "None",
    "description": "The preprocessor directive indenting style to use.",
    "choices": [
      "None",
      "AfterHash",
      "BeforeHash",
      "Leave"
    ],
    "since": "6"
  },
  {
    "key": "IndentRequiresClause",
    "label": "Indent Requires Clause",
    "category": "indent",
    "kind": "boolean",
    "defaultValue": true,
    "description": "Indent the requires clause in a template. This only applies when `RequiresClausePosition` is `OwnLine`, `OwnLineWithBrace`, or `WithFollowing`.",
    "since": "15"
  },
  {
    "key": "IndentWidth",
    "label": "Indent Width",
    "category": "indent",
    "kind": "number",
    "defaultValue": 2,
    "description": "The number of columns to use for indentation.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "IndentWrappedFunctionNames",
    "label": "Indent Wrapped Function Names",
    "category": "indent",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Indent if a function definition or declaration is wrapped after the type.",
    "since": "3.7"
  },
  {
    "key": "InsertBraces",
    "label": "Insert Braces",
    "category": "braces",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Insert braces after control statements (`if`, `else`, `for`, `do`, and `while`) in C++ unless the control statements are inside macro definitions or the braces would enclose preprocessor directives.",
    "since": "15"
  },
  {
    "key": "InsertNewlineAtEOF",
    "label": "Insert Newline At EOF",
    "category": "cleanup",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Insert a newline at end of file if missing.",
    "since": "16"
  },
  {
    "key": "InsertTrailingCommas",
    "label": "Insert Trailing Commas",
    "category": "cleanup",
    "kind": "select",
    "defaultValue": "None",
    "description": "If set to `TCS_Wrapped` will insert trailing commas in container literals (arrays and objects) that wrap across multiple lines. It is currently only available for JavaScript and disabled by default `TCS_None`. `InsertTrailingCommas` cannot be used together with `BinPackArguments` as inserting the comma disables bin-packing.",
    "choices": [
      "None",
      "Wrapped"
    ],
    "since": "11"
  },
  {
    "key": "IntegerLiteralSeparator",
    "label": "Integer Literal Separator",
    "category": "literals",
    "kind": "nested",
    "defaultValue": {
      "Binary": 0,
      "BinaryMinDigitsInsert": 0,
      "BinaryMaxDigitsRemove": 0,
      "Decimal": 0,
      "DecimalMinDigitsInsert": 0,
      "DecimalMaxDigitsRemove": 0,
      "Hex": 0,
      "HexMinDigitsInsert": 0,
      "HexMaxDigitsRemove": 0,
      "BinaryMinDigits": 0,
      "DecimalMinDigits": 0,
      "HexMinDigits": 0
    },
    "description": "Format integer literal separators (`'` for C/C++ and `_` for C#, Java, and JavaScript).",
    "fields": [
      {
        "key": "Binary",
        "label": "Binary",
        "kind": "number",
        "defaultValue": 0,
        "description": "Binary setting for IntegerLiteralSeparator."
      },
      {
        "key": "BinaryMinDigitsInsert",
        "label": "Binary Min Digits Insert",
        "kind": "number",
        "defaultValue": 0,
        "description": "BinaryMinDigitsInsert setting for IntegerLiteralSeparator."
      },
      {
        "key": "BinaryMaxDigitsRemove",
        "label": "Binary Max Digits Remove",
        "kind": "number",
        "defaultValue": 0,
        "description": "BinaryMaxDigitsRemove setting for IntegerLiteralSeparator."
      },
      {
        "key": "Decimal",
        "label": "Decimal",
        "kind": "number",
        "defaultValue": 0,
        "description": "Decimal setting for IntegerLiteralSeparator."
      },
      {
        "key": "DecimalMinDigitsInsert",
        "label": "Decimal Min Digits Insert",
        "kind": "number",
        "defaultValue": 0,
        "description": "DecimalMinDigitsInsert setting for IntegerLiteralSeparator."
      },
      {
        "key": "DecimalMaxDigitsRemove",
        "label": "Decimal Max Digits Remove",
        "kind": "number",
        "defaultValue": 0,
        "description": "DecimalMaxDigitsRemove setting for IntegerLiteralSeparator."
      },
      {
        "key": "Hex",
        "label": "Hex",
        "kind": "number",
        "defaultValue": 0,
        "description": "Hex setting for IntegerLiteralSeparator."
      },
      {
        "key": "HexMinDigitsInsert",
        "label": "Hex Min Digits Insert",
        "kind": "number",
        "defaultValue": 0,
        "description": "HexMinDigitsInsert setting for IntegerLiteralSeparator."
      },
      {
        "key": "HexMaxDigitsRemove",
        "label": "Hex Max Digits Remove",
        "kind": "number",
        "defaultValue": 0,
        "description": "HexMaxDigitsRemove setting for IntegerLiteralSeparator."
      },
      {
        "key": "BinaryMinDigits",
        "label": "Binary Min Digits",
        "kind": "number",
        "defaultValue": 0,
        "description": "BinaryMinDigits setting for IntegerLiteralSeparator."
      },
      {
        "key": "DecimalMinDigits",
        "label": "Decimal Min Digits",
        "kind": "number",
        "defaultValue": 0,
        "description": "DecimalMinDigits setting for IntegerLiteralSeparator."
      },
      {
        "key": "HexMinDigits",
        "label": "Hex Min Digits",
        "kind": "number",
        "defaultValue": 0,
        "description": "HexMinDigits setting for IntegerLiteralSeparator."
      }
    ],
    "since": "16",
    "deprecated": "true"
  },
  {
    "key": "JavaImportGroups",
    "label": "Java Import Groups",
    "category": "languageJava",
    "kind": "list",
    "defaultValue": [],
    "description": "A vector of prefixes ordered by the desired groups for Java imports.",
    "since": "8",
    "supportedByFormatter": false
  },
  {
    "key": "JavaScriptQuotes",
    "label": "Java Script Quotes",
    "category": "languageJavaScript",
    "kind": "text",
    "defaultValue": "Leave",
    "description": "The JavaScriptQuoteStyle to use for JavaScript strings.",
    "choices": [
      "Leave",
      "Single",
      "Double"
    ],
    "since": "3.9"
  },
  {
    "key": "JavaScriptWrapImports",
    "label": "Java Script Wrap Imports",
    "category": "languageJavaScript",
    "kind": "boolean",
    "defaultValue": true,
    "description": "Whether to wrap JavaScript import/export statements.",
    "since": "3.9"
  },
  {
    "key": "KeepEmptyLines",
    "label": "Keep Empty Lines",
    "category": "lineBreaks",
    "kind": "nested",
    "defaultValue": {
      "AtEndOfFile": false,
      "AtStartOfBlock": true,
      "AtStartOfFile": true
    },
    "description": "Which empty lines are kept. See `MaxEmptyLinesToKeep` for how many consecutive empty lines are kept.",
    "fields": [
      {
        "key": "AtEndOfFile",
        "label": "At End Of File",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AtEndOfFile setting for KeepEmptyLines."
      },
      {
        "key": "AtStartOfBlock",
        "label": "At Start Of Block",
        "kind": "boolean",
        "defaultValue": true,
        "description": "AtStartOfBlock setting for KeepEmptyLines."
      },
      {
        "key": "AtStartOfFile",
        "label": "At Start Of File",
        "kind": "boolean",
        "defaultValue": true,
        "description": "AtStartOfFile setting for KeepEmptyLines."
      }
    ],
    "since": "19"
  },
  {
    "key": "KeepEmptyLinesAtEOF",
    "label": "Keep Empty Lines At EOF",
    "category": "advanced",
    "kind": "boolean",
    "defaultValue": false,
    "description": "This option is deprecated . See `AtEndOfFile` of `KeepEmptyLines`.",
    "since": "17",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "KeepEmptyLinesAtTheStartOfBlocks",
    "label": "Keep Empty Lines At The Start Of Blocks",
    "category": "advanced",
    "kind": "boolean",
    "defaultValue": false,
    "description": "This option is deprecated . See `AtStartOfBlock` of `KeepEmptyLines`.",
    "since": "3.7",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "KeepFormFeed",
    "label": "Keep Form Feed",
    "category": "lineBreaks",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Keep the form feed character if it’s immediately preceded and followed by a newline. Multiple form feeds and newlines within a whitespace range are replaced with a single newline and form feed followed by the remaining newlines. (See www.gnu.org/prep/standards/html_node/Formatting.html#:~:text=formfeed.)",
    "since": "20"
  },
  {
    "key": "LambdaBodyIndentation",
    "label": "Lambda Body Indentation",
    "category": "advanced",
    "kind": "text",
    "defaultValue": "Signature",
    "description": "The indentation style of lambda bodies. `Signature` (the default) causes the lambda body to be indented one additional level relative to the indentation level of the signature. `OuterScope` forces the lambda body to be indented one additional level relative to the parent scope containing the lambda signature.",
    "choices": [
      "Signature",
      "OuterScope"
    ],
    "since": "13"
  },
  {
    "key": "LineEnding",
    "label": "Line Ending",
    "category": "lineBreaks",
    "kind": "select",
    "defaultValue": "DeriveLF",
    "description": "Line ending style (`\\n` or `\\r\\n`) to use.",
    "choices": [
      "LF",
      "CRLF",
      "DeriveLF",
      "DeriveCRLF"
    ],
    "since": "16"
  },
  {
    "key": "MacroBlockBegin",
    "label": "Macro Block Begin",
    "category": "macros",
    "kind": "text",
    "defaultValue": "",
    "description": "A regular expression matching macros that start a block.",
    "since": "3.7"
  },
  {
    "key": "MacroBlockEnd",
    "label": "Macro Block End",
    "category": "macros",
    "kind": "text",
    "defaultValue": "",
    "description": "A regular expression matching macros that end a block.",
    "since": "3.7"
  },
  {
    "key": "Macros",
    "label": "Macros",
    "category": "macros",
    "kind": "list",
    "defaultValue": [],
    "description": "A list of macros of the form `<definition>=<expansion>` .",
    "since": "17",
    "supportedByFormatter": false
  },
  {
    "key": "MacrosSkippedByRemoveParentheses",
    "label": "Macros Skipped By Remove Parentheses",
    "category": "macros",
    "kind": "list",
    "defaultValue": [],
    "description": "A vector of function-like macros whose invocations should be skipped by `RemoveParentheses`.",
    "since": "21",
    "supportedByFormatter": false
  },
  {
    "key": "MainIncludeChar",
    "label": "Main Include Char",
    "category": "includes",
    "kind": "select",
    "defaultValue": "Quote",
    "description": "When guessing whether a #include is the “main” include, only the include directives that use the specified character are considered.",
    "choices": [
      "Quote",
      "AngleBracket",
      "Any"
    ],
    "since": "19"
  },
  {
    "key": "MaxEmptyLinesToKeep",
    "label": "Max Empty Lines To Keep",
    "category": "lineBreaks",
    "kind": "number",
    "defaultValue": 1,
    "description": "The maximum number of consecutive empty lines to keep.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "NamespaceIndentation",
    "label": "Namespace Indentation",
    "category": "advanced",
    "kind": "text",
    "defaultValue": "None",
    "description": "The indentation used for namespaces.",
    "choices": [
      "None",
      "Inner",
      "All"
    ],
    "since": "3.7"
  },
  {
    "key": "NamespaceMacros",
    "label": "Namespace Macros",
    "category": "macros",
    "kind": "list",
    "defaultValue": [],
    "description": "A vector of macros which are used to open namespace blocks.",
    "since": "9",
    "supportedByFormatter": false
  },
  {
    "key": "NumericLiteralCase",
    "label": "Numeric Literal Case",
    "category": "literals",
    "kind": "nested",
    "defaultValue": {
      "ExponentLetter": "Leave",
      "HexDigit": "Leave",
      "Prefix": "Leave",
      "Suffix": "Leave"
    },
    "description": "Capitalization style for numeric literals.",
    "fields": [
      {
        "key": "ExponentLetter",
        "label": "Exponent Letter",
        "kind": "text",
        "defaultValue": "Leave",
        "description": "ExponentLetter setting for NumericLiteralCase.",
        "choices": [
          "Leave",
          "Upper",
          "Lower"
        ]
      },
      {
        "key": "HexDigit",
        "label": "Hex Digit",
        "kind": "text",
        "defaultValue": "Leave",
        "description": "HexDigit setting for NumericLiteralCase.",
        "choices": [
          "Leave",
          "Upper",
          "Lower"
        ]
      },
      {
        "key": "Prefix",
        "label": "Prefix",
        "kind": "text",
        "defaultValue": "Leave",
        "description": "Prefix setting for NumericLiteralCase.",
        "choices": [
          "Leave",
          "Upper",
          "Lower"
        ]
      },
      {
        "key": "Suffix",
        "label": "Suffix",
        "kind": "text",
        "defaultValue": "Leave",
        "description": "Suffix setting for NumericLiteralCase.",
        "choices": [
          "Leave",
          "Upper",
          "Lower"
        ]
      }
    ],
    "since": "22"
  },
  {
    "key": "ObjCBinPackProtocolList",
    "label": "ObjCBin Pack Protocol List",
    "category": "languageObjC",
    "kind": "select",
    "defaultValue": "Auto",
    "description": "Controls bin-packing Objective-C protocol conformance list items into as few lines as possible when they go over `ColumnLimit`.",
    "choices": [
      "Auto",
      "Always",
      "Never"
    ],
    "since": "7"
  },
  {
    "key": "ObjCBlockIndentWidth",
    "label": "ObjCBlock Indent Width",
    "category": "indent",
    "kind": "number",
    "defaultValue": 2,
    "description": "The number of characters to use for indentation of ObjC blocks.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "ObjCBreakBeforeNestedBlockParam",
    "label": "ObjCBreak Before Nested Block Param",
    "category": "languageObjC",
    "kind": "boolean",
    "defaultValue": true,
    "description": "Break parameters list into lines when there is nested block parameters in a function call.",
    "since": "11"
  },
  {
    "key": "ObjCPropertyAttributeOrder",
    "label": "ObjCProperty Attribute Order",
    "category": "languageObjC",
    "kind": "list",
    "defaultValue": [],
    "description": "The order in which ObjC property attributes should appear.",
    "since": "18",
    "supportedByFormatter": false
  },
  {
    "key": "ObjCSpaceAfterMethodDeclarationPrefix",
    "label": "ObjCSpace After Method Declaration Prefix",
    "category": "languageObjC",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Add or remove a space between the ‘-‘/’+’ and the return type in Objective-C method declarations. i.e",
    "since": "23",
    "supportedByFormatter": false
  },
  {
    "key": "ObjCSpaceAfterProperty",
    "label": "ObjCSpace After Property",
    "category": "languageObjC",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Add a space after `&#64;property` in Objective-C, i.e. use `&#64;property (readonly)` instead of `&#64;property(readonly)`.",
    "since": "3.7"
  },
  {
    "key": "ObjCSpaceBeforeProtocolList",
    "label": "ObjCSpace Before Protocol List",
    "category": "languageObjC",
    "kind": "boolean",
    "defaultValue": true,
    "description": "Add a space in front of an Objective-C protocol list, i.e. use `Foo <Protocol>` instead of `Foo<Protocol>`.",
    "since": "3.7"
  },
  {
    "key": "OneLineFormatOffRegex",
    "label": "One Line Format Off Regex",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "",
    "description": "A regular expression that describes markers for turning formatting off for one line. If it matches a comment that is the only token of a line, clang-format skips the comment and the next line. Otherwise, clang-format skips lines containing a matched token.",
    "since": "21"
  },
  {
    "key": "PPIndentWidth",
    "label": "PPIndent Width",
    "category": "indent",
    "kind": "number",
    "defaultValue": -1,
    "description": "The number of columns to use for indentation of preprocessor statements. When set to -1 (default) `IndentWidth` is used also for preprocessor statements.",
    "step": 1,
    "since": "13"
  },
  {
    "key": "PackArguments",
    "label": "Pack Arguments",
    "category": "advanced",
    "kind": "nested",
    "defaultValue": {
      "BinPack": "BinPack",
      "BreakAfter": 0
    },
    "description": "Options related to packing arguments of function calls.",
    "fields": [
      {
        "key": "BinPack",
        "label": "Bin Pack",
        "kind": "text",
        "defaultValue": "BinPack",
        "description": "The bin pack arguments style to use.",
        "choices": [
          "BinPack",
          "OnePerLine",
          "UseBreakAfter"
        ]
      },
      {
        "key": "BreakAfter",
        "label": "Break After",
        "kind": "number",
        "defaultValue": 0,
        "description": "Argument count after which each argument is formatted on its own line when BinPack is UseBreakAfter.",
        "step": 1
      }
    ],
    "since": "23",
    "supportedByFormatter": false
  },
  {
    "key": "PackConstructorInitializers",
    "label": "Pack Constructor Initializers",
    "category": "lineBreaks",
    "kind": "text",
    "defaultValue": "BinPack",
    "description": "The pack constructor initializers style to use.",
    "choices": [
      "Never",
      "BinPack",
      "CurrentLine",
      "NextLine",
      "NextLineOnly"
    ],
    "since": "14"
  },
  {
    "key": "PackParameters",
    "label": "Pack Parameters",
    "category": "advanced",
    "kind": "nested",
    "defaultValue": {
      "BinPack": "BinPack",
      "BreakAfter": 0
    },
    "description": "Options related to packing parameters of function declarations and definitions.",
    "fields": [
      {
        "key": "BinPack",
        "label": "Bin Pack",
        "kind": "text",
        "defaultValue": "BinPack",
        "description": "The bin pack parameters style to use.",
        "choices": [
          "BinPack",
          "OnePerLine",
          "AlwaysOnePerLine",
          "UseBreakAfter"
        ]
      },
      {
        "key": "BreakAfter",
        "label": "Break After",
        "kind": "number",
        "defaultValue": 0,
        "description": "Parameter count after which each parameter is formatted on its own line when BinPack is UseBreakAfter.",
        "step": 1
      }
    ],
    "since": "23",
    "supportedByFormatter": false
  },
  {
    "key": "PenaltyBreakAssignment",
    "label": "Penalty Break Assignment",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 2,
    "description": "The penalty for breaking around an assignment operator.",
    "step": 1,
    "since": "5"
  },
  {
    "key": "PenaltyBreakBeforeFirstCallParameter",
    "label": "Penalty Break Before First Call Parameter",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 19,
    "description": "The penalty for breaking a function call after `call(`.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "PenaltyBreakBeforeMemberAccess",
    "label": "Penalty Break Before Member Access",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 150,
    "description": "The penalty for breaking before a member access operator (`.`, `->`).",
    "step": 1,
    "since": "20"
  },
  {
    "key": "PenaltyBreakComment",
    "label": "Penalty Break Comment",
    "category": "comments",
    "kind": "number",
    "defaultValue": 300,
    "description": "The penalty for each line break introduced inside a comment.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "PenaltyBreakFirstLessLess",
    "label": "Penalty Break First Less Less",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 120,
    "description": "The penalty for breaking before the first `<<`.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "PenaltyBreakOpenParenthesis",
    "label": "Penalty Break Open Parenthesis",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 0,
    "description": "The penalty for breaking after `(`.",
    "step": 1,
    "since": "14"
  },
  {
    "key": "PenaltyBreakScopeResolution",
    "label": "Penalty Break Scope Resolution",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 500,
    "description": "The penalty for breaking after `::`.",
    "step": 1,
    "since": "18"
  },
  {
    "key": "PenaltyBreakString",
    "label": "Penalty Break String",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 1000,
    "description": "The penalty for each line break introduced inside a string literal.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "PenaltyBreakTemplateDeclaration",
    "label": "Penalty Break Template Declaration",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 10,
    "description": "The penalty for breaking after template declaration.",
    "step": 1,
    "since": "7"
  },
  {
    "key": "PenaltyExcessCharacter",
    "label": "Penalty Excess Character",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 1000000,
    "description": "The penalty for each character outside of the column limit.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "PenaltyIndentedWhitespace",
    "label": "Penalty Indented Whitespace",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 0,
    "description": "Penalty for each character of whitespace indentation (counted relative to leading non-whitespace column).",
    "step": 1,
    "since": "12"
  },
  {
    "key": "PenaltyReturnTypeOnItsOwnLine",
    "label": "Penalty Return Type On Its Own Line",
    "category": "penalties",
    "kind": "number",
    "defaultValue": 60,
    "description": "Penalty for putting the return type of a function onto its own line.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "PointerAlignment",
    "label": "Pointer Alignment",
    "category": "spacing",
    "kind": "text",
    "defaultValue": "Right",
    "description": "Pointer and reference alignment style.",
    "choices": [
      "Left",
      "Right",
      "Middle"
    ],
    "since": "3.7"
  },
  {
    "key": "QualifierAlignment",
    "label": "Qualifier Alignment",
    "category": "spacing",
    "kind": "text",
    "defaultValue": "Leave",
    "description": "Different ways to arrange specifiers and qualifiers (e.g. const/volatile).",
    "choices": [
      "Leave",
      "Left",
      "Right",
      "Custom"
    ],
    "since": "14"
  },
  {
    "key": "QualifierOrder",
    "label": "Qualifier Order",
    "category": "advanced",
    "kind": "list",
    "defaultValue": [],
    "description": "The order in which the qualifiers appear. The order is an array that can contain any of the following:",
    "since": "14",
    "supportedByFormatter": false,
    "dependsOn": { "key": "QualifierAlignment", "value": "Custom" }
  },
  {
    "key": "RawStringFormats",
    "label": "Raw String Formats",
    "category": "advanced",
    "kind": "list",
    "defaultValue": [],
    "description": "Defines hints for detecting supported languages code blocks in raw strings.",
    "since": "6",
    "supportedByFormatter": false
  },
  {
    "key": "ReferenceAlignment",
    "label": "Reference Alignment",
    "category": "spacing",
    "kind": "select",
    "defaultValue": "Pointer",
    "description": "Reference alignment style (overrides `PointerAlignment` for references).",
    "choices": [
      "Pointer",
      "Left",
      "Right",
      "Middle"
    ],
    "since": "13"
  },
  {
    "key": "ReflowComments",
    "label": "Reflow Comments",
    "category": "comments",
    "kind": "text",
    "defaultValue": "Always",
    "description": "Comment reformatting style.",
    "choices": [
      "Never",
      "IndentOnly",
      "Always"
    ],
    "since": "3.8"
  },
  {
    "key": "RemoveBracesLLVM",
    "label": "Remove Braces LLVM",
    "category": "braces",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Remove optional braces of control statements (`if`, `else`, `for`, and `while`) in C++ according to the LLVM coding style.",
    "since": "14"
  },
  {
    "key": "RemoveEmptyLinesInUnwrappedLines",
    "label": "Remove Empty Lines In Unwrapped Lines",
    "category": "cleanup",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Remove empty lines within unwrapped lines.",
    "since": "20"
  },
  {
    "key": "RemoveParentheses",
    "label": "Remove Parentheses",
    "category": "cleanup",
    "kind": "text",
    "defaultValue": "Leave",
    "description": "Remove redundant parentheses.",
    "choices": [
      "Leave",
      "MultipleParentheses",
      "ReturnStatement"
    ],
    "since": "17"
  },
  {
    "key": "RemoveSemicolon",
    "label": "Remove Semicolon",
    "category": "cleanup",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Remove semicolons after the closing braces of functions and constructors/destructors.",
    "since": "16"
  },
  {
    "key": "RequiresClausePosition",
    "label": "Requires Clause Position",
    "category": "advanced",
    "kind": "text",
    "defaultValue": "OwnLine",
    "description": "The position of the `requires` clause.",
    "choices": [
      "OwnLine",
      "OwnLineWithBrace",
      "WithPreceding",
      "WithFollowing",
      "SingleLine"
    ],
    "since": "15"
  },
  {
    "key": "RequiresExpressionIndentation",
    "label": "Requires Expression Indentation",
    "category": "advanced",
    "kind": "text",
    "defaultValue": "OuterScope",
    "description": "The indentation used for requires expression bodies.",
    "choices": [
      "OuterScope",
      "Keyword"
    ],
    "since": "16"
  },
  {
    "key": "SeparateDefinitionBlocks",
    "label": "Separate Definition Blocks",
    "category": "lineBreaks",
    "kind": "select",
    "defaultValue": "Leave",
    "description": "Specifies the use of empty lines to separate definition blocks, including classes, structs, enums, and functions.",
    "choices": [
      "Leave",
      "Always",
      "Never"
    ],
    "since": "14"
  },
  {
    "key": "ShortNamespaceLines",
    "label": "Short Namespace Lines",
    "category": "lineBreaks",
    "kind": "number",
    "defaultValue": 1,
    "description": "The maximal number of unwrapped lines that a short namespace spans. Defaults to 1.",
    "step": 1,
    "since": "13"
  },
  {
    "key": "SkipMacroDefinitionBody",
    "label": "Skip Macro Definition Body",
    "category": "macros",
    "kind": "boolean",
    "defaultValue": false,
    "description": "Do not format macro definition body.",
    "since": "18"
  },
  {
    "key": "SortIncludes",
    "label": "Sort Includes",
    "category": "includes",
    "kind": "nested",
    "defaultValue": {
      "Enabled": true,
      "IgnoreCase": false,
      "IgnoreExtension": false
    },
    "description": "Controls if and how clang-format will sort `#includes`.",
    "fields": [
      {
        "key": "Enabled",
        "label": "Enabled",
        "kind": "boolean",
        "defaultValue": true,
        "description": "Enabled setting for SortIncludes."
      },
      {
        "key": "IgnoreCase",
        "label": "Ignore Case",
        "kind": "boolean",
        "defaultValue": false,
        "description": "IgnoreCase setting for SortIncludes."
      },
      {
        "key": "IgnoreExtension",
        "label": "Ignore Extension",
        "kind": "boolean",
        "defaultValue": false,
        "description": "IgnoreExtension setting for SortIncludes."
      }
    ],
    "since": "3.8",
    "deprecated": "true"
  },
  {
    "key": "SortJavaStaticImport",
    "label": "Sort Java Static Import",
    "category": "advanced",
    "kind": "text",
    "defaultValue": "Before",
    "description": "When sorting Java imports, by default static imports are placed before non-static imports. If `JavaStaticImportAfterImport` is `After`, static imports are placed after non-static imports.",
    "choices": [
      "Before",
      "After"
    ],
    "since": "12"
  },
  {
    "key": "SortUsingDeclarations",
    "label": "Sort Using Declarations",
    "category": "advanced",
    "kind": "text",
    "defaultValue": "LexicographicNumeric",
    "description": "Controls if and how clang-format will sort using declarations.",
    "choices": [
      "Never",
      "Lexicographic",
      "LexicographicNumeric"
    ],
    "since": "5"
  },
  {
    "key": "SpaceAfterCStyleCast",
    "label": "Space After CStyle Cast",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, a space is inserted after C style casts.",
    "since": "3.5"
  },
  {
    "key": "SpaceAfterLogicalNot",
    "label": "Space After Logical Not",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, a space is inserted after the logical not operator (`!`).",
    "since": "9"
  },
  {
    "key": "SpaceAfterOperatorKeyword",
    "label": "Space After Operator Keyword",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, a space will be inserted after the `operator` keyword.",
    "since": "21"
  },
  {
    "key": "SpaceAfterTemplateKeyword",
    "label": "Space After Template Keyword",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `true`, a space will be inserted after the `template` keyword.",
    "since": "4"
  },
  {
    "key": "SpaceAroundPointerQualifiers",
    "label": "Space Around Pointer Qualifiers",
    "category": "spacing",
    "kind": "text",
    "defaultValue": "Default",
    "description": "Defines in which cases to put a space before or after pointer qualifiers",
    "choices": [
      "Default",
      "Before",
      "After",
      "Both"
    ],
    "since": "12"
  },
  {
    "key": "SpaceBeforeAssignmentOperators",
    "label": "Space Before Assignment Operators",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `false`, spaces will be removed before assignment operators.",
    "since": "3.7"
  },
  {
    "key": "SpaceBeforeCaseColon",
    "label": "Space Before Case Colon",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `false`, spaces will be removed before case colon.",
    "since": "12"
  },
  {
    "key": "SpaceBeforeCpp11BracedList",
    "label": "Space Before Cpp11 Braced List",
    "category": "braces",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, a space will be inserted before a C++11 braced list used to initialize an object (after the preceding identifier or type).",
    "since": "7"
  },
  {
    "key": "SpaceBeforeCtorInitializerColon",
    "label": "Space Before Ctor Initializer Colon",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `false`, spaces will be removed before constructor initializer colon.",
    "since": "7"
  },
  {
    "key": "SpaceBeforeEnumUnderlyingTypeColon",
    "label": "Space Before Enum Underlying Type Colon",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `false`, spaces will be removed before enum underlying type colon.",
    "since": "23",
    "supportedByFormatter": false
  },
  {
    "key": "SpaceBeforeInheritanceColon",
    "label": "Space Before Inheritance Colon",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `false`, spaces will be removed before inheritance colon.",
    "since": "7"
  },
  {
    "key": "SpaceBeforeJsonColon",
    "label": "Space Before Json Colon",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, a space will be added before a JSON colon. For other languages, e.g. JavaScript, use `SpacesInContainerLiterals` instead.",
    "since": "17"
  },
  {
    "key": "SpaceBeforeParens",
    "label": "Space Before Parens",
    "category": "spacing",
    "kind": "select",
    "defaultValue": "ControlStatements",
    "description": "Defines in which cases to put a space before opening parentheses.",
    "choices": [
      "Never",
      "ControlStatements",
      "ControlStatementsExceptControlMacros",
      "NonEmptyParentheses",
      "Always",
      "Custom"
    ],
    "since": "3.5",
    "deprecated": "true"
  },
  {
    "key": "SpaceBeforeParensOptions",
    "label": "Space Before Parens Options",
    "category": "spacing",
    "kind": "nested",
    "defaultValue": {
      "AfterControlStatements": true,
      "AfterForeachMacros": true,
      "AfterFunctionDefinitionName": false,
      "AfterFunctionDeclarationName": false,
      "AfterIfMacros": true,
      "AfterNot": false,
      "AfterOverloadedOperator": false,
      "AfterPlacementOperator": true,
      "AfterRequiresInClause": false,
      "AfterRequiresInExpression": false,
      "BeforeNonEmptyParentheses": false
    },
    "description": "Control of individual space before parentheses.",
    "fields": [
      {
        "key": "AfterControlStatements",
        "label": "After Control Statements",
        "kind": "boolean",
        "defaultValue": true,
        "description": "AfterControlStatements setting for SpaceBeforeParensOptions."
      },
      {
        "key": "AfterForeachMacros",
        "label": "After Foreach Macros",
        "kind": "boolean",
        "defaultValue": true,
        "description": "AfterForeachMacros setting for SpaceBeforeParensOptions."
      },
      {
        "key": "AfterFunctionDefinitionName",
        "label": "After Function Definition Name",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterFunctionDefinitionName setting for SpaceBeforeParensOptions."
      },
      {
        "key": "AfterFunctionDeclarationName",
        "label": "After Function Declaration Name",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterFunctionDeclarationName setting for SpaceBeforeParensOptions."
      },
      {
        "key": "AfterIfMacros",
        "label": "After If Macros",
        "kind": "boolean",
        "defaultValue": true,
        "description": "AfterIfMacros setting for SpaceBeforeParensOptions."
      },
      {
        "key": "AfterNot",
        "label": "After Not",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterNot setting for SpaceBeforeParensOptions."
      },
      {
        "key": "AfterOverloadedOperator",
        "label": "After Overloaded Operator",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterOverloadedOperator setting for SpaceBeforeParensOptions."
      },
      {
        "key": "AfterPlacementOperator",
        "label": "After Placement Operator",
        "kind": "boolean",
        "defaultValue": true,
        "description": "AfterPlacementOperator setting for SpaceBeforeParensOptions."
      },
      {
        "key": "AfterRequiresInClause",
        "label": "After Requires In Clause",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterRequiresInClause setting for SpaceBeforeParensOptions."
      },
      {
        "key": "AfterRequiresInExpression",
        "label": "After Requires In Expression",
        "kind": "boolean",
        "defaultValue": false,
        "description": "AfterRequiresInExpression setting for SpaceBeforeParensOptions."
      },
      {
        "key": "BeforeNonEmptyParentheses",
        "label": "Before Non Empty Parentheses",
        "kind": "boolean",
        "defaultValue": false,
        "description": "BeforeNonEmptyParentheses setting for SpaceBeforeParensOptions."
      }
    ],
    "since": "14",
    "dependsOn": { "key": "SpaceBeforeParens", "value": "Custom" }
  },
  {
    "key": "SpaceBeforeRangeBasedForLoopColon",
    "label": "Space Before Range Based For Loop Colon",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `false`, spaces will be removed before range-based for loop colon.",
    "since": "7"
  },
  {
    "key": "SpaceBeforeSquareBrackets",
    "label": "Space Before Square Brackets",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, spaces will be before `[`. Lambdas will not be affected. Only the first `[` will get a space added.",
    "since": "10"
  },
  {
    "key": "SpaceInEmptyBlock",
    "label": "Space In Empty Block",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "This option is deprecated . See `Block` of `SpaceInEmptyBraces`.",
    "since": "10",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "SpaceInEmptyBraces",
    "label": "Space In Empty Braces",
    "category": "braces",
    "kind": "text",
    "defaultValue": "Never",
    "description": "Specifies when to insert a space in empty braces.",
    "choices": [
      "Never",
      "Block",
      "Always"
    ],
    "since": "22"
  },
  {
    "key": "SpaceInEmptyParentheses",
    "label": "Space In Empty Parentheses",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, spaces may be inserted into `()`. This option is deprecated . See `InEmptyParentheses` of `SpacesInParensOptions`.",
    "since": "3.7",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "SpacesBeforeTrailingComments",
    "label": "Spaces Before Trailing Comments",
    "category": "spacing",
    "kind": "number",
    "defaultValue": 1,
    "description": "The number of spaces before trailing line comments (`//` - comments).",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "SpacesInAngles",
    "label": "Spaces In Angles",
    "category": "spacing",
    "kind": "select",
    "defaultValue": "Never",
    "description": "The SpacesInAnglesStyle to use for template argument lists.",
    "choices": [
      "Never",
      "Always",
      "Leave"
    ],
    "since": "3.4"
  },
  {
    "key": "SpacesInCStyleCastParentheses",
    "label": "Spaces In CStyle Cast Parentheses",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, spaces may be inserted into C style casts. This option is deprecated . See `InCStyleCasts` of `SpacesInParensOptions`.",
    "since": "3.7",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "SpacesInConditionalStatement",
    "label": "Spaces In Conditional Statement",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, spaces will be inserted around if/for/switch/while conditions. This option is deprecated . See `InConditionalStatements` of `SpacesInParensOptions`.",
    "since": "10",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "SpacesInContainerLiterals",
    "label": "Spaces In Container Literals",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": true,
    "description": "If `true`, spaces are inserted inside container literals (e.g. ObjC and Javascript array and dict literals). For JSON, use `SpaceBeforeJsonColon` instead.",
    "since": "3.7"
  },
  {
    "key": "SpacesInLineCommentPrefix",
    "label": "Spaces In Line Comment Prefix",
    "category": "spacing",
    "kind": "nested",
    "defaultValue": {
      "Minimum": 1,
      "Maximum": -1
    },
    "description": "How many spaces are allowed at the start of a line comment. To disable the maximum set it to `-1`, apart from that the maximum takes precedence over the minimum.",
    "fields": [
      {
        "key": "Minimum",
        "label": "Minimum",
        "kind": "number",
        "defaultValue": 1,
        "description": "Minimum setting for SpacesInLineCommentPrefix."
      },
      {
        "key": "Maximum",
        "label": "Maximum",
        "kind": "number",
        "defaultValue": -1,
        "description": "Maximum setting for SpacesInLineCommentPrefix."
      }
    ],
    "since": "13"
  },
  {
    "key": "SpacesInParens",
    "label": "Spaces In Parens",
    "category": "spacing",
    "kind": "select",
    "defaultValue": "Never",
    "description": "Defines in which cases spaces will be inserted after `(` and before `)`.",
    "choices": [
      "Never",
      "Custom"
    ],
    "since": "17"
  },
  {
    "key": "SpacesInParensOptions",
    "label": "Spaces In Parens Options",
    "category": "spacing",
    "kind": "nested",
    "defaultValue": {
      "ExceptDoubleParentheses": false,
      "InCStyleCasts": false,
      "InConditionalStatements": false,
      "InEmptyParentheses": false,
      "Other": false
    },
    "description": "Control of individual spaces in parentheses.",
    "fields": [
      {
        "key": "ExceptDoubleParentheses",
        "label": "Except Double Parentheses",
        "kind": "boolean",
        "defaultValue": false,
        "description": "ExceptDoubleParentheses setting for SpacesInParensOptions."
      },
      {
        "key": "InCStyleCasts",
        "label": "In CStyle Casts",
        "kind": "boolean",
        "defaultValue": false,
        "description": "InCStyleCasts setting for SpacesInParensOptions."
      },
      {
        "key": "InConditionalStatements",
        "label": "In Conditional Statements",
        "kind": "boolean",
        "defaultValue": false,
        "description": "InConditionalStatements setting for SpacesInParensOptions."
      },
      {
        "key": "InEmptyParentheses",
        "label": "In Empty Parentheses",
        "kind": "boolean",
        "defaultValue": false,
        "description": "InEmptyParentheses setting for SpacesInParensOptions."
      },
      {
        "key": "Other",
        "label": "Other",
        "kind": "boolean",
        "defaultValue": false,
        "description": "Other setting for SpacesInParensOptions."
      }
    ],
    "since": "17",
    "dependsOn": { "key": "SpacesInParens", "value": "Custom" }
  },
  {
    "key": "SpacesInParentheses",
    "label": "Spaces In Parentheses",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, spaces will be inserted after `(` and before `)`. This option is deprecated . The previous behavior is preserved by using `SpacesInParens` with `Custom` and by setting all `SpacesInParensOptions` to `true` except for `InCStyleCasts` and `InEmptyParentheses`.",
    "since": "3.7",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "SpacesInSquareBrackets",
    "label": "Spaces In Square Brackets",
    "category": "spacing",
    "kind": "boolean",
    "defaultValue": false,
    "description": "If `true`, spaces will be inserted after `[` and before `]`. Lambdas without arguments or unspecified size array declarations will not be affected.",
    "since": "3.7"
  },
  {
    "key": "Standard",
    "label": "Standard",
    "category": "base",
    "kind": "select",
    "defaultValue": "Latest",
    "description": "Parse and format C++ constructs compatible with this standard.",
    "choices": [
      "c++03",
      "c++11",
      "c++14",
      "c++17",
      "c++20",
      "c++23",
      "c++26",
      "Latest",
      "Auto"
    ],
    "since": "3.7",
    "deprecated": "true"
  },
  {
    "key": "StatementAttributeLikeMacros",
    "label": "Statement Attribute Like Macros",
    "category": "macros",
    "kind": "list",
    "defaultValue": [
      "Q_EMIT"
    ],
    "description": "Macros which are ignored in front of a statement, as if they were an attribute. So that they are not parsed as identifier, for example for Qts emit.",
    "since": "12"
  },
  {
    "key": "StatementMacros",
    "label": "Statement Macros",
    "category": "macros",
    "kind": "list",
    "defaultValue": [
      "Q_UNUSED",
      "QT_REQUIRE_VERSION"
    ],
    "description": "A vector of macros that should be interpreted as complete statements.",
    "since": "8"
  },
  {
    "key": "TabWidth",
    "label": "Tab Width",
    "category": "indent",
    "kind": "number",
    "defaultValue": 8,
    "description": "The number of columns used for tab stops.",
    "step": 1,
    "since": "3.7"
  },
  {
    "key": "TableGenBreakInsideDAGArg",
    "label": "Table Gen Break Inside DAGArg",
    "category": "languageTableGen",
    "kind": "text",
    "defaultValue": "DontBreak",
    "description": "The styles of the line break inside the DAGArg in TableGen.",
    "choices": [
      "DontBreak",
      "BreakElements",
      "BreakAll"
    ],
    "since": "19"
  },
  {
    "key": "TableGenBreakingDAGArgOperators",
    "label": "Table Gen Breaking DAGArg Operators",
    "category": "languageTableGen",
    "kind": "list",
    "defaultValue": [],
    "description": "Works only when TableGenBreakInsideDAGArg is not DontBreak. The string list needs to consist of identifiers in TableGen. If any identifier is specified, this limits the line breaks by TableGenBreakInsideDAGArg option only on DAGArg values beginning with the specified identifiers.",
    "since": "19",
    "supportedByFormatter": false
  },
  {
    "key": "TemplateNames",
    "label": "Template Names",
    "category": "macros",
    "kind": "list",
    "defaultValue": [],
    "description": "A vector of non-keyword identifiers that should be interpreted as template names.",
    "since": "20",
    "supportedByFormatter": false
  },
  {
    "key": "TypeNames",
    "label": "Type Names",
    "category": "macros",
    "kind": "list",
    "defaultValue": [],
    "description": "A vector of non-keyword identifiers that should be interpreted as type names.",
    "since": "17",
    "supportedByFormatter": false
  },
  {
    "key": "TypenameMacros",
    "label": "Typename Macros",
    "category": "macros",
    "kind": "list",
    "defaultValue": [],
    "description": "A vector of macros that should be interpreted as type declarations instead of as function calls.",
    "since": "9",
    "supportedByFormatter": false
  },
  {
    "key": "UseCRLF",
    "label": "Use CRLF",
    "category": "advanced",
    "kind": "boolean",
    "defaultValue": false,
    "description": "This option is deprecated . See `LF` and `CRLF` of `LineEnding`.",
    "since": "10",
    "deprecated": "true",
    "supportedByFormatter": false
  },
  {
    "key": "UseTab",
    "label": "Use Tab",
    "category": "indent",
    "kind": "select",
    "defaultValue": "Never",
    "description": "The way to use tab characters in the resulting file.",
    "choices": [
      "Never",
      "ForIndentation",
      "ForContinuationAndIndentation",
      "AlignWithSpaces",
      "Always"
    ],
    "since": "3.7"
  },
  {
    "key": "VariableTemplates",
    "label": "Variable Templates",
    "category": "macros",
    "kind": "list",
    "defaultValue": [],
    "description": "A vector of non-keyword identifiers that should be interpreted as variable template names.",
    "since": "20",
    "supportedByFormatter": false
  },
  {
    "key": "VerilogBreakBetweenInstancePorts",
    "label": "Verilog Break Between Instance Ports",
    "category": "languageVerilog",
    "kind": "boolean",
    "defaultValue": true,
    "description": "For Verilog, put each port on its own line in module instantiations.",
    "since": "17"
  },
  {
    "key": "WhitespaceSensitiveMacros",
    "label": "Whitespace Sensitive Macros",
    "category": "macros",
    "kind": "list",
    "defaultValue": [
      "BOOST_PP_STRINGIZE",
      "CF_SWIFT_NAME",
      "NS_SWIFT_NAME",
      "PP_STRINGIZE",
      "STRINGIZE"
    ],
    "description": "A vector of macros which are whitespace-sensitive and should not be touched.",
    "since": "11"
  },
  {
    "key": "WrapNamespaceBodyWithEmptyLines",
    "label": "Wrap Namespace Body With Empty Lines",
    "category": "advanced",
    "kind": "select",
    "defaultValue": "Leave",
    "description": "Wrap namespace body with empty lines.",
    "choices": [
      "Leave",
      "Always",
      "Never"
    ],
    "since": "20"
  }
];

const categoryLanguages: Partial<Record<OptionCategory, ClangFormatLanguage[]>> = {
  includes: ["C", "Cpp", "ObjC"],
  macros: ["C", "Cpp", "ObjC"],
  languageCpp: ["C", "Cpp"],
  languageObjC: ["ObjC"],
  languageJavaScript: ["JavaScript"],
  languageJava: ["Java"],
  languageTableGen: ["TableGen"],
  languageVerilog: ["Verilog"],
};

const optionLanguages: Record<string, ClangFormatLanguage[]> = {
  BreakAfterJavaFieldAnnotations: ["Java"],
  BreakArrays: ["Json"],
  Cpp11BracedListStyle: ["Cpp", "ObjC"],
  InsertBraces: ["Cpp"],
  InsertTrailingCommas: ["JavaScript"],
  IntegerLiteralSeparator: ["Cpp", "CSharp", "Java", "JavaScript"],
  ObjCBlockIndentWidth: ["ObjC"],
  RemoveBracesLLVM: ["Cpp"],
  SortJavaStaticImport: ["Java"],
  SpaceBeforeCpp11BracedList: ["Cpp", "ObjC"],
  SpaceBeforeJsonColon: ["Json"],
  SpacesInContainerLiterals: ["ObjC", "JavaScript"],
  Standard: ["Cpp"],
};

export const isClangFormatLanguage = (value: OptionValue): value is ClangFormatLanguage =>
  typeof value === "string" &&
  ["None", "C", "Cpp", "CSharp", "Java", "JavaScript", "Json", "ObjC", "Proto", "TableGen", "TextProto", "Verilog"].includes(
    value,
  );

export const getOptionLanguages = (option: FormatOption): ClangFormatLanguage[] | undefined =>
  option.languages ?? optionLanguages[option.key] ?? categoryLanguages[option.category];

export const isOptionVisibleForLanguage = (
  option: FormatOption,
  language: ClangFormatLanguage,
): boolean => {
  if (option.deprecated) {
    return false;
  }

  const languages = getOptionLanguages(option);
  return !languages || languages.includes(language);
};

export const getFormatOptionsForLanguage = (language: ClangFormatLanguage): FormatOption[] =>
  formatOptions.filter((option) => isOptionVisibleForLanguage(option, language));

export const createDefaultConfig = (): FormatConfig =>
  Object.fromEntries(formatOptions.map((option) => [option.key, option.defaultValue]));
