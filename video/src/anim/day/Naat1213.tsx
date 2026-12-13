import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/jabeen-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 13 Dec 2026 (Rajab) · "Jabeen Meri Ho Sang-e-Dar Tumhara Ya Rasool Allah" (Zohaib Ashrafi, eMh9pzfRDqU,
   clip 28.2-101.4 s: the refrain four times and "yahi hai ek jeene ka sahara" twice, ending before the next verse). Modern kalam
   -> NO lyric lines on screen: only the clearly heard words as big beat-synced words + credits. REAL Madinah footage only
   (Pixabay 198164, 112361, 198162, 112360, 198163, credited), no characters, no clip repeated. Silent render; audio in naat.yml. */
export const NAAT1213_DUR = 73.2;
const BEATS = (beats as { beats: number[] }).beats;
const GROUPS: G[] = [
  { a: 0.0, b: 4.5, words: [{ w: "JABEEN", t: 0.05, big: true, gold: true }, { w: "MERI", t: 2.3, big: true }, { w: "HO", t: 3.8 }] },
  { a: 4.6, b: 9.0, words: [{ w: "SANG-E-DAR", t: 4.6, big: true, gold: true }, { w: "TUMHARA", t: 7.5, big: true }] },
  { a: 9.1, b: 12.65, words: [{ w: "YA", t: 9.1 }, { w: "RASOOL", t: 10.6, big: true, gold: true }, { w: "ALLAH", t: 11.3, big: true, gold: true, hold: 12.4 }] },
  { a: 12.8, b: 16.5, words: [{ w: "JABEEN", t: 12.8, big: true, gold: true }, { w: "MERI", t: 14.3, big: true }, { w: "HO", t: 15.8 }] },
  { a: 16.6, b: 21.2, words: [{ w: "SANG-E-DAR", t: 16.6, big: true, gold: true }, { w: "TUMHARA", t: 18.9, big: true }] },
  { a: 21.3, b: 24.65, words: [{ w: "YA", t: 21.3 }, { w: "RASOOL", t: 22.5, big: true, gold: true }, { w: "ALLAH", t: 23.3, big: true, gold: true, hold: 24.4 }] },
  { a: 24.8, b: 28.7, words: [{ w: "JABEEN", t: 24.8, big: true, gold: true }, { w: "MERI", t: 26.3, big: true }, { w: "HO", t: 27.4 }] },
  { a: 28.8, b: 32.9, words: [{ w: "SANG-E-DAR", t: 28.8, big: true, gold: true }, { w: "TUMHARA", t: 31.4, big: true }] },
  { a: 33.0, b: 36.65, words: [{ w: "YA", t: 33.0 }, { w: "RASOOL", t: 34.2, big: true, gold: true }, { w: "ALLAH", t: 35.3, big: true, gold: true, hold: 36.4 }] },
  { a: 36.8, b: 40.6, words: [{ w: "JABEEN", t: 36.8, big: true, gold: true }, { w: "MERI", t: 38.3, big: true }, { w: "HO", t: 39.4 }] },
  { a: 40.7, b: 45.1, words: [{ w: "SANG-E-DAR", t: 40.7, big: true, gold: true }, { w: "TUMHARA", t: 43.4, big: true }] },
  { a: 45.2, b: 48.75, words: [{ w: "YA", t: 45.2 }, { w: "RASOOL", t: 46.5, big: true, gold: true }, { w: "ALLAH", t: 47.3, big: true, gold: true, hold: 48.5 }] },
  { a: 48.9, b: 54.5, words: [{ w: "YAHI HAI EK", t: 48.9 }, { w: "JEENE", t: 52.4, big: true }, { w: "KA", t: 53.9 }] },
  { a: 54.6, b: 57.0, words: [{ w: "SAHARA", t: 54.6, big: true, gold: true, hold: 56.8 }] },
  { a: 57.1, b: 61.05, words: [{ w: "YA", t: 57.1 }, { w: "RASOOL", t: 58.1, big: true, gold: true }, { w: "ALLAH", t: 59.3, big: true, gold: true, hold: 60.8 }] },
  { a: 61.2, b: 66.5, words: [{ w: "YAHI HAI EK", t: 61.2 }, { w: "JEENE", t: 64.4, big: true }, { w: "KA", t: 65.9 }] },
  { a: 66.6, b: 69.1, words: [{ w: "SAHARA", t: 66.6, big: true, gold: true, hold: 68.9 }] },
  { a: 69.2, b: 73.2, words: [{ w: "YA", t: 69.2 }, { w: "RASOOL", t: 70.1, big: true, gold: true }, { w: "ALLAH", t: 71.4, big: true, gold: true, hold: 72.9 }] },
];
const CREDIT: Credit = { title: ["Jabeen Meri Ho", "Sang-e-Dar"], kalam: "NAAT SHARIF", artist: "ZOHAIB ASHRAFI", rights: "AUDIO © ZOHAIB ASHRAFI · SHARED WITH CREDIT" };
const XF = 0.8;
/* [id, seconds on screen, in-point s, pan keyframes [local s, px]] (16:9 source scaled to 1920 high = 3413 px wide) */
const CLIPS: { id: string; d: number; from: number; k: [number, number][] }[] = [
  { id: "198164", d: 18, from: 5, k: [[0, 1180], [18, 1340]] },
  { id: "112361", d: 14.2, from: 0, k: [[0, 1780], [14.2, 2000]] },
  { id: "198162", d: 18, from: 2, k: [[0, 0], [18, 260]] },
  { id: "112360", d: 10.6, from: 0, k: [[0, 800], [10.6, 1450]] },
  { id: "198163", d: 15.6, from: 3, k: [[0, 900], [3, 620], [6, 820], [9, 1100], [12, 1480], [15.6, 1900]] },
];
const starts = CLIPS.map((_, i) => CLIPS.slice(0, i).reduce((a, c) => a + c.d - XF, 0));

export const Naat1213: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.6], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1213_DUR - 0.6, NAAT1213_DUR], [0, 1], { extrapolateLeft: "clamp" }));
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
              <OffthreadVideo src={staticFile(`d1213/t${c.id}.mp4`)} muted startFrom={c.from * 30} style={{ position: "absolute", left: 0, top: 0, height: 1920, width: 3413, maxWidth: "none", transform: `translate3d(${-x}px, 0, 0) scale(${1.03 + 0.003 * lt})`, transformOrigin: "50% 50%" }} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.45) 0%, rgba(8,4,14,0) 20%, rgba(8,4,14,0) 34%, rgba(8,4,14,0.35) 50%, rgba(8,4,14,0.55) 72%, rgba(8,4,14,0.3) 90%, rgba(8,4,14,0.25) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-440px)" }}><EndCard t={t} start={71.2} credit={CREDIT} /></div>
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)", opacity: t > 71.2 ? 0 : 1 }}>JABEEN MERI HO · ZOHAIB ASHRAFI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
