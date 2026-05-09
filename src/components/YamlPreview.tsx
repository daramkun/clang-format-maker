import { Check, Copy, Download } from "lucide-react";
import { DisplayLanguage, uiText } from "../i18n";
import { YamlOutputMode } from "../lib/yaml";

interface YamlPreviewProps {
  yaml: string;
  mode: YamlOutputMode;
  language: DisplayLanguage;
  copied: boolean;
  onModeChange: (mode: YamlOutputMode) => void;
  onCopy: () => void;
  onDownload: () => void;
}

export const YamlPreview = ({
  yaml,
  mode,
  language,
  copied,
  onModeChange,
  onCopy,
  onDownload,
}: YamlPreviewProps) => {
  const text = uiText[language];

  return (
    <section className="preview-pane yaml-pane">
      <div className="preview-header">
        <h2>.clang-format</h2>
        <div className="button-row">
          <div className="segmented-control" aria-label={text.yamlModeLabel}>
            <button
              type="button"
              className={mode === "compact" ? "active" : ""}
              onClick={() => onModeChange("compact")}
            >
              {text.compact}
            </button>
            <button
              type="button"
              className={mode === "full" ? "active" : ""}
              onClick={() => onModeChange("full")}
            >
              {text.full}
            </button>
          </div>
          <button type="button" className="icon-button" onClick={onCopy} aria-label={text.copyYaml}>
            {copied ? <Check size={17} /> : <Copy size={17} />}
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={onDownload}
            aria-label={text.downloadYaml}
          >
            <Download size={17} />
          </button>
        </div>
      </div>
      <pre>
        <code>{yaml}</code>
      </pre>
    </section>
  );
};
