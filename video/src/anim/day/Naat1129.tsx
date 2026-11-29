import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/jood-beats.json";
import { Words, LineCaption, EndCard, pulseAt, G, QL, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 29 Nov 2026 · "Wah Kya Jood o Karam Hai Shah-e-Batha Tera" (kalam of Ala Hazrat Imam Ahmad Raza Khan
   Rahmatullahi Alaih, Hadaiq-e-Bakhshish, pre-1929 -> lyrics allowed), recited by Owais Raza Qadri (Ifa8fnH2H-g, clip 19.7–99.5 s:
   opening verses, then the matla "Wah kya jood o karam hai Shah-e-Batha tera / Nahin sunta hi nahin maangne wala tera" with the
   second line twice, then one more verse; starts after a pause and ends at the pause before 100 s).
   Big words + the two-line lyric only on the matla (clearly heard); the opening and closing verses are unclear in whisper, so no words there.
   REAL Madinah / lantern footage only (Pixabay, credited), no characters. Silent render; audio is added in naat.yml. */
export const NAAT1129_DUR = 79.8;
const BEATS = (beats as { beats: number[] }).beats;
const GROUPS: G[] = [
  { a: 34.4, b: 39.6, words: [{ w: "WAH KYA", t: 34.5 }, { w: "JOOD O KARAM", t: 35.2, big: true, gold: true }, { w: "HAI", t: 39.0 }] },
  { a: 39.6, b: 46.6, words: [{ w: "SHAH-E-BATHA", t: 39.7, gold: true }, { w: "TERA", t: 43.4, big: true, hold: 46.4 }] },
  { a: 47.6, b: 57.5, words: [{ w: "NAHIN SUNTA", t: 47.8, big: true }, { w: "HI NAHIN", t: 50.2 }, { w: "MAANGNE WALA", t: 51.7, gold: true }, { w: "TERA", t: 55.3, big: true, hold: 57.3 }] },
  { a: 57.6, b: 67.8, words: [{ w: "NAHIN SUNTA", t: 58.0, big: true }, { w: "HI NAHIN", t: 60.8 }, { w: "MAANGNE WALA", t: 62.2, gold: true }, { w: "TERA", t: 66.6, big: true, hold: 67.6 }] },
];
const LINES: QL[] = [
  { id: "a", start: 34.4, end: 46.8, ur: "واہ کیا جود و کرم ہے شہِ بطحا تیرا", roman: "", en: "Wah kya jood o karam hai Shah-e-Batha tera · how generous, how kind you are, O King of Batha ﷺ" },
  { id: "b", start: 47.4, end: 67.8, ur: "نہیں سنتا ہی نہیں مانگنے والا تیرا", roman: "", en: "Nahin sunta hi nahin maangne wala tera · the one who asks of you never hears a no" },
];
const CREDIT: Credit = { title: ["Wah Kya Jood o Karam", "Hai Shah-e-Batha Tera ﷺ"], kalam: "KALAM-E-ALA HAZRAT", artist: "OWAIS RAZA QADRI", rights: "AUDIO © ORIGINAL PUBLISHER · SHARED WITH CREDIT" };

export const Naat1129: React.FC<{ withAudio?: boolean; noBg?: boolean }> = ({ noBg = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.6], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1129_DUR - 0.8, NAAT1129_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: noBg ? "transparent" : "#000" }}>
      {!noBg && <OffthreadVideo src={staticFile("d1129/naat_bg.mp4")} muted style={{ width: 1080, height: 1920 }} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.5) 0%, rgba(8,4,14,0) 20%, rgba(8,4,14,0) 34%, rgba(8,4,14,0.35) 50%, rgba(8,4,14,0.55) 72%, rgba(8,4,14,0.3) 90%, rgba(8,4,14,0.25) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <LineCaption t={t} lines={LINES} until={68.0} />
      <EndCard t={t} start={74.0} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>KALAM-E-ALA HAZRAT · OWAIS RAZA QADRI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
