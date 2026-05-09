import initClangFormat, { format } from "@wasm-fmt/clang-format/vite";
import { FormatRequest, FormatResult } from "../lib/formatter";
import { buildPreviewCode } from "../lib/previewFormatter";

interface WorkerRequest extends FormatRequest {
  id: number;
}

let initPromise: Promise<void> | undefined;

const ensureClangFormat = () => {
  initPromise ??= initClangFormat();
  return initPromise;
};

const fallbackResult = (request: FormatRequest, error?: unknown): FormatResult => ({
  code: request.source || buildPreviewCode(request.config),
  engine: "lightweight-preview",
  error: error instanceof Error ? error.message : String(error ?? "Unknown formatter error"),
});

self.addEventListener("message", async (event: MessageEvent<WorkerRequest>) => {
  const { id, ...request } = event.data;

  try {
    await ensureClangFormat();
    const code = format(request.source, request.filename ?? "sample.cc", request.yaml);
    self.postMessage({
      id,
      code,
      engine: "clang-format-wasm",
    } satisfies FormatResult & { id: number });
  } catch (error) {
    self.postMessage({
      id,
      ...fallbackResult(request, error),
    } satisfies FormatResult & { id: number });
  }
});
