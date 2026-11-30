import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/chorfikr-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 30 Nov 2026 · "Chhor Fikr Duniya Ki, Chal Madine Chalte Hain" recited by Owais Raza Qadri
   (lPQOJNimWcM, clip 95.0–155.0 s: the refrain, then "Rehmaton ke baadal ke saaye saath chalte hain" twice and the following
   verse; starts on a line start after the previous verse and ends just before the next verse "Hum ko roz..." at 155 s).
   Modern kalam -> NO lyric lines on screen, only clearly heard words (whisper p >= 0.5) + credits.
   REAL Madinah / lantern footage only (Pixabay, credited), no characters. Silent render; audio is added in naat.yml. */
export const NAAT1130_DUR = 60.0;
const BEATS = (beats as { beats: number[] }).beats;
const GROUPS: G[] = [
  { a: 0.7, b: 4.7, words: [{ w: "CHHOR FIKR", t: 0.8, big: true }, { w: "DUNIYA KI", t: 2.5, hold: 4.5 }] },
  { a: 4.8, b: 14.3, words: [{ w: "REHMATON KE", t: 4.9, big: true }, { w: "BAADAL", t: 6.6, big: true, gold: true }, { w: "KE SAAYE", t: 9.3 }, { w: "SAATH", t: 11.4, big: true, gold: true, hold: 14.0 }] },
  { a: 17.4, b: 26.6, words: [{ w: "REHMATON KE", t: 17.5, big: true }, { w: "BAADAL", t: 19.0, big: true, gold: true }, { w: "KE SAAYE", t: 21.3 }, { w: "SAATH", t: 24.1, big: true, gold: true, hold: 26.3 }] },
];
const CREDIT: Credit = { title: ["Chhor Fikr Duniya Ki", "Chal Madine Chalte Hain"], kalam: "NAAT SHARIF", artist: "OWAIS RAZA QADRI", rights: "AUDIO © ORIGINAL PUBLISHER · SHARED WITH CREDIT" };

export const Naat1130: React.FC<{ withAudio?: boolean; noBg?: boolean }> = ({ noBg = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.6], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1130_DUR - 0.8, NAAT1130_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: noBg ? "transparent" : "#000" }}>
      {!noBg && <OffthreadVideo src={staticFile("d1130/naat_bg.mp4")} muted style={{ width: 1080, height: 1920 }} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.5) 0%, rgba(8,4,14,0) 20%, rgba(8,4,14,0) 34%, rgba(8,4,14,0.35) 50%, rgba(8,4,14,0.55) 72%, rgba(8,4,14,0.3) 90%, rgba(8,4,14,0.25) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <EndCard t={t} start={54.0} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>NAAT SHARIF · OWAIS RAZA QADRI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
