import "./globals.js";
import "../worker.js";
import { parentPort } from "node:worker_threads";
import { pathToFileURL } from "node:url";
import { FFMessageType } from "../const.js";
const scope = globalThis;
const defaultCoreURL = () => import.meta.resolve("@ffmpeg/core");
// Paths (including Windows ones) become file: URLs, which is what import()
// and emscripten expect (#438).
const toURL = (pathOrURL) => /^(file|https?|data|blob):/i.test(pathOrURL) ? pathOrURL : pathToFileURL(pathOrURL).href;
parentPort.on("message", (data) => {
    if (data.type === FFMessageType.LOAD) {
        try {
            const { coreURL, wasmURL, ...config } = (data.data ?? {});
            const next = {
                ...data,
                data: {
                    ...config,
                    coreURL: coreURL ? toURL(coreURL) : defaultCoreURL(),
                    ...(wasmURL && { wasmURL: toURL(wasmURL) }),
                },
            };
            scope.onmessage({ data: next });
        }
        catch (e) {
            const error = e instanceof Error ? e : new Error(String(e));
            try {
                parentPort.postMessage({
                    id: data.id,
                    type: FFMessageType.ERROR,
                    data: error,
                });
            }
            catch {
                parentPort.postMessage({
                    id: data.id,
                    type: FFMessageType.ERROR,
                    data: error.message || error.toString(),
                });
            }
        }
        return;
    }
    scope.onmessage({ data });
});
