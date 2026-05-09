import { Languages, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CodePreview } from "../components/CodePreview";
import { OptionPanel } from "../components/OptionPanel";
import { YamlPreview } from "../components/YamlPreview";
import { createDefaultConfig, FormatConfig, isClangFormatLanguage, OptionValue } from "../data/options";
import { DisplayLanguage, languageLabels, uiText } from "../i18n";
import { downloadTextFile } from "../lib/download";
import { FormatterEngine } from "../lib/formatter";
import { formatCode } from "../lib/formatterWorkerClient";
import { getRawSampleCode } from "../lib/previewFormatter";
import { buildClangFormatYaml, YamlOutputMode } from "../lib/yaml";

const getInitialLanguage = (): DisplayLanguage => {
  const stored = window.localStorage.getItem("display-language");
  return stored === "ko" || stored === "en" ? stored : "en";
};

export const App = () => {
  const [config, setConfig] = useState<FormatConfig>(() => createDefaultConfig());
  const [yamlMode, setYamlMode] = useState<YamlOutputMode>("compact");
  const [language, setLanguage] = useState<DisplayLanguage>(() => getInitialLanguage());
  const [sampleCode, setSampleCode] = useState(() => getRawSampleCode());
  const [previewCode, setPreviewCode] = useState(() => getRawSampleCode());
  const [previewEngine, setPreviewEngine] = useState<FormatterEngine>("lightweight-preview");
  const [previewError, setPreviewError] = useState<string | undefined>();
  const [sampleCollapsed, setSampleCollapsed] = useState(false);
  const [yamlCollapsed, setYamlCollapsed] = useState(false);
  const [copied, setCopied] = useState(false);
  const text = uiText[language];
  const targetLanguage = isClangFormatLanguage(config.Language) ? config.Language : "Cpp";

  const yaml = useMemo(
    () => buildClangFormatYaml(config, yamlMode, { language: targetLanguage }),
    [config, targetLanguage, yamlMode],
  );
  const formatterYaml = useMemo(
    () => buildClangFormatYaml(config, "full", { includeUnsupported: false, language: targetLanguage }),
    [config, targetLanguage],
  );
  const previewGridClass = [
    "preview-grid",
    sampleCollapsed ? "sample-collapsed" : "",
    yamlCollapsed ? "yaml-collapsed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("display-language", language);
  }, [language]);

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

  const resetSampleCode = () => {
    setSampleCode(getRawSampleCode());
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
          <p>{text.tagline}</p>
        </div>
        <div className="top-actions">
          <div className="language-switcher">
            <Languages size={16} aria-hidden="true" />
            <div className="segmented-control" aria-label={text.languageControlLabel}>
              {(["en", "ko"] as DisplayLanguage[]).map((displayLanguage) => (
                <button
                  key={displayLanguage}
                  type="button"
                  className={language === displayLanguage ? "active" : ""}
                  onClick={() => setLanguage(displayLanguage)}
                >
                  {languageLabels[displayLanguage]}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="reset-button" onClick={resetConfig}>
            <RotateCcw size={16} />
            {text.reset}
          </button>
        </div>
      </header>

      <div className="workspace">
        <OptionPanel config={config} language={language} onChange={updateConfig} />

        <section className={previewGridClass}>
          <CodePreview
            title={text.sampleInput}
            code={sampleCode}
            editable
            collapsed={sampleCollapsed}
            collapseLabel={text.collapsePanel}
            expandLabel={text.expandPanel}
            resetLabel={text.resetSample}
            onChange={setSampleCode}
            onToggleCollapsed={() => setSampleCollapsed((current) => !current)}
            onReset={resetSampleCode}
          />
          <CodePreview
            title={text.formattingPreview}
            code={previewCode}
            meta={
              previewEngine === "clang-format-wasm"
                ? "clang-format WASM"
                : `${text.fallbackPrefix}${previewError ? `: ${previewError}` : ""}`
            }
          />
          <YamlPreview
            yaml={yaml}
            mode={yamlMode}
            language={language}
            copied={copied}
            collapsed={yamlCollapsed}
            onModeChange={(mode) => {
              setCopied(false);
              setYamlMode(mode);
            }}
            onToggleCollapsed={() => setYamlCollapsed((current) => !current)}
            onCopy={copyYaml}
            onDownload={() => downloadTextFile(".clang-format", yaml)}
          />
        </section>
      </div>
    </main>
  );
};
