import SparkMD5 from "spark-md5";
import JSZip from "jszip";

const progresstext = document.getElementById("progresstext");
const progressbar = document.getElementById("progressbar");

// Blob等からMD5ハッシュを生成
async function getMD5(blob) {
  const buffer = await blob.arrayBuffer();
  return SparkMD5.ArrayBuffer.hash(buffer);
}

async function getWavInfo(blob) {
  const buffer = await blob.arrayBuffer();
  const view = new DataView(buffer);

  const riff = String.fromCharCode(
    ...new Uint8Array(buffer, 0, 4)
  );

  const wave = String.fromCharCode(
    ...new Uint8Array(buffer, 8, 4)
  );

  if (riff !== "RIFF" || wave !== "WAVE") {
    throw new Error("WAVファイルではありません");
  }

  let offset = 12;
  let sampleRate = 0;
  let channels = 0;
  let bitsPerSample = 0;
  let dataSize = 0;

  while (offset + 8 <= buffer.byteLength) {
    const id = String.fromCharCode(
      ...new Uint8Array(buffer, offset, 4)
    );

    const size = view.getUint32(offset + 4, true);

    if (id === "fmt ") {
      channels = view.getUint16(offset + 10, true);
      sampleRate = view.getUint32(offset + 12, true);
      bitsPerSample = view.getUint16(offset + 22, true);
    }

    if (id === "data") {
      dataSize = size;
      break;
    }

    offset += 8 + size + (size % 2);
  }

  const sampleCount =
    dataSize / (channels * bitsPerSample / 8);

  return {
    rate: sampleRate,
    sampleCount
  };
}

export async function Package(data, fps) {
  const zip = new JSZip();

  progresstext.textContent = "Project.jsonを読み込んでいます...";
  let project = await fetch("project.json")
  project = await project.json()

  project["targets"][0]["blocks"]["bR6xLV$ZS2#27#uxxY/j"]["inputs"]["VALUE"][1][1] = fps
  

  // 実際には、上の部分を既存のproject定義に置き換える
  // =========================================

  const target = project.targets[0];

  // =========================================
  // フレーム画像の登録
  // =========================================

  progresstext.textContent = "画像をパッケージしています...";

  const frames = data.frames;

  for (let i = 0; i < frames.length; i++) {
    const frame = frames[i];

    const hash = await getMD5(frame);
    const filename = `${hash}.png`;

    target.costumes.push({
      name: `frame-${i}`,
      dataFormat: "png",
      assetId: hash,
      md5ext: filename,
      bitmapResolution: 1,
      rotationCenterX: 240,
      rotationCenterY: 180
    });

    zip.file(filename, frame);

    progressbar.value = 9 + (i / frames.length) * 80;
  }

  // =========================================
  // 音声の登録
  // =========================================

  if (data.audio && data.audio.size > 0) {
    progresstext.textContent = "音声をパッケージしています...";

    const audio = data.audio;
    const hash = await getMD5(audio);
    const filename = `${hash}.wav`;

    const info = await getWavInfo(audio);

    target.sounds.push({
      name: "sound",
      assetId: hash,
      dataFormat: "wav",
      format: "",
      rate: info.rate,
      sampleCount: info.sampleCount,
      md5ext: filename
    });

    zip.file(filename, audio);

  } else {
    // 音声がない場合は音声再生ブロックも削除
    const blocks = target.blocks;

    const soundBlockIds = [
      "@^A*NyCs,8o6p%/!A_Jq",
      "JI3Q;h|EeuVvz8[-Cs:2",
      "dDU/itV^AP2=mIh%-JZK",
      "tRDEWR(.mUvd#5-DFn?8"
    ];

    for (const id of soundBlockIds) {
      delete blocks[id];
    }
  }

  // =========================================
  // project.json
  // =========================================

  progresstext.textContent = "project.jsonを作成しています...";
  progressbar.value = 92;

  zip.file("project.json", JSON.stringify(project));

  // =========================================
  // ZIP生成
  // =========================================

  progresstext.textContent = "ZIPを生成しています...";
  progressbar.value = 9;

  const result = await zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: {
      level: 6
    }
  });


  return result;
}
