import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/harudaasi-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 2 Dec 2026 · "Har Udaasi Ka Hal Madina Hai" recited by Zohaib Ashrafi (-djfJVCGZ5g, clip 47.0-115.0 s:
   the matla "Ne'mat-e-bebadal Madina hai" three times and "Har udaasi ka hal Madina hai" twice; starts after the opening
   she'r and ends before the next verse at 116 s). Modern kalam -> NO lyric lines on screen, only clearly heard words
   (whisper p >= 0.5 in the ur or hi transcript) + credits. REAL Madinah / lantern footage only (Pixabay, credited), no
   characters. Silent render; audio added in naat.yml. */
export const NAAT1202_DUR = 68.0;
const BEATS = (beats as { beats: number[] }).beats;
const GROUPS: G[] = [
  { a: 0.3, b: 9.4, words: [{ w: "NE'MAT-E", t: 0.3 }, { w: "BEBADAL", t: 2.9, big: true, gold: true }, { w: "MADINA HAI", t: 5.0, big: true, hold: 9.2 }] },
  { a: 15.9, b: 25.8, words: [{ w: "NE'MAT-E", t: 15.9 }, { w: "BEBADAL", t: 17.4, big: true }, { w: "MADINA HAI", t: 20.9, big: true, gold: true, hold: 25.6 }] },
  { a: 28.2, b: 37.6, words: [{ w: "NE'MAT-E", t: 28.2 }, { w: "BEBADAL", t: 30.5, big: true, gold: true }, { w: "MADINA HAI", t: 32.1, hold: 37.4 }] },
  { a: 43.5, b: 53.4, words: [{ w: "HAR UDAASI", t: 43.6, big: true }, { w: "KA HAL", t: 46.3, gold: true }, { w: "MADINA HAI", t: 48.2, big: true, gold: true, hold: 53.2 }] },
  { a: 56.6, b: 61.6, words: [{ w: "HAR UDAASI", t: 56.6, big: true }, { w: "KA HAL", t: 59.4, gold: true, hold: 61.4 }] },
];
const CREDIT: Credit = { title: ["Har Udaasi Ka Hal", "Madina Hai"], kalam: "NAAT SHARIF", artist: "ZOHAIB ASHRAFI", rights: "AUDIO © ORIGINAL PUBLISHER · SHARED WITH CREDIT" };

export const Naat1202: React.FC<{ withAudio?: boolean; noBg?: boolean }> = ({ noBg = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.6], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1202_DUR - 0.8, NAAT1202_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: noBg ? "transparent" : "#000" }}>
      {!noBg && <OffthreadVideo src={staticFile("d1202/naat_bg.mp4")} muted style={{ width: 1080, height: 1920 }} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.5) 0%, rgba(8,4,14,0) 20%, rgba(8,4,14,0) 34%, rgba(8,4,14,0.35) 50%, rgba(8,4,14,0.55) 72%, rgba(8,4,14,0.3) 90%, rgba(8,4,14,0.25) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <EndCard t={t} start={61.8} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>NAAT SHARIF · ZOHAIB ASHRAFI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
