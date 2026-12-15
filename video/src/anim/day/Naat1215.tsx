import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/badidoor-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama manqabat · 15 Dec 2026 (6 Rajab, Urs of Hazrat Khwaja Gharib Nawaz Rahmatullahi Alaih) · "Bari Door Se
   Aaey Hain" (Zohaib Ashrafi, VdrS21D6fqc, clip 223.4-273.3 s: "Shah-e-Ajmer mera maseeha hai tu ... iltija sun lo
   Shah-e-Umam ke liye"). Modern kalam -> NO lyric lines, only clearly heard words, beat-synced, + credits. REAL footage:
   Ajmer Sharif (Wikimedia Commons), lantern and marigold clips (Pixabay), Masjid an-Nabawi only on "Shah-e-Umam" (Wikimedia).
   Silent render; audio in naat.yml. */
export const NAAT1215_DUR = 49.9;
const BEATS = (beats as { beats: number[] }).beats;
const w = (s: string, t: number, gold = false, hold?: number) => ({ w: s, t, big: true, gold, hold });
const GROUPS: G[] = [
  { a: 0.1, b: 5.4, words: [w("SHAH-E", 0.2, true), w("AJMER", 1.05, true), w("MASEEHA", 3.3, false, 5.2)] },
  { a: 5.8, b: 15.8, words: [w("DARD", 5.8), w("MANDON", 6.45), w("KA", 8.1), w("MADAWA", 8.7, true, 15.5)] },
  { a: 16.6, b: 22.0, words: [w("TERI", 16.7), w("NISBAT", 17.6, true), w("KA", 18.4), w("DAAMAN", 19.0, false, 21.6)] },
  { a: 22.6, b: 27.0, words: [w("NISBAT", 23.2, true), w("KA", 23.7), w("DAAMAN", 24.0, false, 26.8)] },
  { a: 27.6, b: 32.6, words: [w("BAS", 27.65), w("DAWA", 28.35, true), w("RANJ-O-GHAM", 30.5)] },
  { a: 33.2, b: 43.6, words: [w("KHWAJA-E", 33.3, true), w("KHWAJGAN", 34.4, true)] },
  { a: 44.6, b: 47.2, words: [w("ILTIJA", 44.65), w("SUN LO", 45.6), w("SHAH-E-UMAM", 46.2, true)] },
];
const CREDIT: Credit = { title: ["Bari Door Se", "Aaey Hain"], kalam: "MANQABAT · KHWAJA GHARIB NAWAZ", artist: "ZOHAIB ASHRAFI", rights: "AUDIO © ZOHAIB ASHRAFI · SHARED WITH CREDIT" };
const XF = 0.9;
/* a, b = shot start/end; photos: width/height, x-focus from/to, zoom from/to */
type Shot = { f: string; a: number; b: number; ar?: number; x?: [number, number]; z: [number, number] };
const SHOTS: Shot[] = [
  { f: "a.jpg", a: 0, b: 8.3, ar: 1552 / 2400, x: [0.55, 0.45], z: [1.0, 1.12] },
  { f: "b.jpg", a: 8.3, b: 16.4, ar: 4080 / 1836, x: [0.3, 0.55], z: [1.02, 1.08] },
  { f: "c.jpg", a: 16.4, b: 27.4, ar: 1228 / 1442, x: [0.45, 0.55], z: [1.16, 1.02] },
  { f: "d.mp4", a: 27.4, b: 33.1, z: [1.0, 1.08] },
  { f: "e.mp4", a: 33.1, b: 39.8, z: [1.06, 1.0] },
  { f: "f.jpg", a: 39.8, b: 44.4, ar: 998 / 1417, x: [0.5, 0.5], z: [1.0, 1.1] },
  { f: "g.jpg", a: 44.4, b: NAAT1215_DUR + 1, ar: 5184 / 3456, x: [0.66, 0.66], z: [1.0, 1.1] },
];

export const Naat1215: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.5], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1215_DUR - 0.6, NAAT1215_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SHOTS.map((s, i) => {
        const from = i === 0 ? 0 : s.a - XF / 2, to = s.b + XF / 2;
        const p = Math.min(1, Math.max(0, (t - from) / (to - from)));
        const z = s.z[0] + (s.z[1] - s.z[0]) * p;
        const o = i === 0 ? 1 : Math.min(1, Math.max(0, (t - from) / XF));
        let body: React.ReactNode;
        if (s.f.endsWith(".mp4")) body = <OffthreadVideo muted src={staticFile(`d1215naat/${s.f}`)} style={{ width: 1080, height: 1920, objectFit: "cover", transform: `scale(${z})` }} />;
        else {
          const h = Math.max(1920, 1080 / s.ar!), wd = h * s.ar!, x = -(wd - 1080) * (s.x![0] + (s.x![1] - s.x![0]) * p);
          body = <Img src={staticFile(`d1215naat/${s.f}`)} style={{ position: "absolute", left: 0, top: 0, width: wd, height: h, maxWidth: "none", transform: `translate3d(${x}px, 0, 0) scale(${z})`, transformOrigin: `${-x + 540}px 55%` }} />;
        }
        return (
          <Sequence key={s.f} from={Math.round(from * fps)} durationInFrames={Math.round((Math.min(to, NAAT1215_DUR) - from) * fps)} layout="none">
            <AbsoluteFill style={{ opacity: o, overflow: "hidden" }}>{body}</AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.45) 0%, rgba(8,4,14,0.1) 20%, rgba(8,4,14,0.2) 34%, rgba(8,4,14,0.5) 50%, rgba(8,4,14,0.45) 72%, rgba(8,4,14,0.3) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      {t > 47.4 && <AbsoluteFill style={{ background: "rgba(8,4,14,0.6)", opacity: Math.min(1, (t - 47.4) * 2) }} />}
      {t < 47.6 && <Words t={t} pulse={pulse} groups={GROUPS} />}
      {t >= 46.2 && t < 47.6 && <div style={{ position: "absolute", top: 1270, left: 60, right: 60, textAlign: "center", fontFamily: "EB Garamond, serif", fontStyle: "italic", fontSize: 40, color: "#fff5e8", textShadow: "0 3px 16px rgba(0,0,0,0.95)", opacity: Math.min(1, (t - 46.2) * 4) }}>Sallallahu Alaihi Wa Alihi Wasallam</div>}
      <EndCard t={t} start={47.4} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.9)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.9)", textShadow: "0 2px 10px rgba(0,0,0,0.9)", opacity: t > 47.4 ? 0 : 1 }}>BARI DOOR SE AAEY HAIN · ZOHAIB ASHRAFI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
