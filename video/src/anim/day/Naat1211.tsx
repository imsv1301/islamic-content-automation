import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/dilbadal-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 11 Dec 2026 (Friday, Jumu'ah; Rajab begins) · "Mera Dil Badal De" (Junaid Jamshed; l3hHUwc1cAk,
   clip 5.2-81.0 s, ends on the completed line "mera ghaflat mein dooba dil badal de"). A modern dua-kalam -> NO lyric lines on
   screen: only the clearly heard refrain words (p >= 0.5) as big beat-synced words + credits. REAL Madinah footage only
   (Pixabay 198162, 198164, 198163, 112360, 112361, credited), no characters, no clip repeated, slow subpixel pans. Silent render; audio in naat.yml. */
export const NAAT1211_DUR = 75.8;
const BEATS = (beats as { beats: number[] }).beats;
const GROUPS: G[] = [
  { a: 0.2, b: 5.0, words: [{ w: "DIL", t: 0.32, big: true }, { w: "BADAL", t: 0.72, big: true, gold: true, hold: 2.6 }, { w: "DIL", t: 3.5 }, { w: "BADAL", t: 3.84, big: true, gold: true, hold: 5.0 }] },
  { a: 26.8, b: 31.6, words: [{ w: "GHAFLAT", t: 26.9, big: true }, { w: "MEIN", t: 27.52 }, { w: "DOOBA", t: 27.86, big: true }, { w: "DIL", t: 28.82 }, { w: "BADAL", t: 29.16, big: true, gold: true, hold: 31.4 }] },
  { a: 50.7, b: 58.0, words: [{ w: "KHUDAYA", t: 50.8, big: true, gold: true }, { w: "FAZL", t: 52.24 }, { w: "FARMA", t: 53.14, big: true }, { w: "DIL", t: 53.98 }, { w: "BADAL", t: 54.56, big: true, gold: true, hold: 57.6 }] },
  { a: 65.0, b: 69.8, words: [{ w: "DIL", t: 65.12 }, { w: "KI DUNIYA", t: 65.86, big: true }, { w: "DIL", t: 66.56 }, { w: "BADAL", t: 67.12, big: true, gold: true, hold: 69.6 }] },
];
const CREDIT: Credit = { title: ["Mera Dil", "Badal De"], kalam: "NAAT · DUA", artist: "JUNAID JAMSHED", rights: "AUDIO © HI-TECH ISLAMIC NAAT · SHARED WITH CREDIT" };
const XF = 0.8;
/* [id, seconds on screen, in-point in the source, pan start px, pan px per second] (16:9 source scaled to 1920 high = 3413 px wide) */
const CLIPS: { id: string; d: number; from: number; x0: number; v: number }[] = [
  { id: "198162", d: 20, from: 2, x0: 1500, v: -45 },
  { id: "198164", d: 18, from: 6, x0: 700, v: 50 },
  { id: "198163", d: 17, from: 3, x0: 1700, v: -40 },
  { id: "112360", d: 10.4, from: 0, x0: 900, v: 55 },
  { id: "112361", d: 14.3, from: 0, x0: 1500, v: -35 },
];
const starts = CLIPS.map((_, i) => CLIPS.slice(0, i).reduce((a, c) => a + c.d - XF, 0));

export const Naat1211: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.6], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1211_DUR - 0.8, NAAT1211_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {CLIPS.map((c, i) => {
        const a = starts[i], lt = t - a;
        if (lt < -0.05 || lt > c.d + 0.05) return null;
        const o = Math.min(i === 0 ? 1 : interpolate(lt, [0, XF], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }), i === CLIPS.length - 1 ? 1 : interpolate(lt, [c.d - XF, c.d], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
        return (
          <Sequence key={c.id} from={Math.round(a * fps)} durationInFrames={Math.round((c.d + 0.1) * fps)} layout="none">
            <AbsoluteFill style={{ opacity: o, overflow: "hidden" }}>
              <OffthreadVideo src={staticFile(`d1211/t${c.id}.mp4`)} muted startFrom={0} style={{ position: "absolute", left: 0, top: 0, height: 1920, width: 3413, maxWidth: "none", transform: `translate3d(${-(c.x0 + c.v * lt)}px, 0, 0) scale(${1.03 + 0.004 * lt})`, transformOrigin: "50% 50%" }} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.5) 0%, rgba(8,4,14,0) 20%, rgba(8,4,14,0) 34%, rgba(8,4,14,0.35) 50%, rgba(8,4,14,0.55) 72%, rgba(8,4,14,0.3) 90%, rgba(8,4,14,0.25) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <EndCard t={t} start={70.6} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>MERA DIL BADAL DE · JUNAID JAMSHED</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
