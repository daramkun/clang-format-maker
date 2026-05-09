import { FormatConfig } from "../data/options";

export type FormatterEngine = "clang-format-wasm" | "lightweight-preview";

export interface FormatRequest {
  source: string;
  config: FormatConfig;
  yaml: string;
  filename?: string;
}

export interface FormatResult {
  code: string;
  engine: FormatterEngine;
  error?: string;
}
