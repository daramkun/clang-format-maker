import { Check, Copy, Download } from "lucide-react";
import { YamlOutputMode } from "../lib/yaml";

interface YamlPreviewProps {
  yaml: string;
  mode: YamlOutputMode;
  copied: boolean;
  onModeChange: (mode: YamlOutputMode) => void;
  onCopy: () => void;
  onDownload: () => void;
}

export const YamlPreview = ({
  yaml,
  mode,
  copied,
  onModeChange,
  onCopy,
  onDownload,
}: YamlPreviewProps) => (
  <section className="preview-pane yaml-pane">
    <div className="preview-header">
      <h2>.clang-format</h2>
      <div className="button-row">
        <div className="segmented-control" aria-label="YAML output mode">
          <button
            type="button"
            className={mode === "compact" ? "active" : ""}
            onClick={() => onModeChange("compact")}
          >
            Compact
          </button>
          <button
            type="button"
            className={mode === "full" ? "active" : ""}
            onClick={() => onModeChange("full")}
          >
            Full
          </button>
        </div>
        <button type="button" className="icon-button" onClick={onCopy} aria-label="Copy YAML">
          {copied ? <Check size={17} /> : <Copy size={17} />}
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={onDownload}
          aria-label="Download .clang-format"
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
