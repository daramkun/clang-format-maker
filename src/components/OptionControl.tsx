import { useEffect, useState } from "react";
import { FormatOption, OptionObjectValue, OptionValue } from "../data/options";
import { DisplayLanguage, getOptionDisplay, uiText } from "../i18n";

interface OptionControlProps {
  option: FormatOption;
  value: OptionValue;
  language: DisplayLanguage;
  onChange: (key: string, value: OptionValue) => void;
}

export const OptionControl = ({ option, value, language, onChange }: OptionControlProps) => {
  const id = `option-${option.key}`;
  const [listText, setListText] = useState("");
  const display = getOptionDisplay(option, language);
  const text = uiText[language];

  useEffect(() => {
    if (option.kind === "list") {
      setListText(JSON.stringify(value, null, 2));
    }
  }, [option.kind, value]);

  const updateNumber = (rawValue: string) => {
    onChange(option.key, Number(rawValue));
  };

  const updateList = (rawValue: string) => {
    setListText(rawValue);

    try {
      const parsed = JSON.parse(rawValue);
      if (Array.isArray(parsed)) {
        onChange(option.key, parsed);
      }
    } catch {
      // Keep the draft text visible until it becomes valid JSON.
    }
  };

  const updateNested = (fieldKey: string, fieldValue: OptionValue) => {
    const currentValue =
      typeof value === "object" && value !== null && !Array.isArray(value)
        ? (value as OptionObjectValue)
        : {};

    onChange(option.key, {
      ...currentValue,
      [fieldKey]: fieldValue,
    });
  };

  return (
    <div className="option-control">
      <span className="option-label">
        <label htmlFor={id}>{display.label}</label>
        <small>{option.key}</small>
      </span>

      {option.kind === "select" && (
        <select
          id={id}
          value={String(value)}
          onChange={(event) => onChange(option.key, event.target.value)}
        >
          {option.choices?.map((choice) => (
            <option key={choice} value={choice}>
              {choice}
            </option>
          ))}
        </select>
      )}

      {option.kind === "number" && (
        <input
          id={id}
          type="number"
          value={Number(value)}
          min={option.min}
          max={option.max}
          step={option.step}
          onChange={(event) => updateNumber(event.target.value)}
        />
      )}

      {option.kind === "boolean" && (
        <input
          id={id}
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(option.key, event.target.checked)}
        />
      )}

      {option.kind === "text" && (
        <input
          id={id}
          type="text"
          value={typeof value === "string" ? value : String(value)}
          onChange={(event) => onChange(option.key, event.target.value)}
        />
      )}

      {option.kind === "nested" && (
        <div className="nested-options">
          {option.fields?.map((field) => {
            const nestedValue =
              typeof value === "object" && value !== null && !Array.isArray(value)
                ? value[field.key]
                : field.defaultValue;

            return (
              <OptionControl
                key={field.key}
                option={{ ...field, category: option.category }}
                value={nestedValue}
                language={language}
                onChange={(_, nextValue) => updateNested(field.key, nextValue)}
              />
            );
          })}
        </div>
      )}

      {option.kind === "list" && (
        <textarea
          id={id}
          className="list-editor"
          value={listText}
          spellCheck={false}
          onChange={(event) => updateList(event.target.value)}
        />
      )}

      <span className="option-description">{display.description}</span>
      {option.since && <span className="option-meta">{text.since(option.since)}</span>}
      {option.deprecated && <span className="option-meta">{text.deprecated(option.deprecated)}</span>}
    </div>
  );
};
