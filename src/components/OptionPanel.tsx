import {
  FormatConfig,
  getFormatOptionsForLanguage,
  isClangFormatLanguage,
  optionCategories,
  OptionValue,
} from "../data/options";
import { DisplayLanguage, localizedCategoryLabels, uiText } from "../i18n";
import { OptionControl } from "./OptionControl";

interface OptionPanelProps {
  config: FormatConfig;
  language: DisplayLanguage;
  onChange: (key: string, value: OptionValue) => void;
}

export const OptionPanel = ({ config, language, onChange }: OptionPanelProps) => {
  const targetLanguage = isClangFormatLanguage(config.Language) ? config.Language : "Cpp";
  const visibleOptions = getFormatOptionsForLanguage(targetLanguage).filter((option) => {
    if (!option.dependsOn) return true;
    return config[option.dependsOn.key] === option.dependsOn.value;
  });

  return (
    <aside className="option-panel">
      <div className="panel-header">
        <h2>{uiText[language].options}</h2>
        <span>{visibleOptions.length}</span>
      </div>

      <div className="option-groups">
        {optionCategories.map((category) => {
          const options = visibleOptions.filter((option) => option.category === category);

          if (options.length === 0) {
            return null;
          }

          return (
            <section className="option-group" key={category}>
              <h3>{localizedCategoryLabels[language][category]}</h3>
              {options.map((option) => (
                <OptionControl
                  key={option.key}
                  option={option}
                  value={config[option.key]}
                  language={language}
                  onChange={onChange}
                />
              ))}
            </section>
          );
        })}
      </div>
    </aside>
  );
};
