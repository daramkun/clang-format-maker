import {
  ClangFormatLanguage,
  createDefaultConfig,
  FormatConfig,
  formatOptions,
  isOptionVisibleForLanguage,
  OptionValue,
  ScalarOptionValue,
} from "../data/options";

export type YamlOutputMode = "full" | "compact";

interface BuildYamlOptions {
  includeUnsupported?: boolean;
  language?: ClangFormatLanguage;
}

const quoteIfNeeded = (value: string): string => {
  if (/^[A-Za-z0-9_./+-]+$/.test(value)) {
    return value;
  }

  return JSON.stringify(value);
};

const formatScalar = (value: ScalarOptionValue): string => {
  if (typeof value === "string") {
    return quoteIfNeeded(value);
  }

  return String(value);
};

const isPlainObject = (value: OptionValue): value is Record<string, OptionValue> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isEmptyValue = (value: OptionValue): boolean =>
  value === "" || (Array.isArray(value) && value.length === 0);

const valuesEqual = (left: OptionValue, right: OptionValue): boolean =>
  JSON.stringify(left) === JSON.stringify(right);

const formatYamlValue = (key: string, value: OptionValue, indent = 0): string[] => {
  const prefix = " ".repeat(indent);

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return [`${prefix}${key}: []`];
    }

    const lines = [`${prefix}${key}:`];
    value.forEach((item) => {
      if (isPlainObject(item)) {
        const entries = Object.entries(item).filter(([, entryValue]) => !isEmptyValue(entryValue));
        if (entries.length === 0) {
          lines.push(`${prefix}  - {}`);
          return;
        }

        const [[firstKey, firstValue], ...rest] = entries;
        if (isPlainObject(firstValue) || Array.isArray(firstValue)) {
          lines.push(`${prefix}  - ${firstKey}:`);
          lines.push(...formatYamlNestedValue(firstValue, indent + 6));
        } else {
          lines.push(`${prefix}  - ${firstKey}: ${formatScalar(firstValue)}`);
        }
        rest.forEach(([entryKey, entryValue]) => {
          lines.push(...formatYamlValue(entryKey, entryValue, indent + 4));
        });
      } else if (Array.isArray(item)) {
        lines.push(`${prefix}  -`);
        lines.push(...formatYamlNestedValue(item, indent + 4));
      } else {
        lines.push(`${prefix}  - ${formatScalar(item)}`);
      }
    });
    return lines;
  }

  if (isPlainObject(value)) {
    const entries = Object.entries(value).filter(([, entryValue]) => !isEmptyValue(entryValue));
    if (entries.length === 0) {
      return [`${prefix}${key}: {}`];
    }

    return [
      `${prefix}${key}:`,
      ...entries.flatMap(([entryKey, entryValue]) => formatYamlValue(entryKey, entryValue, indent + 2)),
    ];
  }

  return [`${prefix}${key}: ${formatScalar(value)}`];
};

const formatYamlNestedValue = (value: OptionValue, indent: number): string[] => {
  if (Array.isArray(value)) {
    return value.flatMap((item) => {
      const prefix = " ".repeat(indent);
      if (isPlainObject(item)) {
        const entries = Object.entries(item);
        const [[firstKey, firstValue], ...rest] = entries;
        return [
          isPlainObject(firstValue) || Array.isArray(firstValue)
            ? `${prefix}- ${firstKey}:`
            : `${prefix}- ${firstKey}: ${formatScalar(firstValue)}`,
          ...(isPlainObject(firstValue) || Array.isArray(firstValue)
            ? formatYamlNestedValue(firstValue, indent + 4)
            : []),
          ...rest.flatMap(([entryKey, entryValue]) => formatYamlValue(entryKey, entryValue, indent + 2)),
        ];
      }
      if (Array.isArray(item)) {
        return [`${prefix}-`, ...formatYamlNestedValue(item, indent + 2)];
      }

      return [`${prefix}- ${formatScalar(item)}`];
    });
  }

  if (isPlainObject(value)) {
    return Object.entries(value).flatMap(([entryKey, entryValue]) =>
      formatYamlValue(entryKey, entryValue, indent),
    );
  }

  return [`${" ".repeat(indent)}${formatScalar(value)}`];
};

export const buildClangFormatYaml = (
  config: FormatConfig,
  mode: YamlOutputMode = "full",
  options: BuildYamlOptions = {},
): string => {
  const defaults = createDefaultConfig();
  const supportedKeys = new Set(
    formatOptions
      .filter(
        (option) =>
          (options.includeUnsupported !== false || option.supportedByFormatter !== false) &&
          (!options.language || isOptionVisibleForLanguage(option, options.language)),
      )
      .map((option) => option.key),
  );
  const entries = Object.entries(config).filter(
    ([key, value]) =>
      supportedKeys.has(key) &&
      !isEmptyValue(value) && (mode === "full" || !valuesEqual(value, defaults[key])),
  );

  if (entries.length === 0) {
    return "# No options changed from defaults.\n";
  }

  return `${entries.flatMap(([key, value]) => formatYamlValue(key, value)).join("\n")}\n`;
};
