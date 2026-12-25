import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";
const progresstext = document.getElementById("progresstext")
const progressbar = document.getElementById("progressbar")

const ffmpeg = new FFmpeg();

let ffmpegReady = false;

async function initFFmpeg() {
    if (ffmpegReady) return;

    const baseURL = `${import.meta.env.BASE_URL}ffmpeg`;

    const coreURL = await toBlobURL(
        `${baseURL}/ffmpeg-core.js`,
        "text/javascript"
    );

    const wasmURL = await toBlobURL(
        `${baseURL}/ffmpeg-core.wasm`,
        "application/wasm"
    );

    await ffmpeg.load({
        coreURL,
        wasmURL
    });

    ffmpegReady = true;
}

/**
 * 動画を指定FPSに変換し、PNGフレームとWAV音声を取得する
 *
 * @param {Blob} videoBlob 元動画
 * @param {number} fps 目標FPS
 * @returns {Promise<{
 *   frames: Blob[],
 *   audio: Blob
 * }>}
 */
export async function convertVideo(videoBlob, fps) {
    progressbar.value = 0
    progresstext.textContent = "FFmpegを初期化しています..."
    await initFFmpeg();

    if (!(videoBlob instanceof Blob)) {
        throw new TypeError("videoBlob must be a Blob");
    }

    if (!Number.isFinite(fps) || fps <= 0) {
        throw new RangeError("fps must be greater than 0");
    }

    const input = "input_video";
    const outputPattern = "frame_%06d.png";
    const audioFile = "audio.wav";

    progressbar.value = 1
    progresstext.textContent = "動画をFFmpegに読み込ませています..."
    // 動画をFFmpegに書き込む
    await ffmpeg.writeFile(input, await fetchFile(videoBlob));

    progressbar.value = 2
    progresstext.textContent = "全フレームをpngで読み込んでいます..."
    // フレームをPNGに変換
    await ffmpeg.exec([
        "-i", input,

        // 指定FPSに変換
        "-vf",
        `fps=${fps},scale=480:360:force_original_aspect_ratio=decrease`,

        // PNG出力
        "-start_number", "0",
        "-threads", "1",
        outputPattern
    ]);

    progressbar.value = 3
    progresstext.textContent = "音声をwavで読み込んでいます..."

    // 音声をWAVに変換
    await ffmpeg.exec([
        "-i", input,
        "-vn",
        "-acodec", "pcm_s16le",
        "-ar", "44100",
        "-ac", "2",
        audioFile
    ]);

    // PNGファイルを取得
    const frames = [];

    let index = 0;

    while (true) {
        const filename =
            `frame_${String(index).padStart(6, "0")}.png`;

        try {
            progressbar.value = 4
            progresstext.textContent = "ファイルリストにpngのblobを入れています..."
            const data = await ffmpeg.readFile(filename);

            frames.push(
                new Blob([data], {
                    type: "image/png"
                })
            );

            progressbar.value = 5
            progresstext.textContent = "不要になったpngのキャッシュを削除しています..."
            await ffmpeg.deleteFile(filename);
            index++;

        } catch {
            break;
        }
    }

    // WAVをBlobに変換
    let audio;

    try {
        await ffmpeg.exec([
            "-i", input,
            "-map", "0:a:0?",
            "-vn",
            "-acodec", "pcm_s16le",
            "-ar", "44100",
            "-ac", "2",
            audioFile
        ]);

        const audioData = await ffmpeg.readFile(audioFile);

        audio = new Blob([audioData], {
            type: "audio/wav"
        });

        await ffmpeg.deleteFile(audioFile);

    } catch (error) {
        audio = undefined;

        try {
            await ffmpeg.deleteFile(audioFile);
        } catch { }
    }

    progressbar.value = 7
    progresstext.textContent = "不要な動画ファイルのキャッシュを削除しています..."
    await ffmpeg.deleteFile(input);

    return {
        frames,
        audio
    };
}
