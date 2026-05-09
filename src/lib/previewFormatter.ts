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

  const includeLines = [
    '#include "zeta/widget.h"',
    "#include <vector>",
    '#include "alpha/core.h"',
    "#include <map>",
    "#include <string>",
  ];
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
    "#define TRACE_VALUE(name,value) do { if (value) log(name,value); } while(false)",
    "#define REGISTER_HANDLER(id,fn) registry().emplace(id,fn)",
    "",
    `namespace demo${openFunctionBrace}`,
    `${namespaceBodyIndent}// Compact enum used for short declaration preview.`,
    `${namespaceBodyIndent}enum class Mode : unsigned { fast, safe, experimental };`,
    "",
    `${namespaceBodyIndent}// Bit fields make consecutive alignment choices visible.`,
    `${namespaceBodyIndent}struct Flags${openClassBrace}`,
    `${functionIndent}unsigned hasName : 1;  // has display name`,
    `${functionIndent}unsigned hasValue : 1; // has numeric value`,
    `${functionIndent}unsigned reserved : 6; // unused bits`,
    `${namespaceBodyIndent}};`,
    "",
    `${namespaceBodyIndent}/* Mixed declarations exercise pointer alignment and comment reflow. */`,
    `${namespaceBodyIndent}struct Row${openClassBrace}`,
    `${functionIndent}int id;`,
    formatPointerAlignment(`${functionIndent}const char* name;`, pointerAlignment),
    `${functionIndent}double weight;`,
    `${namespaceBodyIndent}};`,
    "",
    `${namespaceBodyIndent}/// Preview target with several formatting triggers.`,
    `${namespaceBodyIndent}class Formatter${openClassBrace}`,
    `${classBodyIndent}public:`,
    `${memberIndent}Formatter(std::string name, int* current, const std::vector<Row>& rows);`,
    `${memberIndent}std::string name() const { return name_; }`,
    `${memberIndent}// Dense branch shows short-if and comment spacing options.`,
    formatPointerAlignment(`${memberIndent}void setValue(int* value) {`, pointerAlignment),
    `${memberIndent}${indentUnit}if (value) {`,
    `${memberIndent}${indentUnit}${indentUnit}current_ = value;`,
    `${memberIndent}${indentUnit}}`,
    `${memberIndent}}`,
    `${memberIndent}void process(std::map<std::string, std::vector<int>>& buckets) const {`,
    `${memberIndent}${indentUnit}for (auto& entry : buckets) {`,
    `${memberIndent}${indentUnit}${indentUnit}auto transform = [this, &entry](int index) { return name_ + entry.first + std::to_string(index); };`,
    `${memberIndent}${indentUnit}${indentUnit}// Short cases and trailing comments react to several style options.`,
    `${memberIndent}${indentUnit}${indentUnit}switch (entry.second.size()) { case 0: break; case 1: TRACE_VALUE(entry.first.c_str(), current_); break; default: for (auto number : entry.second) { if (number > 100 && number < 200) log(transform(number).c_str(), &number); } }`,
    `${memberIndent}${indentUnit}}`,
    `${memberIndent}}`,
    "",
    `${classBodyIndent}private:`,
    formatPointerAlignment(`${memberIndent}int* current_;`, pointerAlignment),
    `${memberIndent}std::string name_;`,
    `${namespaceBodyIndent}};`,
    "",
    `${namespaceBodyIndent}int main()${openFunctionBrace}`,
    `${functionIndent}std::vector<Row> rows = {{1, "one", 1.0}, {2, "two", 2.0}, {3, "three", 3.0}};`,
    `${functionIndent}int seed = 42;`,
    formatPointerAlignment(`${functionIndent}int* pointer = &seed;`, pointerAlignment),
    `${functionIndent}auto formatter = Formatter("demo", pointer, rows);`,
    `${functionIndent}int a = 1;`,
    `${functionIndent}int longerName = 22;`,
    `${functionIndent}int almostRidiculouslyLongName = 333;`,
    `${functionIndent}a += seed;                         // short assignment`,
    `${functionIndent}longerName += seed;                // medium assignment`,
    `${functionIndent}almostRidiculouslyLongName += seed; // long assignment`,
    `${functionIndent}return formatter.name().empty() ? a : longerName + almostRidiculouslyLongName;`,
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
