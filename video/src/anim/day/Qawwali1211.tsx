import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/sabzgumbad-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { interp } from "../qawwali/anim/Seeker";
import { Stars, Glow, PETAL, burst, k, flick } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";
import { SEEK, POOR, Night, Calli, Man } from "./Qawwali1202";

/* Mehfil-e-Sama qawwali · 11 Dec 2026 (Friday, Jumu'ah; Rajab begins) · "Aye Sabz Gumbad Wale" (Amjad Sabri; -feBvX2m_0w,
   clip 4.4-78.5 s: "maa-e-qabr andheri mein ghabraoon ga jab tanha, imdad meri kar le aa ja Rasool Allah, roshan meri turbat ko
   lillah zara karna, jab waqt-e-nazaa aaye Aaqa deedar ata karna, aye Sabz Gumbad wale manzoor dua karna"). Modern kalam -> NO lyric
   lines on screen, only clearly heard words (p >= 0.5) + credits. The Prophet ﷺ is NEVER drawn or shown as a figure: only his blessed
   name in gold calligraphy high in the sky; the "noor" is only light falling into an ordinary room. No grave is drawn: a lone
   listener in a dark room. Ordinary people with faces, small and to the side, the centre column stays empty. No halo, no spinning
   text. Silent render; audio is added in naat.yml. */
export const SABZ_DUR = 74.1;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const GROUPS: G[] = [
  { a: 0.5, b: 4.8, words: [{ w: "QABR", t: 0.62 }, { w: "ANDHERI", t: 1.4, big: true, hold: 4.6 }] },
  { a: 7.8, b: 13.0, words: [{ w: "GHABRAOON", t: 7.9 }, { w: "JAB", t: 9.58 }, { w: "TANHA", t: 10.0, big: true, hold: 12.8 }] },
  { a: 13.9, b: 19.0, words: [{ w: "IMDAD", t: 13.96, big: true }, { w: "MERI", t: 15.2 }, { w: "KAR LE", t: 16.32, big: true, hold: 18.8 }] },
  { a: 20.0, b: 24.8, words: [{ w: "AA JA", t: 20.04 }, { w: "RASOOL", t: 21.06, big: true, gold: true }, { w: "ALLAH", t: 22.46, big: true, gold: true, hold: 24.6 }] },
  { a: 25.7, b: 30.2, words: [{ w: "IMDAD", t: 25.74, big: true }, { w: "MERI", t: 27.14 }, { w: "KARNE", t: 28.1, big: true }] },
  { a: 30.3, b: 37.0, words: [{ w: "AA JA", t: 30.38, big: true }, { w: "RASOOL", t: 33.48, big: true, gold: true }, { w: "ALLAH", t: 34.48, big: true, gold: true, hold: 36.8 }] },
  { a: 36.7, b: 47.8, words: [{ w: "ROSHAN", t: 36.72, big: true, gold: true }, { w: "MERI", t: 38.88 }, { w: "LILLAH", t: 41.38, big: true, hold: 44.1 }, { w: "KARNA", t: 46.4, big: true, hold: 47.6 }] },
  { a: 51.5, b: 53.9, words: [{ w: "AAYE", t: 51.66, big: true, hold: 53.7 }] },
  { a: 53.6, b: 61.0, words: [{ w: "AAQA", t: 53.68, big: true, gold: true }, { w: "DEEDAR", t: 55.44, big: true, gold: true }, { w: "ATA", t: 56.84 }, { w: "KARNA", t: 57.96, big: true, hold: 60.8 }] },
  { a: 60.9, b: 68.3, words: [{ w: "AYE", t: 60.96 }, { w: "SABZ", t: 62.82, big: true, gold: true }, { w: "GUMBAD", t: 63.74, big: true, gold: true }, { w: "WALE", t: 64.66, big: true, gold: true, hold: 68.2 }] },
];
const CREDIT: Credit = { title: ["Aye Sabz", "Gumbad Wale"], kalam: "NAAT · QAWWALI", artist: "AMJAD SABRI", rights: "AUDIO © MUZAFFAR MAHMOOD ASMAT · SHARED WITH CREDIT" };

