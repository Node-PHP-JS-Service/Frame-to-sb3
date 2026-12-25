// Web Worker globals for ../worker.js
import { parentPort } from "node:worker_threads";
const scope = globalThis;
scope.self = globalThis;
scope.postMessage = (message, transfer = []) => parentPort.postMessage(message, transfer);
