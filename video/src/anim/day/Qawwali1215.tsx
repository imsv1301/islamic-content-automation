import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/mankunto-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { interp } from "../qawwali/anim/Seeker";
import { PETAL, burst, k, ease, S_Mehfil } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";
import { POOR, Night, Man } from "./Qawwali1202";
import { Diya, Ground } from "./Qawwali1212";
import { Door, Lantern } from "./Qawwali1213";

/* Mehfil-e-Sama qawwali · 15 Dec 2026 (Rajab; Chishti mehfils open with it) · "Man Kunto Maula" (Ustad Nusrat Fateh Ali
   Khan, w_HmZF-tK3c, clip 127-190 s). Kalam of Hazrat Amir Khusrau Rahmatullahi Alaih (pre-1929) on the Prophetic saying
   "Man kuntu mawlahu fa 'Aliyyun mawlah" (Jami' at-Tirmidhi 3713). Story: ordinary listeners at a night mehfil. Neither the
   Prophet nor Hazrat Ali is ever drawn: only calligraphy high above, lamps and ordinary people, kept low and to the sides.
   No halo, no spinning text. Silent render. */
export const MANKUNTO_DUR = 63;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const w = (s: string, t: number, gold = false, hold?: number) => ({ w: s, t, big: true, gold, hold });
const GROUPS: G[] = [
  { a: 0.5, b: 17.8, words: [w("MAN", 0.7), w("KUNTO", 1.2, false, 11), w("MAULA", 12.1, true, 17.5)] },
  { a: 21.9, b: 27.6, words: [w("FA-HAZA", 22.1), w("ALI", 23.5, true, 27.2)] },
  { a: 28.8, b: 34.8, words: [w("FA-HAZA", 29.0), w("ALI", 30.4, true, 34.4)] },
  { a: 36.0, b: 42.3, words: [w("DARA", 36.2), w("DIL", 37.7), w("DARA", 38.2), w("DIL", 39.4), w("DARE", 39.9, true), w("DANI", 41.1, true)] },
  { a: 42.5, b: 48.8, words: [w("DARA", 42.5), w("DIL", 43.8), w("DARA", 44.4), w("DIL", 45.9), w("DARE", 46.4, true), w("DANI", 47.7, true)] },
  { a: 50.2, b: 58.0, words: [w("MAN KUNTO", 50.3), w("MAULA", 52.0, true, 57.5)] },
];
const CREDIT: Credit = { title: ["Man Kunto", "Maula"], kalam: "KALAM · HAZRAT AMIR KHUSRAU", artist: "USTAD NUSRAT FATEH ALI KHAN", rights: "AUDIO © ITS OWNERS · SHARED WITH CREDIT" };
const Q = [
  { start: 1.5, ur: "مَنْ کُنْتُ مَوْلَاہُ", en: "For whomever I am the Mawla...", by: true },
  { start: 22.2, ur: "فَعَلِیٌّ مَوْلَاہُ", en: "...Ali (Alaihis Salam) is also his Mawla (Jami' at-Tirmidhi 3713)" },
  { start: 36.0, ur: "", en: "" },
  { start: 50.4, ur: "مَنْ کُنْتُ مَوْلَاہُ فَعَلِیٌّ مَوْلَاہُ", en: "For whomever I am the Mawla, Ali (Alaihis Salam) is also his Mawla", by: true },
];
/* line caption on a dark card so it stays readable over the lit door */
const Cap: React.FC<{ t: number }> = ({ t }) => {
  const i = Q.findIndex((l, n) => t >= l.start - 0.3 && t < (Q[n + 1]?.start ?? 58.9) - 0.3);
  const L = Q[i];
  if (!L || !L.ur) return null;
  const end = Q[i + 1]?.start ?? 58.9;
  const o = Math.min(k(t, L.start - 0.3, L.start + 0.3), 1 - k(t, end - 0.7, end - 0.3));
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: 900, textAlign: "center", opacity: o, background: "rgba(10,8,26,0.84)", borderRadius: 34, padding: "14px 30px 22px" }}>
      <div dir="rtl" lang="ur" style={{ fontFamily: "Amiri, serif", fontSize: 50, lineHeight: 1.7, color: "#fff5e8" }}>{L.ur}</div>
      <div style={{ fontFamily: "EB Garamond, Cormorant Garamond, serif", fontStyle: "italic", fontSize: 38, lineHeight: 1.3, color: "#fff5e8" }}>“{L.en}”</div>
      {"by" in L && <div style={{ fontFamily: "EB Garamond, serif", fontSize: 28, marginTop: 6, color: "#f2c46b" }}>Our Prophet, Sallallahu Alaihi Wa Alihi Wasallam</div>}
    </div>
  );
};
const Sky: React.FC = () => (<><circle cx={950} cy={210} r={50} fill="#f4ecd8" /><circle cx={972} cy={198} r={47} fill="#0a0c20" /></>);
const Calli: React.FC<{ txt: string; o: number; pulse: number; y?: number; fs?: number }> = ({ txt, o, pulse, y = 360, fs = 118 }) => o <= 0 ? null : (
  <g opacity={o} style={{ filter: `drop-shadow(0 0 ${8 + 14 * pulse}px #ffcf6a)` }} fontFamily="Amiri" fill="#f2c46b" textAnchor="middle"><text x={540} y={y} fontSize={fs} direction="rtl">{txt}</text></g>
);
const Petals: React.FC<{ t: number; t0: number; seed: number; n?: number }> = ({ t, t0, seed, n = 30 }) => (
  <>{Array.from({ length: n }, (_, i) => { const r = rn(i + seed), d = ((t - t0) * (0.12 + r() * 0.12) + r()) % 1; return <path key={i} d={PETAL} transform={`translate(${r() * 1080 + Math.sin(t * 2 + i) * 24} ${200 + d * 1600}) rotate(${t * 40 + i * 40}) scale(1.2)`} fill={["#c9184a", "#ff4d6d", "#ffb3c1"][i % 3]} opacity={0.85} />; })}</>
);
/* 0-18: night courtyard; a young listener walks in from the side and looks up as the words shine in the sky */
const S_Open: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const x = interp(k(t, 0, 9), [0, 1], [-80, 250]);
  return (
    <g>
      <Night t={t} id="mk1" /><Sky />
      <Calli txt="مَنْ کُنْتُ مَوْلَاہُ" o={k(t, 1, 3)} pulse={pulse} />
      <Door x={830} y={1400} s={0.5} open={k(t, 11, 13)} t={t} id="mk1d" />
      <Ground y={1400} c="#241c2a" />
      {Array.from({ length: 7 }, (_, i) => <Diya key={i} x={90 + i * 150} y={1520 + (i % 2) * 50} s={0.9} on={k(t, 2 + i * 1.3, 2.6 + i * 1.3)} t={t} i={60 + i} />)}
      <Man t={t} pulse={pulse} uid="mk1" x={x} y={1910} s={0.62} gazeY={t > 8 ? -0.8 : 0} gazeX={0.4} smile={0.3 + 0.4 * k(t, 12, 13)} brow={0.6} walk={t < 9 ? t * 1.1 : undefined} rArm={t > 12 ? [35, 118] : [-6, 8]} />
      <Petals t={t} t0={11} seed={7100} n={t > 11.5 ? 24 : 0} />
    </g>
  );
};
/* 18-36: ordinary neighbours gather with lamps; "Ali" shines in gold above */
const S_Lamps: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="mk2" /><Sky />
    <Calli txt="فَعَلِیٌّ مَوْلَاہُ" o={k(t, 22, 23.5)} pulse={pulse} />
    <Door x={540} y={1360} s={0.6} open={1} t={t} id="mk2d" />
    <Ground y={1380} c="#2b2130" />
    {[{ l: POOR[0], x: 150, a: 18.6 }, { l: POOR[1], x: 360, a: 20 }, { l: POOR[3], x: 730, a: 21.4 }, { l: POOR[4], x: 930, a: 22.8 }].map((p, i) => {
      const go = ease((t - p.a) / 3);
      const x = interp(go, [0, 1], [i < 2 ? -200 : 1280, p.x]);
      return <g key={i}>
        <Man t={t} pulse={pulse} uid={`mk2${i}`} look={p.l} x={x} y={1900} s={0.52} walk={go < 1 ? t * 1.2 + i : undefined} gazeX={i < 2 ? 0.6 : -0.6} gazeY={-0.5} smile={0.7} rArm={i < 2 ? [20, 100] : [-6, 8]} lArm={i < 2 ? [-6, 8] : [20, 100]} />
        <Lantern x={x + (i < 2 ? 80 : -80)} y={1680 + 6 * Math.sin(t * 5 + i)} t={t} id={`mk2l${i}`} />
      </g>;
    })}
    {[23.5, 30.4].map((a, i) => burst(t, a, [240, 850][i], 1100, 16, 7200 + i))}
  </g>
);
/* 49-63: dawn; hand on heart, petals */
const S_Dawn: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="mk4" dawn={1} />
    <Door x={540} y={1400} s={0.66} open={1} t={t} id="mk4d" />
    <Ground y={1410} c="#8a6a4a" />
    {[{ l: POOR[0], x: 150 }, { l: POOR[1], x: 350 }, { l: POOR[3], x: 740 }, { l: POOR[4], x: 935 }].map((p, i) => <Man key={i} t={t + i * 0.3} pulse={pulse} uid={`mk4${i}`} look={p.l} x={p.x} y={1900} s={0.52} closed={t > 53 ? 0.85 : 0} smile={0.8} rArm={t > 50.5 + i * 0.5 ? [35, 118] : [-6, 8]} />)}
    <Petals t={t} t0={49} seed={7400} />
  </g>
);
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 18.6, r: (t, p) => <S_Open t={t} pulse={p} /> },
  { a: 18.6, b: 35.8, r: (t, p) => <S_Lamps t={t} pulse={p} /> },
  { a: 35.8, b: 49.4, r: (t, p) => <S_Mehfil t={t} pulse={p} a={35.8} b={49.4} beats={BEATS} dimAt={99} /> },
  { a: 49.4, b: MANKUNTO_DUR + 1, r: (t, p) => <S_Dawn t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1215: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.5], [1, 0]), interp(t, [MANKUNTO_DUR - 0.6, MANKUNTO_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.025 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      {t > 49.4 && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(30,12,30,0.82) 0%, rgba(30,12,30,0.74) 44%, rgba(30,12,30,0) 56%)", opacity: Math.min(1, t - 49.4) }} />}
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-430px)" }}><Words t={t} pulse={pulse} groups={GROUPS} /></div>
      {t < 58.6 && (t < 35.6 || t > 50.2) && <Cap t={t} />}
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-360px)" }}><EndCard t={t} start={59} credit={CREDIT} /></div>
      <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)", opacity: t > 59 ? 0 : 1 }}>MAN KUNTO MAULA · NUSRAT FATEH ALI KHAN</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
