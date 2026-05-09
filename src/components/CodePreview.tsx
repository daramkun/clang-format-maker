import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

interface CodePreviewProps {
  title: string;
  code: string;
  meta?: string;
  editable?: boolean;
  collapsed?: boolean;
  collapseLabel?: string;
  expandLabel?: string;
  resetLabel?: string;
  onChange?: (code: string) => void;
  onToggleCollapsed?: () => void;
  onReset?: () => void;
}

type HighlightToken =
  | "comment"
  | "directive"
  | "keyword"
  | "number"
  | "operator"
  | "string"
  | "type";

interface CodePart {
  text: string;
  token?: HighlightToken;
}

const cppKeywords = new Set([
  "alignas",
  "alignof",
  "asm",
  "auto",
  "break",
  "case",
  "catch",
  "class",
  "const",
  "constexpr",
  "consteval",
  "constinit",
  "continue",
  "decltype",
  "default",
  "delete",
  "do",
  "else",
  "enum",
  "explicit",
  "export",
  "extern",
  "for",
  "friend",
  "if",
  "inline",
  "mutable",
  "namespace",
  "new",
  "noexcept",
  "operator",
  "private",
  "protected",
  "public",
  "requires",
  "return",
  "sizeof",
  "static",
  "static_assert",
  "struct",
  "switch",
  "template",
  "this",
  "throw",
  "try",
  "typename",
  "using",
  "virtual",
  "while",
]);

const cppTypes = new Set([
  "bool",
  "char",
  "char8_t",
  "char16_t",
  "char32_t",
  "double",
  "float",
  "int",
  "long",
  "short",
  "signed",
  "unsigned",
  "void",
  "wchar_t",
]);

const identifierPattern = /^[A-Za-z_][A-Za-z0-9_]*/;
const numberPattern =
  /^(?:0[xX][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0[bB][01](?:'?[01])*|\d(?:'?\d)*(?:\.\d(?:'?\d)*)?(?:[eE][+-]?\d(?:'?\d)*)?)(?:[uUlLfF]{0,4})/;

const takeQuotedLiteral = (source: string, start: number) => {
  let index = start + 1;

  while (index < source.length) {
    if (source[index] === "\\") {
      index += 2;
      continue;
    }

    if (source[index] === source[start]) {
      return source.slice(start, index + 1);
    }

    index += 1;
  }

  return source.slice(start);
};

const highlightCpp = (source: string): CodePart[] => {
  const parts: CodePart[] = [];
  let index = 0;
  let lineStart = true;

  const push = (text: string, token?: HighlightToken) => {
    if (!text) {
      return;
    }

    parts.push({ text, token });
    if (text.includes("\n")) {
      lineStart = /^\s*$/.test(text.slice(text.lastIndexOf("\n") + 1));
    } else if (!/^\s*$/.test(text)) {
      lineStart = false;
    }
  };

  while (index < source.length) {
    const rest = source.slice(index);

    if (/^\s+/.test(rest)) {
      const text = rest.match(/^\s+/)?.[0] ?? "";
      push(text);
      index += text.length;
      continue;
    }

    if (lineStart && rest.startsWith("#")) {
      const text = rest.match(/^#[^\n]*/)?.[0] ?? "#";
      push(text, "directive");
      index += text.length;
      continue;
    }

    if (rest.startsWith("//")) {
      const text = rest.match(/^\/\/[^\n]*/)?.[0] ?? rest;
      push(text, "comment");
      index += text.length;
      continue;
    }

    if (rest.startsWith("/*")) {
      const end = source.indexOf("*/", index + 2);
      const text = source.slice(index, end === -1 ? source.length : end + 2);
      push(text, "comment");
      index += text.length;
      continue;
    }

    if (rest[0] === '"' || rest[0] === "'") {
      const text = takeQuotedLiteral(source, index);
      push(text, "string");
      index += text.length;
      continue;
    }

    const number = rest.match(numberPattern)?.[0];
    if (number) {
      push(number, "number");
      index += number.length;
      continue;
    }

    const identifier = rest.match(identifierPattern)?.[0];
    if (identifier) {
      const token = cppKeywords.has(identifier)
        ? "keyword"
        : cppTypes.has(identifier)
          ? "type"
          : undefined;
      push(identifier, token);
      index += identifier.length;
      continue;
    }

    if (/^[{}()[\];:.,<>!=+\-*/%&|^~?]/.test(rest)) {
      push(rest[0], "operator");
      index += 1;
      continue;
    }

    push(rest[0]);
    index += 1;
  }

  return parts;
};

export const CodePreview = ({
  title,
  code,
  meta,
  editable = false,
  collapsed = false,
  collapseLabel,
  expandLabel,
  resetLabel,
  onChange,
  onToggleCollapsed,
  onReset,
}: CodePreviewProps) => (
  <section className={`preview-pane ${editable ? "sample-pane" : "formatted-pane"} ${collapsed ? "collapsed" : ""}`}>
    <div className="preview-header">
      <h2>{title}</h2>
      <div className="preview-actions">
        {meta && <span className="preview-meta">{meta}</span>}
        {editable && !collapsed && onReset && resetLabel && (
          <button type="button" className="text-button" onClick={onReset}>
            {resetLabel}
          </button>
        )}
        {onToggleCollapsed && (
          <button
            type="button"
            className="icon-button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? expandLabel : collapseLabel}
            title={collapsed ? expandLabel : collapseLabel}
          >
            {collapsed ? (
              <ChevronRight size={17} />
            ) : editable ? (
              <ChevronLeft size={17} />
            ) : (
              <ChevronDown size={17} />
            )}
          </button>
        )}
      </div>
    </div>
    {collapsed ? null : editable ? (
      <textarea
        className="code-editor"
        value={code}
        spellCheck={false}
        onChange={(event) => onChange?.(event.target.value)}
      />
    ) : (
      <pre className="code-preview">
        <code>
          {highlightCpp(code).map((part, index) =>
            part.token ? (
              <span key={`${part.token}-${index}`} className={`syntax-${part.token}`}>
                {part.text}
              </span>
            ) : (
              part.text
            ),
          )}
        </code>
      </pre>
    )}
  </section>
);
