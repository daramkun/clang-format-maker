import { FormatRequest, FormatResult } from "./formatter";

interface WorkerResponse extends FormatResult {
  id: number;
}

let worker: Worker | undefined;
let nextRequestId = 1;
const pendingRequests = new Map<
  number,
  {
    resolve: (result: FormatResult) => void;
    reject: (error: Error) => void;
  }
>();

const getWorker = () => {
  if (!worker) {
    worker = new Worker(new URL("../workers/formatter.worker.ts", import.meta.url), {
      type: "module",
    });

    worker.addEventListener("message", (event: MessageEvent<WorkerResponse>) => {
      const request = pendingRequests.get(event.data.id);
      if (!request) {
        return;
      }

      pendingRequests.delete(event.data.id);
      request.resolve({
        code: event.data.code,
        engine: event.data.engine,
        error: event.data.error,
      });
    });

    worker.addEventListener("error", (event) => {
      pendingRequests.forEach(({ reject }) => {
        reject(new Error(event.message || "Formatter worker failed."));
      });
      pendingRequests.clear();
    });
  }

  return worker;
};

export const formatCode = (request: FormatRequest): Promise<FormatResult> => {
  const id = nextRequestId;
  nextRequestId += 1;

  return new Promise((resolve, reject) => {
    pendingRequests.set(id, { resolve, reject });
    getWorker().postMessage({ id, ...request });
  });
};
