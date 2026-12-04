"use strict";

const { RenderingAudioContext, encoder } = require("../src");

function show(label, audio) {
  console.log(label + "左", [...audio.getChannelData(0)].join(" "));
  console.log(label + "右", [...audio.getChannelData(1)].join(" "));
}

async function play(samples, srcRate, dstRate) {
  const wav = await encoder.encode({
    sampleRate: srcRate,
    channelData: samples,
  }, { type: "wav", float: true, bitDepth: 32 });
  const ctx = new RenderingAudioContext({
    sampleRate: dstRate,
    numberOfChannels: 2,
    blockSize: 128,
  });
  return ctx.decodeAudioData(wav);
}

async function main() {
  const sameL = Float32Array.from([0, 0.25, 0.5, 0.75]);
  const sameR = Float32Array.from([1, 0.75, 0.5, 0.25]);
  show("原速", await play([sameL, sameR], 3000, 3000));

  const halfL = Float32Array.from([0, 1, 0, 1, 0, 1, 0, 1]);
  const halfR = Float32Array.from([1, 0, 1, 0, 1, 0, 1, 0]);
  show("降半", await play([halfL, halfR], 6000, 3000));

  const rainL = Float32Array.from([0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75]);
  const rainR = Float32Array.from([1, 0.875, 0.75, 0.625, 0.5, 0.375, 0.25, 0.125]);
  show("雨点", await play([rainL, rainR], 4800, 3000));

  const longL = Float32Array.from([0, 0.5, 1, 0.25]);
  const longR = Float32Array.from([0.25, 0.5, 0.75, 1]);
  show("拉长", await play([longL, longR], 3000, 6000));
}

main().catch((err) => {
  console.log(String(err && err.message || err));
  process.exitCode = 1;
});
