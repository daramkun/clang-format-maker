import { RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CodePreview } from "../components/CodePreview";
import { OptionPanel } from "../components/OptionPanel";
import { YamlPreview } from "../components/YamlPreview";
import { createDefaultConfig, FormatConfig, OptionValue } from "../data/options";
import { downloadTextFile } from "../lib/download";
import { FormatterEngine } from "../lib/formatter";
import { formatCode } from "../lib/formatterWorkerClient";
import { getRawSampleCode } from "../lib/previewFormatter";
import { buildClangFormatYaml, YamlOutputMode } from "../lib/yaml";

export const App = () => {
  const [config, setConfig] = useState<FormatConfig>(() => createDefaultConfig());
  const [yamlMode, setYamlMode] = useState<YamlOutputMode>("compact");
  const [previewCode, setPreviewCode] = useState(() => getRawSampleCode());
  const [previewEngine, setPreviewEngine] = useState<FormatterEngine>("lightweight-preview");
  const [previewError, setPreviewError] = useState<string | undefined>();
  const [copied, setCopied] = useState(false);

  const yaml = useMemo(() => buildClangFormatYaml(config, yamlMode), [config, yamlMode]);
  const formatterYaml = useMemo(
    () => buildClangFormatYaml(config, "full", { includeUnsupported: false }),
    [config],
  );
  const sampleCode = getRawSampleCode();

  useEffect(() => {
    let cancelled = false;

    formatCode({
      source: sampleCode,
      config,
      yaml: formatterYaml,
      filename: "sample.cc",
    })
      .then((result) => {
        if (cancelled) {
          return;
        }

        setPreviewCode(result.code);
        setPreviewEngine(result.engine);
        setPreviewError(result.error);
      })
      .catch((error: Error) => {
        if (cancelled) {
          return;
        }

        setPreviewCode(sampleCode);
        setPreviewEngine("lightweight-preview");
        setPreviewError(error.message);
      });

    return () => {
      cancelled = true;
    };
  }, [config, formatterYaml, sampleCode]);

  const updateConfig = (key: string, value: OptionValue) => {
    setCopied(false);
    setConfig((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const resetConfig = () => {
    setCopied(false);
    setConfig(createDefaultConfig());
  };

  const copyYaml = async () => {
    await navigator.clipboard.writeText(yaml);
    setCopied(true);
  };

  return (
    <main className="app-shell">
      <header className="top-bar">
        <div>
          <h1>clang-format maker</h1>
          <p>Generate a typed .clang-format file and inspect the formatting impact.</p>
        </div>
        <button type="button" className="reset-button" onClick={resetConfig}>
          <RotateCcw size={16} />
          Reset
        </button>
      </header>

      <div className="workspace">
        <OptionPanel config={config} onChange={updateConfig} />

        <section className="preview-grid">
          <CodePreview title="Sample input" code={sampleCode} />
          <CodePreview
            title="Formatting preview"
            code={previewCode}
            meta={
              previewEngine === "clang-format-wasm"
                ? "clang-format WASM"
                : `lightweight fallback${previewError ? `: ${previewError}` : ""}`
            }
          />
          <YamlPreview
            yaml={yaml}
            mode={yamlMode}
            copied={copied}
            onModeChange={(mode) => {
              setCopied(false);
              setYamlMode(mode);
            }}
            onCopy={copyYaml}
            onDownload={() => downloadTextFile(".clang-format", yaml)}
          />
        </section>
      </div>
    </main>
  );
};
