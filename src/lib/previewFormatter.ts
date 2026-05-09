import { FormatConfig } from "../data/options";
import { sampleCode } from "../data/sampleCode";

const spaces = (count: number) => " ".repeat(Math.max(0, count));

const formatPointerAlignment = (line: string, alignment: string): string => {
  if (alignment === "Right") {
    return line.replace(/\b(int|char|float|double|auto)\s*\*\s*/g, "$1 *");
  }

  if (alignment === "Middle") {
    return line.replace(/\b(int|char|float|double|auto)\s*\*\s*/g, "$1 * ");
  }

  return line.replace(/\b(int|char|float|double|auto)\s*\*\s*/g, "$1* ");
};

const readNestedBoolean = (
  config: FormatConfig,
  optionKey: string,
  fieldKey: string,
  fallback: boolean,
) => {
  const value = config[optionKey];
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return fallback;
  }

  return typeof value[fieldKey] === "boolean" ? value[fieldKey] : fallback;
};

export const buildPreviewCode = (config: FormatConfig): string => {
  const indentWidth = Number(config.IndentWidth ?? 2);
  const useTabs = config.UseTab === "Always" || config.UseTab === "ForIndentation";
  const indentUnit = useTabs ? "\t" : spaces(indentWidth);
  const braceStyle = String(config.BreakBeforeBraces ?? "Attach");
  const pointerAlignment = String(config.PointerAlignment ?? "Left");
  const sortIncludes = readNestedBoolean(config, "SortIncludes", "Enabled", true);
  const namespaceIndentation = String(config.NamespaceIndentation ?? "None");

  const includeLines = ['#include "zeta.h"', '#include "alpha.h"'];
  const sortedIncludes = sortIncludes ? [...includeLines].sort() : includeLines;
  const namespaceBodyIndent = namespaceIndentation === "None" ? "" : indentUnit;
  const classBodyIndent = namespaceBodyIndent + indentUnit;
  const memberIndent = classBodyIndent + indentUnit;
  const functionIndent = namespaceBodyIndent + indentUnit;

  const openClassBrace = braceStyle === "Allman" || braceStyle === "GNU" ? "\n{" : " {";
  const openFunctionBrace = braceStyle === "Allman" || braceStyle === "GNU" ? "\n{" : " {";

  const lines = [
    ...sortedIncludes,
    "",
    `namespace demo${openFunctionBrace}`,
    `${namespaceBodyIndent}class Formatter${openClassBrace}`,
    `${classBodyIndent}public:`,
    `${memberIndent}Formatter();`,
    formatPointerAlignment(`${memberIndent}void setValue(int* value) {`, pointerAlignment),
    `${memberIndent}${indentUnit}if (value) {`,
    `${memberIndent}${indentUnit}${indentUnit}current_ = value;`,
    `${memberIndent}${indentUnit}}`,
    `${memberIndent}}`,
    "",
    `${classBodyIndent}private:`,
    formatPointerAlignment(`${memberIndent}int* current_;`, pointerAlignment),
    `${namespaceBodyIndent}};`,
    "",
    `${namespaceBodyIndent}int main()${openFunctionBrace}`,
    `${functionIndent}if (true) {`,
    `${functionIndent}${indentUnit}return 0;`,
    `${functionIndent}}`,
    `${functionIndent}return 1;`,
    `${namespaceBodyIndent}}`,
    "} // namespace demo",
  ];

  if (String(config.AllowShortFunctionsOnASingleLine) === "All") {
    return lines.join("\n").replace(
      /void setValue\((.*?)\) \{\n\s+if \(value\) \{\n\s+current_ = value;\n\s+\}\n\s+\}/,
      "void setValue($1) { if (value) current_ = value; }",
    );
  }

  return lines.join("\n");
};

export const getRawSampleCode = () => sampleCode;
