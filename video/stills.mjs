// node stills.mjs <CompId> <outdir> t1 t2 ...  (bundle once, render stills at the given seconds)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const [comp, out, ...ts] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp, inputProps: { withAudio: false, ...(process.env.PROPS ? JSON.parse(process.env.PROPS) : {}) } });
for (const t of ts) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(parseFloat(t) * 30));
  await renderStill({ composition, serveUrl, output: `${out}/${comp}_${String(frame).padStart(5, "0")}.png`, frame, inputProps: { withAudio: false, ...(process.env.PROPS ? JSON.parse(process.env.PROPS) : {}) }, scale: Number(process.env.SCALE || 0.4) });
}
console.log("done");
