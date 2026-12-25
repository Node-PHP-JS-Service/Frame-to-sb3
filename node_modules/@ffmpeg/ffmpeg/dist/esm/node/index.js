import { Worker as ThreadWorker } from "node:worker_threads";
import { pathToFileURL } from "node:url";
import { FFmpeg as BaseFFmpeg } from "../classes.js";
export * from "../types.js";
export * from "../const.js";
class NodeWorker {
    onmessage = null;
    onerror = null;
    #worker;
    #terminated = false;
    constructor(url) {
        this.#worker = new ThreadWorker(url);
        const fail = (error) => {
            this.#terminated = true;
            this.onerror?.({ error, message: error instanceof Error ? error.message : String(error), preventDefault() { } });
        };
        this.#worker.on("message", (data) => this.onmessage?.({ data }));
        this.#worker.on("error", fail);
        this.#worker.on("messageerror", fail);
        this.#worker.on("exit", (code) => {
            if (!this.#terminated && code !== 0)
                fail(new Error(`Worker exited with code ${code}`));
        });
    }
    postMessage(message, transfer = []) {
        this.#worker.postMessage(message, transfer);
    }
    terminate() {
        this.#terminated = true;
        void this.#worker.terminate();
    }
}
export class FFmpeg extends BaseFFmpeg {
    createWorker(classWorkerURL) {
        const url = !classWorkerURL
            ? new URL("./worker.js", import.meta.url)
            : /^(file|https?|data):/i.test(classWorkerURL)
                ? new URL(classWorkerURL)
                : pathToFileURL(classWorkerURL);
        return new NodeWorker(url);
    }
}
