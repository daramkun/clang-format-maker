declare module "@wasm-fmt/clang-format/vite" {
  export type InitInput =
    | RequestInfo
    | URL
    | Response
    | BufferSource
    | WebAssembly.Module;

  export default function initAsync(initInput?: InitInput | Promise<InitInput>): Promise<void>;

  export function format(source: string, filename: string, config: string): string;
}
