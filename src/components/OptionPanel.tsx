import {
  categoryLabels,
  FormatConfig,
  formatOptions,
  optionCategories,
  OptionValue,
} from "../data/options";
import { OptionControl } from "./OptionControl";

interface OptionPanelProps {
  config: FormatConfig;
  onChange: (key: string, value: OptionValue) => void;
}

export const OptionPanel = ({ config, onChange }: OptionPanelProps) => (
  <aside className="option-panel">
    <div className="panel-header">
      <h2>Options</h2>
      <span>{formatOptions.length}</span>
    </div>

    <div className="option-groups">
      {optionCategories.map((category) => {
        const options = formatOptions.filter((option) => option.category === category);

        return (
          <section className="option-group" key={category}>
            <h3>{categoryLabels[category]}</h3>
            {options.map((option) => (
              <OptionControl
                key={option.key}
                option={option}
                value={config[option.key]}
                onChange={onChange}
              />
            ))}
          </section>
        );
      })}
    </div>
  </aside>
);
