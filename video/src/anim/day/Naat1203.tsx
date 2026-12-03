import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/mustafa-beats.json";
import { Words, LineCaption, EndCard, pulseAt, G, QL, Credit } from "../qawwali/QawwaliStory";

/* Mehfil-e-Sama naat · 3 Dec 2026 (Thursday, Shab-e-Jumu'ah: durood o salaam) · "Mustafa Jaan-e-Rehmat Pe Lakhon Salaam"
   (kalam of Ala Hazrat Imam Ahmed Raza Khan Rahmatullahi Alaih, pre-1929) recited by Syed Fasihuddin Soharwardi
   (O8peD6_7cRY, clip 0.0-67.0 s: intro, the matla, one verse "jis ki soorat mein..." twice + "un ki noorani soorat pe
   lakhon salaam", the matla again; ends before the next verse at 67 s). The matla's two lines are certain Ala Hazrat
   kalam, so only they get the Nastaliq/English line; the middle verse (unverified wording) shows only LAAKHON SALAAM.
   REAL Masjid-e-Nabawi footage under every matla pass (never a lamp under the name words) + lantern footage in between (Pixabay, credited), no characters. Silent render; audio in naat.yml. */
export const NAAT1203_DUR = 67.0;
const BEATS = (beats as { beats: number[] }).beats;
const GROUPS: G[] = [
  { a: 6.0, b: 14.0, words: [{ w: "MUSTAFA", t: 6.1, big: true, gold: true }, { w: "JAAN-E", t: 7.5 }, { w: "REHMAT", t: 8.9, big: true }, { w: "pe", t: 10.8 }, { w: "LAAKHON", t: 11.2, big: true }, { w: "SALAAM", t: 12.8, big: true, gold: true, hold: 13.9 }] },
  { a: 14.1, b: 23.6, words: [{ w: "SHAM'-E", t: 14.1 }, { w: "BAZM-E", t: 15.5 }, { w: "HIDAYAT", t: 16.9, big: true, gold: true, hold: 19.5 }, { w: "pe", t: 19.7 }, { w: "LAAKHON", t: 20.3, big: true }, { w: "SALAAM", t: 22.3, big: true, gold: true, hold: 23.5 }] },
  { a: 46.1, b: 48.9, words: [{ w: "LAAKHON", t: 46.2, big: true }, { w: "SALAAM", t: 47.6, big: true, gold: true, hold: 48.8 }] },
  { a: 49.1, b: 56.9, words: [{ w: "MUSTAFA", t: 49.1, big: true, gold: true }, { w: "JAAN-E", t: 50.8 }, { w: "REHMAT", t: 52.3, big: true }, { w: "LAAKHON", t: 53.9, big: true }, { w: "SALAAM", t: 55.9, big: true, gold: true, hold: 56.9 }] },
  { a: 57.1, b: 63.6, words: [{ w: "SHAM'-E", t: 57.1 }, { w: "BAZM-E", t: 58.4 }, { w: "HIDAYAT", t: 59.7, big: true, gold: true }, { w: "LAAKHON", t: 62.2, big: true, hold: 63.5 }] },
];
const A = { ur: "مصطفیٰ جانِ رحمت پہ لاکھوں سلام", roman: "", en: "Mustafa, the soul of mercy: salaam upon him by the hundred thousand" };
const B = { ur: "شمعِ بزمِ ہدایت پہ لاکھوں سلام", roman: "", en: "the lamp of the gathering of guidance: salaam upon him by the hundred thousand" };
const LINES: QL[] = [
  { id: "a", start: 6.1, end: 14.0, ...A }, { id: "b", start: 14.1, end: 23.6, ...B },
  { id: "c", start: 49.1, end: 57.0, ...A }, { id: "d", start: 57.1, end: 63.6, ...B },
];
const CREDIT: Credit = { title: ["Mustafa Jaan-e-Rehmat", "Pe Lakhon Salaam"], kalam: "KALAM-E-ALA HAZRAT", artist: "SYED FASIHUDDIN SOHARWARDI", rights: "AUDIO © ORIGINAL PUBLISHER · SHARED WITH CREDIT" };

export const Naat1203: React.FC<{ withAudio?: boolean; noBg?: boolean }> = ({ noBg = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interpolate(t, [0, 0.6], [1, 0], { extrapolateRight: "clamp" }), interpolate(t, [NAAT1203_DUR - 0.8, NAAT1203_DUR], [0, 1], { extrapolateLeft: "clamp" }));
  /* the gap between the two matla passes (23.6-49.1 s) shows the lines only as a gentle title, no lyric line */
  const LC: QL[] = LINES.filter((l) => !(t > 24 && t < 49));
  return (
    <AbsoluteFill style={{ background: noBg ? "transparent" : "#000" }}>
      {!noBg && <OffthreadVideo src={staticFile("d1203/naat_bg.mp4")} muted style={{ width: 1080, height: 1920 }} />}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(8,4,14,0.5) 0%, rgba(8,4,14,0) 20%, rgba(8,4,14,0) 34%, rgba(8,4,14,0.35) 50%, rgba(8,4,14,0.55) 72%, rgba(8,4,14,0.3) 90%, rgba(8,4,14,0.25) 100%)", opacity: 0.85 + 0.15 * pulse }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <LineCaption t={t} lines={LC} until={63.6} />
      <EndCard t={t} start={63.8} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>KALAM-E-ALA HAZRAT · SYED FASIHUDDIN SOHARWARDI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
