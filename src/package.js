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

  let project =
  {
    "targets": [
      {
        "isStage": true,
        "name": "Stage",
        "variables": {
          "`jEk@4|i[#Fk?(8x)AV.-my variable": [
            "変数",
            0
          ],
          "6aJO(`_wxWs[ixz*r4OW": [
            "count",
            20
          ],
          "bGu_SO`_0TP.`*CMW)t_": [
            "framerate",
            "5"
          ]
        },
        "lists": {},
        "broadcasts": {},
        "blocks": {
          "eiux?#mH*xqNeN#+q:=P": {
            "opcode": "control_forever",
            "next": null,
            "parent": "c)[hKqs!*{]`}UANq(w@",
            "inputs": {
              "SUBSTACK": [
                2,
                "ZO_WM|u.i(.!(j4ZHdhQ"
              ]
            },
            "fields": {},
            "shadow": false,
            "topLevel": false
          },
          "w`A!Kz%zSNAWHA+!sHnU": {
            "opcode": "event_whenflagclicked",
            "next": "=Oi7@9Vf;Vd%T;qja=cP",
            "parent": null,
            "inputs": {},
            "fields": {},
            "shadow": false,
            "topLevel": true,
            "x": 331,
            "y": 357
          },
          "=Oi7@9Vf;Vd%T;qja=cP": {
            "opcode": "data_setvariableto",
            "next": "bR6xLV$ZS2#27#uxxY/j",
            "parent": "w`A!Kz%zSNAWHA+!sHnU",
            "inputs": {
              "VALUE": [
                1,
                [
                  10,
                  "0"
                ]
              ]
            },
            "fields": {
              "VARIABLE": [
                "count",
                "6aJO(`_wxWs[ixz*r4OW"
              ]
            },
            "shadow": false,
            "topLevel": false
          },
          "bR6xLV$ZS2#27#uxxY/j": {
            "opcode": "data_setvariableto",
            "next": "c)[hKqs!*{]`}UANq(w@",
            "parent": "=Oi7@9Vf;Vd%T;qja=cP",
            "inputs": {
              "VALUE": [
                1,
                [
                  10,
                  fps
                ]
              ]
            },
            "fields": {
              "VARIABLE": [
                "framerate",
                "bGu_SO`_0TP.`*CMW)t_"
              ]
            },
            "shadow": false,
            "topLevel": false
          },
          "c)[hKqs!*{]`}UANq(w@": {
            "opcode": "sensing_resettimer",
            "next": "eiux?#mH*xqNeN#+q:=P",
            "parent": "bR6xLV$ZS2#27#uxxY/j",
            "inputs": {},
            "fields": {},
            "shadow": false,
            "topLevel": false
          },
          "ZO_WM|u.i(.!(j4ZHdhQ": {
            "opcode": "control_if",
            "next": null,
            "parent": "eiux?#mH*xqNeN#+q:=P",
            "inputs": {
              "SUBSTACK": [
                2,
                "y[!?3B6XG_ZW@tp_!F9@"
              ],
              "CONDITION": [
                2,
                "RFd@B8YaZ=gaq3R[6,=4"
              ]
            },
            "fields": {},
            "shadow": false,
            "topLevel": false
          },
          "E1MXUI-YDp,CVs#vKArI": {
            "opcode": "looks_nextbackdrop",
            "next": null,
            "parent": "y[!?3B6XG_ZW@tp_!F9@",
            "inputs": {},
            "fields": {},
            "shadow": false,
            "topLevel": false
          },
          "u=w|POK$G2o3RsB!eo5^": {
            "opcode": "sensing_timer",
            "next": null,
            "parent": "RFd@B8YaZ=gaq3R[6,=4",
            "inputs": {},
            "fields": {},
            "shadow": false,
            "topLevel": false
          },
          "sd8RH.`m~bx`@r^fOuF0": {
            "opcode": "operator_divide",
            "next": null,
            "parent": "pw!ZDf*-TpqQ++VJ]p[4",
            "inputs": {
              "NUM1": [
                1,
                [
                  4,
                  "1"
                ]
              ],
              "NUM2": [
                3,
                [
                  12,
                  "framerate",
                  "bGu_SO`_0TP.`*CMW)t_"
                ],
                [
                  4,
                  ""
                ]
              ]
            },
            "fields": {},
            "shadow": false,
            "topLevel": false
          },
          "pw!ZDf*-TpqQ++VJ]p[4": {
            "opcode": "operator_multiply",
            "next": null,
            "parent": "RFd@B8YaZ=gaq3R[6,=4",
            "inputs": {
              "NUM1": [
                3,
                "sd8RH.`m~bx`@r^fOuF0",
                [
                  4,
                  ""
                ]
              ],
              "NUM2": [
                3,
                [
                  12,
                  "count",
                  "6aJO(`_wxWs[ixz*r4OW"
                ],
                [
                  4,
                  ""
                ]
              ]
            },
            "fields": {},
            "shadow": false,
            "topLevel": false
          },
          "RFd@B8YaZ=gaq3R[6,=4": {
            "opcode": "operator_lt",
            "next": null,
            "parent": "ZO_WM|u.i(.!(j4ZHdhQ",
            "inputs": {
              "OPERAND1": [
                3,
                "pw!ZDf*-TpqQ++VJ]p[4",
                [
                  10,
                  ""
                ]
              ],
              "OPERAND2": [
                3,
                "u=w|POK$G2o3RsB!eo5^",
                [
                  10,
                  "50"
                ]
              ]
            },
            "fields": {},
            "shadow": false,
            "topLevel": false
          },
          "y[!?3B6XG_ZW@tp_!F9@": {
            "opcode": "data_changevariableby",
            "next": "E1MXUI-YDp,CVs#vKArI",
            "parent": "ZO_WM|u.i(.!(j4ZHdhQ",
            "inputs": {
              "VALUE": [
                1,
                [
                  4,
                  "1"
                ]
              ]
            },
            "fields": {
              "VARIABLE": [
                "count",
                "6aJO(`_wxWs[ixz*r4OW"
              ]
            },
            "shadow": false,
            "topLevel": false
          },
          "dDU/itV^AP2=mIh%-JZK": {
            "opcode": "sound_playuntildone",
            "next": null,
            "parent": "JI3Q;h|EeuVvz8[-Cs:2",
            "inputs": {
              "SOUND_MENU": [
                1,
                "tRDEWR(.mUvd#5-DFn?8"
              ]
            },
            "fields": {},
            "shadow": false,
            "topLevel": false
          },
          "tRDEWR(.mUvd#5-DFn?8": {
            "opcode": "sound_sounds_menu",
            "next": null,
            "parent": "dDU/itV^AP2=mIh%-JZK",
            "inputs": {},
            "fields": {
              "SOUND_MENU": [
                "sound",
                null
              ]
            },
            "shadow": true,
            "topLevel": false
          },
          "@^A*NyCs,8o6p%/!A_Jq": {
            "opcode": "event_whenflagclicked",
            "next": "JI3Q;h|EeuVvz8[-Cs:2",
            "parent": null,
            "inputs": {},
            "fields": {},
            "shadow": false,
            "topLevel": true,
            "x": 110,
            "y": 193
          },
          "JI3Q;h|EeuVvz8[-Cs:2": {
            "opcode": "control_forever",
            "next": null,
            "parent": "@^A*NyCs,8o6p%/!A_Jq",
            "inputs": {
              "SUBSTACK": [
                2,
                "dDU/itV^AP2=mIh%-JZK"
              ]
            },
            "fields": {},
            "shadow": false,
            "topLevel": false
          }
        },
        "comments": {},
        "currentCostume": 0,
        "costumes": [
        ],
        "sounds": [
        ],
        "volume": 100,
        "layerOrder": 0,
        "tempo": 60,
        "videoTransparency": 50,
        "videoState": "on",
        "textToSpeechLanguage": null
      }
    ],
    "monitors": [
      {
        "id": "6aJO(`_wxWs[ixz*r4OW",
        "mode": "default",
        "opcode": "data_variable",
        "params": {
          "VARIABLE": "count"
        },
        "spriteName": null,
        "value": 0,
        "width": 0,
        "height": 0,
        "x": 5,
        "y": 5,
        "visible": false,
        "sliderMin": 0,
        "sliderMax": 100,
        "isDiscrete": true
      },
      {
        "id": "bGu_SO`_0TP.`*CMW)t_",
        "mode": "default",
        "opcode": "data_variable",
        "params": {
          "VARIABLE": "framerate"
        },
        "spriteName": null,
        "value": 0,
        "width": 0,
        "height": 0,
        "x": 5,
        "y": 5,
        "visible": false,
        "sliderMin": 0,
        "sliderMax": 100,
        "isDiscrete": true
      }
    ],
    "extensions": [],
    "meta": {
      "semver": "3.0.0",
      "vm": "15.4.0",
      "agent": "ScratchVideo"
    }
  }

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
