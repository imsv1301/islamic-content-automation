import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/huzoor-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 14 Dec 2026 (Rajab) · "Huzoor Dekhen Na" (Zohaib Ashrafi, _UkldZoG6oY, clip 39-118 s: "jhuki hui ye jabeen
   hai" and "hamara qalb-e-hazeen hai, huzoor dekhen na"). Modern kalam -> NO lyric lines: only the title words on the refrain,
   beat-synced, + credits. REAL Madinah photographs only (Wikimedia Commons, credited in the caption), slow Ken Burns, no photo
   repeated. Silent render; audio in naat.yml. */
export const NAAT1214_DUR = 79;
const BEATS = (beats as { beats: number[] }).beats;
const hz = (a: number, t1: number, t2: number, b: number): G => ({ a, b, words: [{ w: "HUZOOR", t: t1, big: true, gold: true }, { w: "DEKHEN", t: t2, big: true }, { w: "NA", t: t2 + 1.2, big: true, hold: b - 0.2 }] });
const GROUPS: G[] = [hz(7.2, 7.3, 9.85, 14.6), hz(22.7, 22.8, 26.15, 30.6), hz(40.9, 41.0, 44.25, 50.0), hz(56.8, 56.9, 59.8, 64.4), hz(71.2, 71.3, 74.0, 76.4)];
const CREDIT: Credit = { title: ["Huzoor", "Dekhen Na"], kalam: "NAAT SHARIF", artist: "ZOHAIB ASHRAFI", rights: "AUDIO © ZOHAIB ASHRAFI · SHARED WITH CREDIT" };
const XF = 1.0;
/* [file, width/height of the photo, start x-focus 0..1, end x-focus, start zoom, end zoom] */
const SHOTS: [string, number, number, number, number, number][] = [
  ["a", 1200 / 1600, 0.5, 0.55, 1.0, 1.12],
  ["b", 3600 / 2400, 0.8, 0.9, 1.02, 1.08],
  ["c", 3048 / 2016, 0.3, 0.68, 1.04, 1.1],
  ["d", 3631 / 2400, 0.42, 0.3, 1.1, 1.02],
  ["e", 3600 / 2400, 0.68, 0.8, 1.02, 1.14],
  ["f", 3600 / 2400, 0.25, 0.6, 1.05, 1.1],
  ["g", 3840 / 1616, 0.55, 0.42, 1.0, 1.08],
  ["h", 1611 / 2400, 0.45, 0.55, 1.14, 1.02],
  ["i", 2592 / 1944, 0.45, 0.6, 1.02, 1.12],
];
const D = (NAAT1214_DUR + XF * (SHOTS.length - 1)) / SHOTS.length;

export const Naat1214: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.6], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1214_DUR - 0.6, NAAT1214_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SHOTS.map(([f, ar, x0, x1, z0, z1], i) => {
        const lt = t - i * (D - XF);
        if (lt < 0 || lt > D) return null;
        const o = i === 0 ? 1 : Math.min(1, lt / XF);
        const p = lt / D, h = Math.max(1920, 1080 / ar), w = h * ar;
        const x = -(w - 1080) * (x0 + (x1 - x0) * p);
        return (
          <AbsoluteFill key={f} style={{ opacity: o, overflow: "hidden" }}>
            <Img src={staticFile(`d1214naat/${f}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, maxWidth: "none", transform: `translate3d(${x}px, 0, 0) scale(${z0 + (z1 - z0) * p})`, transformOrigin: `${-x + 540}px 55%` }} />
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.45) 0%, rgba(8,4,14,0) 20%, rgba(8,4,14,0) 34%, rgba(8,4,14,0.3) 50%, rgba(8,4,14,0.45) 72%, rgba(8,4,14,0.3) 90%, rgba(8,4,14,0.3) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-440px)" }}><EndCard t={t} start={76.4} credit={CREDIT} /></div>
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.9)", opacity: t > 76.4 ? 0 : 1 }}>HUZOOR DEKHEN NA · ZOHAIB ASHRAFI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
