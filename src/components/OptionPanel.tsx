import {
  FormatConfig,
  formatOptions,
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

export const OptionPanel = ({ config, language, onChange }: OptionPanelProps) => (
  <aside className="option-panel">
    <div className="panel-header">
      <h2>{uiText[language].options}</h2>
      <span>{formatOptions.length}</span>
    </div>

    <div className="option-groups">
      {optionCategories.map((category) => {
        const options = formatOptions.filter((option) => option.category === category);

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
