import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/bulana-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 12 Dec 2026 (Saturday; early Rajab) · "Hum Ko Bulana Ya (Rasool Allah)" (Owais Raza Qadri, xM35ah7cjxw,
   clip 52.3-133.0 s, complete refrain verses). Modern kalam -> NO lyric lines on screen: only the clearly heard words (p >= 0.5) as big
   beat-synced words + credits. REAL Madinah footage only (Pixabay 112361, 198164, 198162, 112360, 198163, credited), no characters,
   no clip repeated, pans follow the Green Dome. Silent render; audio in naat.yml. */
export const NAAT1212_DUR = 80.7;
const BEATS = (beats as { beats: number[] }).beats;
const GROUPS: G[] = [
  { a: 0, b: 5.0, words: [{ w: "KABHI", t: 0.05 }, { w: "TO", t: 2.08 }, { w: "SABZ", t: 2.3, big: true, gold: true }, { w: "GUMBAD", t: 3.04, big: true, gold: true }, { w: "KA", t: 3.84 }, { w: "UJALA", t: 4.22, big: true, hold: 4.9 }] },
  { a: 5.1, b: 10.8, words: [{ w: "HUM BHI", t: 5.16, big: true }, { w: "DEKHENGE", t: 5.7, big: true, hold: 10.6 }] },
  { a: 12.5, b: 18.1, words: [{ w: "HAMEIN", t: 12.6 }, { w: "BULWAYENGE", t: 13.28, big: true }, { w: "AAQA", t: 14.76, big: true, gold: true }, { w: "MADINA", t: 15.56, big: true, gold: true }, { w: "HUM BHI DEKHENGE", t: 16.44, hold: 17.9 }] },
  { a: 18.3, b: 25.1, words: [{ w: "KABHI", t: 18.42 }, { w: "SABZ", t: 20.56, big: true, gold: true }, { w: "GUMBAD", t: 21.36, big: true, gold: true }, { w: "KA", t: 21.94 }, { w: "UJALA", t: 22.4, big: true }, { w: "HUM BHI DEKHENGE", t: 23.56, hold: 24.900000000000002 }] },
  { a: 25.3, b: 31.8, words: [{ w: "HAMEIN", t: 25.4 }, { w: "BULWAYENGE", t: 26.0, big: true }, { w: "AAQA", t: 27.66, big: true, gold: true }, { w: "MADINA", t: 28.46, big: true, gold: true }, { w: "HUM BHI DEKHENGE", t: 29.12, hold: 31.6 }] },
  { a: 32.0, b: 37.6, words: [{ w: "HUM KO", t: 32.06 }, { w: "BULANA", t: 32.74, big: true }, { w: "YA", t: 33.1 }, { w: "RASOOL", t: 34.64, big: true, gold: true }, { w: "ALLAH", t: 35.52, big: true, gold: true, hold: 37.4 }] },
  { a: 37.8, b: 43.3, words: [{ w: "HUM KO", t: 37.94 }, { w: "BULANA", t: 38.72, big: true }, { w: "YA", t: 40.22 }, { w: "RASOOL", t: 41.18, big: true, gold: true }, { w: "ALLAH", t: 41.64, big: true, gold: true, hold: 43.099999999999994 }] },
  { a: 43.5, b: 46.4, words: [{ w: "DHADAK", t: 43.62, big: true }, { w: "UTHEGA", t: 44.38, big: true }, { w: "YE", t: 45.5 }, { w: "DIL", t: 45.84, big: true, gold: true, hold: 46.3 }] },
  { a: 46.6, b: 52.5, words: [{ w: "YA", t: 46.66 }, { w: "DHADAKNA", t: 46.74, big: true }, { w: "BHOOL", t: 47.52 }, { w: "JAYEGA", t: 48.26, big: true, hold: 52.0 }] },
  { a: 61.6, b: 68.1, words: [{ w: "DIL-E-BISMIL", t: 61.74, big: true, gold: true }, { w: "KA", t: 63.46 }, { w: "US DAR PAR", t: 63.8, big: true }, { w: "TAMASHA", t: 64.98, big: true }, { w: "HUM BHI DEKHENGE", t: 66.04, hold: 67.8 }] },
  { a: 68.3, b: 73.2, words: [{ w: "DIL-E-BISMIL", t: 68.36, big: true, gold: true }, { w: "TAMASHA", t: 70.72, big: true }, { w: "HUM BHI DEKHENGE", t: 71.48, hold: 73.0 }] },
  { a: 73.5, b: 80.7, words: [{ w: "HAMEIN", t: 73.6 }, { w: "BULWAYENGE", t: 74.0, big: true }, { w: "AAQA", t: 75.7, big: true, gold: true }, { w: "MADINA", t: 76.5, big: true, gold: true }, { w: "HUM BHI DEKHENGE", t: 77.1, hold: 80.0 }] },
];
const CREDIT: Credit = { title: ["Hum Ko", "Bulana"], kalam: "NAAT SHARIF", artist: "OWAIS RAZA QADRI", rights: "AUDIO © OSA ISLAMIC · SHARED WITH CREDIT" };
const XF = 0.8;
/* [id, seconds on screen, in-point s, pan keyframes [local s, px]] (16:9 source scaled to 1920 high = 3413 px wide) */
const CLIPS: { id: string; d: number; from: number; k: [number, number][] }[] = [
  { id: "112361", d: 13.4, from: 0, k: [[0, 1780], [13.4, 2000]] },
  { id: "198164", d: 20, from: 5, k: [[0, 1180], [20, 1340]] },
  { id: "198162", d: 20.8, from: 2, k: [[0, 1500], [20.8, 700]] },
  { id: "112360", d: 10.6, from: 0, k: [[0, 800], [10.6, 1450]] },
  { id: "198163", d: 19.9, from: 3, k: [[0, 900], [3, 620], [6, 820], [9, 1100], [12, 1480], [15, 1900], [19.9, 2250]] },
];
const starts = CLIPS.map((_, i) => CLIPS.slice(0, i).reduce((a, c) => a + c.d - XF, 0));

