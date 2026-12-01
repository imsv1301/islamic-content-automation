import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/shehr-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 1 Dec 2026 · "Woh Shehr-e-Mohabbat Jahan Mustafa Hain" recited by Zohaib Ashrafi (KliEFgPTqP0,
   clip 0.0–66.0 s: the matla "Woh shehr-e-mohabbat jahan Mustafa hain, wahin ghar banane ko ji chahta hai" twice, the verse
   "Woh sone se kankar, woh chandi si mitti, nazar mein basane ko ji chahta hai", the matla again; ends exactly where the next
   verse "Jo poocha Nabi ne..." starts). Modern kalam -> NO lyric lines on screen, only clearly heard words (whisper p >= 0.5)
   + credits. REAL Madinah / lantern footage only (Pixabay, credited), no characters. Silent render; audio added in naat.yml. */
export const NAAT1201_DUR = 66.0;
const BEATS = (beats as { beats: number[] }).beats;
const GROUPS: G[] = [
  { a: 0.3, b: 3.7, words: [{ w: "WOH SHEHR-E", t: 0.4 }, { w: "MOHABBAT", t: 1.4, big: true, gold: true, hold: 3.5 }] },
  { a: 3.75, b: 7.9, words: [{ w: "JAHAN", t: 3.8 }, { w: "MUSTAFA", t: 5.5, big: true, gold: true }, { w: "HAIN", t: 7.3 }] },
  { a: 7.95, b: 15.8, words: [{ w: "WAHIN GHAR", t: 8.0, big: true }, { w: "BANANE KO", t: 9.9 }, { w: "JI CHAHTA HAI", t: 13.1, gold: true, hold: 15.5 }] },
  { a: 15.85, b: 20.3, words: [{ w: "WOH SHEHR-E", t: 15.9 }, { w: "MOHABBAT", t: 17.9, big: true, gold: true, hold: 20.1 }] },
  { a: 21.5, b: 24.5, words: [{ w: "MUSTAFA", t: 21.85, big: true, gold: true, hold: 24.3 }] },
  { a: 24.55, b: 32.8, words: [{ w: "WAHIN GHAR", t: 24.6, big: true }, { w: "BANANE KO", t: 26.5 }, { w: "JI CHAHTA HAI", t: 29.6, gold: true, hold: 32.5 }] },
  { a: 40.9, b: 49.0, words: [{ w: "NAZAR MEIN", t: 41.0, big: true }, { w: "BASANE KO", t: 42.95, gold: true }, { w: "JI CHAHTA HAI", t: 46.2, hold: 48.8 }] },
  { a: 54.6, b: 60.2, words: [{ w: "MUSTAFA", t: 54.75, big: true, gold: true }, { w: "WAHIN GHAR", t: 57.5 }, { w: "BANANE KO", t: 59.7, hold: 60.1 }] },
];
const CREDIT: Credit = { title: ["Woh Shehr-e-Mohabbat", "Jahan Mustafa Hain"], kalam: "NAAT SHARIF", artist: "ZOHAIB ASHRAFI", rights: "AUDIO © ORIGINAL PUBLISHER · SHARED WITH CREDIT" };

export const Naat1201: React.FC<{ withAudio?: boolean; noBg?: boolean }> = ({ noBg = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.6], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1201_DUR - 0.8, NAAT1201_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: noBg ? "transparent" : "#000" }}>
      {!noBg && <OffthreadVideo src={staticFile("d1201/naat_bg.mp4")} muted style={{ width: 1080, height: 1920 }} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.5) 0%, rgba(8,4,14,0) 20%, rgba(8,4,14,0) 34%, rgba(8,4,14,0.35) 50%, rgba(8,4,14,0.55) 72%, rgba(8,4,14,0.3) 90%, rgba(8,4,14,0.25) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <EndCard t={t} start={60.4} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>NAAT SHARIF · ZOHAIB ASHRAFI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
