import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/maang-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 16 Dec 2026 · "Dar-e-Mustafa se maang / Mera Koi Nahin Hai" (Amjad Sabri, GE2NdsovWuI, clip
   31.0-107.5 s). Modern kalam -> NO lyric lines, only clearly heard words, beat-synced, + credits. REAL footage: Green
   Dome and Masjid an-Nabawi (Wikimedia Commons), lantern (darkness) and dawn clouds (light) from Pixabay. Silent render. */
export const NAAT1216_DUR = 76.5;
const BEATS = (beats as { beats: number[] }).beats;
const w = (s: string, t: number, gold = false, hold?: number) => ({ w: s, t, big: true, gold, hold });
const ask = (a: number, b: number, t: number[]): G => ({ a, b, words: [w("DAR-E-MUSTAFA", t[0], true), w("SE", t[1]), w("MAANG", t[1] + 0.3)] });
const habib = (a: number, b: number, t: number[]): G => ({ a, b, words: [w("ALLAH KE", t[0]), w("HABIB", t[1], true), w("SHAH-E-AMBIYA", t[2], true), w("SE MAANG", t[3])] });
const GROUPS: G[] = [
  { a: 0.6, b: 8.6, words: [w("JO KUCH", 0.8), w("BHI", 2.6), w("MANGNA", 2.9, true), w("HAI", 3.9, true)] },
  ask(9.4, 14.6, [9.6, 13.0]),
  habib(15.0, 23.2, [15.2, 18.7, 19.8, 22.2]),
  { a: 23.6, b: 31.4, words: [w("JO KUCH", 23.8), w("BHI", 25.1), w("MANGNA", 25.5, true), w("HAI", 26.9, true)] },
  ask(31.9, 36.8, [32.2, 34.7]),
  habib(37.2, 46.0, [37.4, 40.0, 41.3, 44.2]),
  { a: 53.6, b: 63.0, words: [w("AB TAK", 53.9), w("KAHAN", 55.7), w("ANDHERON", 56.7, true), w("MEIN", 58.8), w("BHATKA", 60.3), w("HUA", 61.2)] },
  { a: 64.0, b: 72.6, words: [w("ROSHNI", 65.4, true), w("NOOR-E-KHUDA", 70.1, true), w("SE MAANG", 71.8)] },
];
const CREDIT: Credit = { title: ["Dar-e-Mustafa", "Se Maang"], kalam: "NAAT", artist: "AMJAD SABRI", rights: "AUDIO © AMJAD SABRI AND PUBLISHER · SHARED WITH CREDIT" };
const XF = 0.9;
/* a, b = shot start/end; photos: width/height, x-focus from/to, zoom from/to */
type Shot = { f: string; a: number; b: number; ar?: number; x?: [number, number]; z: [number, number] };
const SHOTS: Shot[] = [
  { f: "a.jpg", a: 0, b: 9.2, ar: 2600 / 1734, x: [0.76, 0.72], z: [1.0, 1.1] },
  { f: "b.jpg", a: 9.2, b: 14.9, ar: 2600 / 1950, x: [0.48, 0.55], z: [1.08, 1.0] },
  { f: "c.jpg", a: 14.9, b: 23.5, ar: 2600 / 1950, x: [0.25, 0.7], z: [1.02, 1.08] },
  { f: "d.jpg", a: 23.5, b: 37.2, ar: 2600 / 1734, x: [0.26, 0.36], z: [1.0, 1.12] },
  { f: "e.jpg", a: 37.2, b: 46.6, ar: 1440 / 1734, x: [0.5, 0.75], z: [1.0, 1.1] },
  { f: "f.jpg", a: 46.6, b: 53.6, ar: 1920 / 2560, x: [0.5, 0.5], z: [1.1, 1.0] },
  { f: "g.mp4", a: 53.6, b: 63.6, z: [1.0, 1.08] },
  { f: "h.mp4", a: 63.6, b: 72.4, z: [1.06, 1.0] },
  { f: "d.jpg", a: 72.4, b: NAAT1216_DUR + 1, ar: 2600 / 1734, x: [0.28, 0.3], z: [1.0, 1.08] },
];

export const Naat1216: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.5], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1216_DUR - 0.6, NAAT1216_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SHOTS.map((s, i) => {
        const from = i === 0 ? 0 : s.a - XF / 2, to = s.b + XF / 2;
        const p = Math.min(1, Math.max(0, (t - from) / (to - from)));
        const z = s.z[0] + (s.z[1] - s.z[0]) * p;
        const o = i === 0 ? 1 : Math.min(1, Math.max(0, (t - from) / XF));
        let body: React.ReactNode;
        if (s.f.endsWith(".mp4")) body = <OffthreadVideo muted src={staticFile(`d1216naat/${s.f}`)} style={{ width: 1080, height: 1920, objectFit: "cover", transform: `scale(${z})` }} />;
        else {
          const h = Math.max(1920, 1080 / s.ar!), wd = h * s.ar!, x = -(wd - 1080) * (s.x![0] + (s.x![1] - s.x![0]) * p);
          body = <Img src={staticFile(`d1216naat/${s.f}`)} style={{ position: "absolute", left: 0, top: 0, width: wd, height: h, maxWidth: "none", transform: `translate3d(${x}px, 0, 0) scale(${z})`, transformOrigin: `${-x + 540}px 55%` }} />;
        }
        return (
          <Sequence key={i} from={Math.round(from * fps)} durationInFrames={Math.round((Math.min(to, NAAT1216_DUR) - from) * fps)} layout="none">
            <AbsoluteFill style={{ opacity: o, overflow: "hidden" }}>{body}</AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.45) 0%, rgba(8,4,14,0.1) 20%, rgba(8,4,14,0.2) 34%, rgba(8,4,14,0.5) 50%, rgba(8,4,14,0.45) 72%, rgba(8,4,14,0.3) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      {t > 73.4 && <AbsoluteFill style={{ background: "rgba(8,4,14,0.6)", opacity: Math.min(1, (t - 73.4) * 2) }} />}
      {t < 73.6 && <div style={{ position: "absolute", inset: 0, transform: "scale(0.82)" }}><Words t={t} pulse={pulse} groups={GROUPS} /></div>}
      {[[9.6, 14.6], [32.2, 36.8]].map(([x, y]) => t >= x && t < y && <div key={x} style={{ position: "absolute", top: 1330, left: 60, right: 60, textAlign: "center", fontFamily: "EB Garamond, serif", fontStyle: "italic", fontSize: 40, color: "#fff5e8", textShadow: "0 3px 16px rgba(0,0,0,0.95)", opacity: Math.min(1, (t - x) * 4) }}>Sallallahu Alaihi Wa Alihi Wasallam</div>)}
      <EndCard t={t} start={73.4} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.9)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.9)", textShadow: "0 2px 10px rgba(0,0,0,0.9)", opacity: t > 73.4 ? 0 : 1 }}>DAR-E-MUSTAFA SE MAANG · AMJAD SABRI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
