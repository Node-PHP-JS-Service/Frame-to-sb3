import { FFmpeg as BaseFFmpeg } from "../classes.js";
export * from "../types.js";
export * from "../const.js";
export declare class FFmpeg extends BaseFFmpeg {
    protected createWorker(classWorkerURL?: string): Worker;
}