const Lamp: React.FC<{ x: number; y: number; on: number; t: number }> = ({ x, y, on, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow id={`lm${Math.round(x)}`} cx={0} cy={-30} r={120 + 520 * on} c="#ffb547" o={0.12 + 0.5 * on} />
    <path d="M -26 0 L 26 0 L 18 -60 L -18 -60 Z" fill="#8a5a2a" />
    <path d="M -16 -8 L 16 -8 L 11 -52 L -11 -52 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on} />
    <path d="M 0 -60 Q -14 -90 0 -120 Q 14 -90 0 -60" fill="#ffcf6a" opacity={on * flick(t, 5)} />
  </g>
);
/* the room: dark wall, a window on the right, a mat on the floor */
const Room: React.FC<{ t: number; lit: number; dawn?: number }> = ({ t, lit, dawn = 0 }) => (
  <g>
    <Night t={t} id="sg" dawn={dawn > 0.5 ? 1 : 0} />
    <rect y={1480} width={W} height={440} fill={dawn > 0.5 ? "#5a3f28" : "#14101a"} />
    <rect x={640} y={500} width={300} height={400} rx={150} fill={dawn > 0.5 ? "#ffe0b0" : "#0c1230"} stroke="#2c2436" strokeWidth={14} />
    <line x1={790} y1={500} x2={790} y2={900} stroke="#2c2436" strokeWidth={8} />
    <rect x={60} y={1700} width={460} height={120} rx={20} fill="#3a2a22" opacity={0.7 + 0.3 * lit} />
    <rect width={W} height={H} fill="#ffb547" opacity={0.1 * lit} />
  </g>
);
const S_Dark: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Room t={t} lit={0} />
    <Lamp x={800} y={1620} on={0.05} t={t} />
    <Man t={t} pulse={pulse} uid="sg1" x={290} y={1880} s={0.56} gazeX={0.5} gazeY={0.3} brow={0.8} wide={0.4} smile={0} rArm={t > 8 ? [30, 120] : [-10, 60]} lArm={[-6, 8]} />
    {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 900), dd = ((t * 0.08) + r()) % 1; return <circle key={i} cx={r() * W} cy={600 + dd * 900} r={2 + r() * 3} fill="#9fb7ff" opacity={0.18} />; })}
    <Stars t={t} o={0.5} />
  </g>
);
/* B 19.5-36.7: the blessed name in gold, high in the sky above the window; a ray comes through the window and a hand-raised listener is touched by it */
const S_Name: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const nm = k(t, 21.0, 22.6), ray = k(t, 22.2, 26.0);
  return (
    <g>
      <Room t={t} lit={0.25 * ray} />
      <Glow id="sgnm" cx={790} cy={300} r={360} c="#ffcf6a" o={0.3 * nm} />
      <Calli x={790} y={330} o={nm} pulse={pulse} size={150} />
      <path d={`M 790 420 L 700 1500 L 940 1500 Z`} fill="#ffe8b0" opacity={0.12 * ray * (0.8 + 0.2 * Math.sin(t * 2))} />
      <Lamp x={800} y={1620} on={0.1 + 0.3 * ray} t={t} />
      <Man t={t} pulse={pulse} uid="sg2" x={290} y={1880} s={0.56} gazeX={0.6} gazeY={-0.6} brow={0.6} smile={0.2 + 0.5 * ray} rArm={[-150, -20]} lArm={[-150, -20]} />
      {burst(t, 22.4, 790, 420, 14, 3801)}
    </g>
  );
};
/* C 36.7-47.7: "roshan ... karna": the lamp lights and the room warms */
const S_Lamp: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const on = k(t, 37.2, 40.5);
  return (
    <g>
      <Room t={t} lit={on} />
      <Calli x={790} y={330} o={0.9 * (1 - k(t, 44, 46))} pulse={pulse} size={130} />
      <Lamp x={800} y={1620} on={0.1 + 0.9 * on} t={t} />
      <Man t={t} pulse={pulse} uid="sg3" x={290} y={1880} s={0.56} gazeX={0.7} gazeY={0.1} smile={0.3 + 0.6 * on} wide={0.3 * on} rArm={t > 41 ? [40, 115] : [-20, 100]} lArm={[-6, 8]} />
      {burst(t, 40.4, 800, 1520, 16, 3802)}
    </g>
  );
};
/* D 47.7-60.9: dawn begins, the listener kneels with eyes closed, hand on heart, a tear */
const S_Dawn: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const d = k(t, 48.5, 56);
  return (
    <g>
      <Room t={t} lit={1} dawn={d > 0.5 ? 1 : 0} />
      <rect width={W} height={H} fill="#ffd9a0" opacity={0.3 * d} />
      <Lamp x={800} y={1620} on={1 - 0.6 * d} t={t} />
      <Man t={t} pulse={pulse} uid="sg4" x={300} y={1880} s={0.58} gazeX={0.4} gazeY={-0.2} closed={t > 52 ? 0.7 : 0} tear={k(t, 54, 56)} smile={0.6} rArm={[40, 115]} lArm={[-6, 8]} />
      {Array.from({ length: 10 }, (_, i) => { const r = rn(i + 950), dd = ((t - 48) * 0.25 + r()) % 1; return <circle key={i} cx={200 + r() * 700} cy={1500 - dd * 700} r={3 + r() * 4} fill="#ffe2a0" opacity={0.55 * (1 - dd)} />; })}
    </g>
  );
};
/* E 60.9-end: dua: palms up, the name in gold above, family comes to the edges, petals on the beat */
const S_Dua: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const dawn = k(t, 60.9, 63);
  return (
    <g>
      <Room t={t} lit={1} dawn={1} />
      <rect width={W} height={H} fill="#ffd9a0" opacity={0.3} />
      <Calli x={540} y={470} o={k(t, 62.4, 64) * (1 - k(t, 70.2, 71.2))} pulse={pulse} size={150} />
      {[{ l: SEEK, x: 150, s: 0.54 }, { l: POOR[3], x: 340, s: 0.5 }, { l: POOR[4], x: 760, s: 0.5 }, { l: POOR[2], x: 950, s: 0.44 }].map((p, i) => (
        <Man key={i} t={t} pulse={pulse} uid={`sg5${i}`} look={p.l} x={p.x} y={1890} s={p.s} gazeX={(1.5 - i) * 0.2} gazeY={-0.5} smile={0.7 * dawn} closed={t > 66 && i % 2 === 0 ? 0.6 : 0} rArm={t > 61.4 + i * 0.3 ? [-150, -20] : [-6, 8]} lArm={t > 61.4 + i * 0.3 ? [-150, -20] : [-6, 8]} />
      ))}
      {[62.8, 64.7, 66.5, 68.4].map((a, i) => burst(t, a, [200, 880, 340, 780][i], 1100, 12, 3900 + i))}
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 3600), dd = ((t - 61) * 0.22 + r()) % 1; return t > 61 && <path key={i} d={PETAL} transform={`translate(${r() * W + Math.sin(t + i) * 40} ${dd * 1600}) rotate(${t * 50 + i * 30})`} fill={["#c9184a", "#ff4d6d", "#ffb3c1"][i % 3]} opacity={0.7} />; })}
    </g>
  );
};
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 19.5, r: (t, p) => <S_Dark t={t} pulse={p} /> },
  { a: 19.5, b: 36.7, r: (t, p) => <S_Name t={t} pulse={p} /> },
  { a: 36.7, b: 47.7, r: (t, p) => <S_Lamp t={t} pulse={p} /> },
  { a: 47.7, b: 60.9, r: (t, p) => <S_Dawn t={t} pulse={p} /> },
  { a: 60.9, b: SABZ_DUR + 1, r: (t, p) => <S_Dua t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1211: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.6], [1, 0]), interp(t, [SABZ_DUR - 1.0, SABZ_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.02 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,6,16,0.2) 0%, rgba(10,6,16,0.82) 32%, rgba(10,6,16,0.82) 58%, rgba(10,6,16,0.2) 80%)", opacity: interp(t, [70.6, 71.4], [0, 1]) }} />
      <EndCard t={t} start={71.0} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>AYE SABZ GUMBAD WALE · AMJAD SABRI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