export const Naat1212: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.6], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1212_DUR - 0.6, NAAT1212_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {CLIPS.map((c, i) => {
        const a = starts[i], lt = t - a;
        if (lt < -0.05 || lt > c.d + 0.05) return null;
        const o = Math.min(i === 0 ? 1 : interpolate(lt, [0, XF], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }), i === CLIPS.length - 1 ? 1 : interpolate(lt, [c.d - XF, c.d], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
        const x = interpolate(lt, c.k.map((p) => p[0]), c.k.map((p) => p[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <Sequence key={c.id} from={Math.round(a * fps)} durationInFrames={Math.round((c.d + 0.1) * fps)} layout="none">
            <AbsoluteFill style={{ opacity: o, overflow: "hidden" }}>
              <OffthreadVideo src={staticFile(`d1212/t${c.id}.mp4`)} muted startFrom={c.from * 30} style={{ position: "absolute", left: 0, top: 0, height: 1920, width: 3413, maxWidth: "none", transform: `translate3d(${-x}px, 0, 0) scale(${1.03 + 0.003 * lt})`, transformOrigin: "50% 50%" }} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.45) 0%, rgba(8,4,14,0) 20%, rgba(8,4,14,0) 34%, rgba(8,4,14,0.35) 50%, rgba(8,4,14,0.55) 72%, rgba(8,4,14,0.3) 90%, rgba(8,4,14,0.25) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-440px)" }}><EndCard t={t} start={78.4} credit={CREDIT} /></div>
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)", opacity: t > 78.4 ? 0 : 1 }}>HUM KO BULANA YA RASOOL ALLAH · OWAIS RAZA QADRI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
