import type { FFmpegCoreModuleFactory } from "@ffmpeg/types";
declare global {
    interface WorkerGlobalScope {
        createFFmpegCore: FFmpegCoreModuleFactory;
    }
}
