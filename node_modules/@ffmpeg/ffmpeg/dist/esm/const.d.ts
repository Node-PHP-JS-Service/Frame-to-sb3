export declare const MIME_TYPE_JAVASCRIPT = "text/javascript";
export declare const MIME_TYPE_WASM = "application/wasm";
export declare const CORE_VERSION = "0.13.0";
export declare const CORE_URL = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.13.0/dist/umd/ffmpeg-core.js";
export declare const CORE_JSPI_URL: string;
export declare const CORE_MT_URL: string;
export declare enum FFMessageType {
    LOAD = "LOAD",
    EXEC = "EXEC",
    FFPROBE = "FFPROBE",
    OPEN = "OPEN",
    READ = "READ",
    WRITE = "WRITE",
    CLOSE = "CLOSE",
    WRITE_FILE = "WRITE_FILE",
    READ_FILE = "READ_FILE",
    DELETE_FILE = "DELETE_FILE",
    RENAME = "RENAME",
    CREATE_DIR = "CREATE_DIR",
    LIST_DIR = "LIST_DIR",
    DELETE_DIR = "DELETE_DIR",
    ERROR = "ERROR",
    DOWNLOAD = "DOWNLOAD",
    PROGRESS = "PROGRESS",
    LOG = "LOG",
    MOUNT = "MOUNT",
    UNMOUNT = "UNMOUNT"
}
