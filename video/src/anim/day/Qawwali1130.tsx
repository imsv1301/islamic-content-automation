import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/merakoi-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Stars, Glow, PETAL, burst, k } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";

/* Mehfil-e-Sama qawwali · 30 Nov 2026 · "Mera Koi Nahin Hai Tere Siwa" (Sabri Brothers Qawwal & Party; n3QtnHORm90,
   clip 105.8–154.0 s: "Mera koi nahin hai tere siwa / main ban ke sawali aaya hoon", the refrain again,
   "mujhe nazar-e-karam ki bheek mile ... mujhe bheek mile"; starts right after a pause, ends before the next verse).
   Modern kalam -> NO lyric lines on screen, only the clearly heard refrain words + credits; the animation acts out the meaning.
   The one addressed is NEVER drawn: only a far warm light and a doorway of light. Ordinary people with faces only.
   No halo behind any head; no spinning text. Silent render; audio is added in naat.yml. */
export const MERAKOI_DUR = 48.2;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const SEEK: Look = { beard: true, cap: "#f4efe6", top: "#d9cdb4", topD: "#b8a988", shawl: true, hair: "#1f1510", beardC: "#2a1d14" };
const PASSERS: Look[] = [
  { beard: true, cap: null, top: "#3d5a80", topD: "#2c4260", pants: "#1a1f36", shawl: false, hair: "#1a120c" },
  { beard: false, cap: null, hijab: "#6b3b5a", top: "#8a5a7a", topD: "#6b4560", shawl: false, long: true },
  { beard: false, cap: null, top: "#5a6b3d", topD: "#45522e", pants: "#22262e", shawl: false, hair: "#2a1d14" },
];
const GROUPS: G[] = [
  { a: 0.0, b: 9.0, words: [{ w: "MERA KOI", t: 0.05, big: true }, { w: "NAHIN HAI", t: 2.8, big: true }, { w: "TERE SIWA", t: 4.1, big: true, gold: true, hold: 8.6 }] },
  { a: 19.4, b: 27.8, words: [{ w: "MERA KOI", t: 19.5, big: true }, { w: "NAHIN HAI", t: 21.8 }, { w: "TERE SIWA", t: 23.1, big: true, gold: true, hold: 27.4 }] },
  { a: 28.8, b: 38.6, words: [{ w: "MUJHE NAZAR-E-", t: 28.9 }, { w: "KARAM", t: 30.9, big: true, gold: true }, { w: "KI BHEEK MILE", t: 32.1, hold: 37.5 }] },
  { a: 39.4, b: 43.6, words: [{ w: "MUJHE", t: 39.5 }, { w: "BHEEK MILE", t: 40.9, big: true, gold: true, hold: 43.4 }] },
];
const CREDIT: Credit = { title: ["Mera Koi Nahin Hai", "Tere Siwa"], kalam: "QAWWALI", artist: "SABRI BROTHERS QAWWAL & PARTY", rights: "AUDIO © ORIGINAL PUBLISHER · SHARED WITH CREDIT" };

const Night: React.FC<{ t: number; dawn?: number; id: string }> = ({ t, dawn = 0, id }) => (
  <g>
    <defs><linearGradient id={`mk${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dawn > 0.5 ? "#f0a46c" : "#080a1e"} /><stop offset="65%" stopColor={dawn > 0.5 ? "#ffe0b0" : "#1f2244"} /><stop offset="100%" stopColor="#16141c" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#mk${id})`} />
    <Stars t={t} o={1 - dawn} />
    <path d="M 0 1420 Q 280 1380 540 1400 T 1080 1390 L 1080 1920 L 0 1920 Z" fill={dawn > 0.5 ? "#7a5a3a" : "#19161f"} />
  </g>
);
/* the far warm light on the horizon (nothing drawn inside it) */
const FarLight: React.FC<{ x: number; y: number; s: number; pulse: number; id: string }> = ({ x, y, s, pulse, id }) => (
  <g>
    <Glow id={id} cx={x} cy={y} r={150 * s + 20 * pulse} c="#ffd27a" o={0.7} />
    <circle cx={x} cy={y} r={14 * s + 3 * pulse} fill="#fff6dc" />
  </g>
);
/* a begging bowl (kashkol) held in both hands; fill 0..1 with glowing petals */
const Bowl: React.FC<{ x: number; y: number; s?: number; fill?: number }> = ({ x, y, s = 1, fill = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {fill > 0 && <Glow id={`bw${Math.round(x)}`} cx={0} cy={-20} r={160} c="#ffd27a" o={0.6 * fill} />}
    {fill > 0 && Array.from({ length: Math.round(9 * fill) }, (_, i) => <path key={i} d={PETAL} transform={`translate(${-60 + (i % 5) * 30} ${-14 - Math.floor(i / 5) * 16}) rotate(${i * 47}) scale(0.7)`} fill={i % 2 ? "#e0546e" : "#ff8fa8"} />)}
    <path d="M -90 -10 Q -80 70 0 74 Q 80 70 90 -10 Z" fill="#6b4630" stroke="#3a2414" strokeWidth={6} />
    <ellipse cx={0} cy={-10} rx={90} ry={18} fill="#4a2f1c" stroke="#3a2414" strokeWidth={6} />
  </g>
);
const Man: React.FC<{ t: number; pulse: number; uid: string; x?: number; y?: number; s?: number; closed?: number; gazeY?: number; gazeX?: number; smile?: number; brow?: number; tear?: number; nod?: number; lArm?: [number, number]; rArm?: [number, number]; wide?: number; back?: boolean; walk?: number }> = ({ t, pulse, uid, x = 540, y = 1860, s = 0.62, closed = 0, gazeY = 0, gazeX = 0, smile = 0.3, brow = 0, tear = 0, nod = 0, lArm = [-6, 8], rArm = [-6, 8], wide = 0, back, walk }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Seeker uid={uid} t={t} look={SEEK} blink={blinkAt(t, 3)} closed={closed} wide={wide} gazeX={gazeX} gazeY={gazeY} smile={smile} brow={brow} tear={tear} nod={nod + 2 * pulse + 2 * Math.sin(t * 1.6)} lArm={lArm} rArm={rArm} back={back} walk={walk} /></g>
);
/* A 0–9.5 "mera koi nahin hai tere siwa": three people walk away down the road, leaving the seeker alone; a far light glows on the horizon */
const S_Alone: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const go = k(t, 0.5, 8.5);
  return (
    <g>
      <Night t={t} id="a" />
      <path d="M 380 1920 L 770 1400 L 800 1400 L 700 1920 Z" fill="#2a2632" />
      <FarLight x={790} y={1380} s={0.6 + 0.4 * k(t, 4, 7)} pulse={pulse} id="fla" />
      {PASSERS.map((lk, i) => { const d = Math.min(1, go * (1 + i * 0.25)); const x = interp(d, [0, 1], [[260, 820, 700][i], [120, 980, 1100][i]]); const y = 1880 - 220 * d * 0; return <g key={i} transform={`translate(${x} ${y}) scale(${0.5 * (1 - 0.5 * d)})`} opacity={1 - k(d, 0.7, 1)}><Seeker uid={`ps30${i}`} t={t} look={lk} back walk={t * 6 + i} lArm={[8 * Math.sin(t * 6 + i), 10]} rArm={[-8 * Math.sin(t * 6 + i), 10]} /></g>; })}
      <Man t={t} pulse={pulse} uid="mk30a" x={540} y={1900} s={0.6} gazeX={0.3 * Math.sin(t * 0.7)} brow={0.6} smile={0.0} closed={t > 5 ? 0.25 : 0} lArm={[-6, 8]} rArm={t > 4.2 ? [40, 115] : [-6, 8]} />
    </g>
  );
};
/* B 9.5–18.8 "main ban ke sawali aaya": seen from behind, he walks up the road toward the light, an empty bowl in his hands */
const S_Walk: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const w = k(t, 9.5, 18.8);
  return (
    <g>
      <Night t={t} id="b" />
      <path d="M 260 1920 L 770 1330 L 800 1330 L 760 1920 Z" fill="#2a2632" />
      {Array.from({ length: 10 }, (_, i) => { const d = ((i / 10 + w * 0.8) % 1); return <rect key={i} x={interp(d * d, [0, 1], [784, 520])} y={1340 + d * d * 580} width={8} height={10 + 40 * d} fill="#5a5466" opacity={0.6} />; })}
      <FarLight x={790} y={1310} s={1 + 0.6 * w} pulse={pulse} id="flb" />
      <g transform={`translate(${interp(w, [0, 1], [440, 560])} ${interp(w, [0, 1], [1900, 1700])}) scale(${interp(w, [0, 1], [0.62, 0.42])})`}><Seeker uid="mk30b" t={t} look={SEEK} back walk={t * 5} lArm={[-10, 60]} rArm={[-10, 60]} /></g>
      <Bowl x={interp(w, [0, 1], [440, 560])} y={interp(w, [0, 1], [1900, 1700]) - interp(w, [0, 1], [0.62, 0.42]) * 520} s={interp(w, [0, 1], [0.5, 0.34])} />
    </g>
  );
};
/* C 18.8–28.5 refrain: at a humble arched doorway of light he stops, bows his head, hand on heart (nobody is drawn in the doorway) */
const S_Door: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const op = k(t, 18.8, 21.5), bow = k(t, 22.5, 24.5);
  return (
    <g>
      <Night t={t} id="c" />
      <g transform="translate(760 1440)">
        <rect x={-200} y={-720} width={400} height={720} fill="#1f2a24" stroke="#7a6a3a" strokeWidth={14} />
        <path d="M -200 -720 Q 0 -900 200 -720" fill="#1f2a24" stroke="#7a6a3a" strokeWidth={14} />
        <rect x={-180} y={-700} width={360} height={700} fill="#fff1c8" opacity={0.9 * op} />
        <Glow id="drk30" cx={0} cy={-360} r={680} c="#ffd27a" o={0.5 * op} />
        <path d={`M -180 0 L ${-520 - 120 * op} 440 L ${300 + 60 * op} 440 L 180 0 Z`} fill="#ffe8b0" opacity={0.2 * op} />
        {[-260, 260].map((dx, i) => <g key={i} transform={`translate(${dx} -560)`}><line x1={0} y1={-120} x2={0} y2={-30} stroke="#5a3b22" strokeWidth={4} /><path d="M -24 -30 L 24 -30 L 18 30 L -18 30 Z" fill="#8a5a2a" /><path d="M -14 -22 L 14 -22 L 10 22 L -10 22 Z" fill="#ffe2a0" opacity={0.8 + 0.2 * pulse} /></g>)}
      </g>
      <Man t={t} pulse={pulse} uid="mk30c" x={300} y={1900} s={0.62} gazeX={0.7} gazeY={0.4 * bow - 0.2} closed={0.7 * bow} nod={12 * bow} smile={0.3} brow={0.5} rArm={bow > 0.3 ? [40, 115] : [-6, 8]} lArm={[-6, 8]} />
      <Bowl x={300 - 0.62 * 110} y={1900 - 0.62 * 320} s={0.32} />
    </g>
  );
};
/* D 28.5–38.8 "mujhe nazar-e-karam ki bheek mile": he holds the bowl up; light rains from above and the bowl fills with glowing petals */
const S_Bheek: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const fill = k(t, 30.3, 37.5);
  const hy = 1900 - 0.62 * 550;
  return (
    <g>
      <Night t={t} id="d" />
      <Glow id="rn30" cx={540} cy={300} r={700} c="#ffd27a" o={0.25 + 0.25 * fill} />
      {Array.from({ length: 18 }, (_, i) => { const r = rn(i + 600), d = ((t - 29) * 0.5 + r()) % 1; return t > 29.5 && <g key={i} transform={`translate(${380 + r() * 320 + Math.sin(t + i) * 20} ${200 + d * (hy - 220)})`} opacity={(1 - d * 0.6) * 0.9}>{i % 3 ? <circle r={6 + r() * 6} fill="#fff2b8" /> : <path d={PETAL} transform={`rotate(${t * 70 + i * 30}) scale(0.8)`} fill="#e0546e" />}</g>; })}
      <Man t={t} pulse={pulse} uid="mk30d" x={540} y={1900} s={0.62} gazeY={-0.7} closed={0.2} smile={0.2 + 0.6 * fill} wide={0.4 * fill} brow={0.6} lArm={[-20, 140]} rArm={[-20, 140]} tear={k(t, 34, 38)} />
      <Bowl x={540} y={hy} s={0.55} fill={fill} />
    </g>
  );
};
/* E 38.8–48.2 "mujhe bheek mile": dawn, the bowl overflows, petal bursts on the beat words, birds; end card */
const S_Dawn: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const d = k(t, 38.8, 43);
  return (
    <g>
      <Night t={t} dawn={d} id="e" />
      <circle cx={880} cy={1380} r={110 + 20 * d} fill="#ffd27a" opacity={0.85 * d} />
      <Glow id="dw30" cx={880} cy={1360} r={600} c="#ffcf7a" o={0.45 * d} />
      {Array.from({ length: 6 }, (_, i) => { const x = ((t - 38.8) * (70 + i * 10) + i * 220) % 1300 - 120, f = Math.sin(t * 8 + i) * 12; return <path key={i} transform={`translate(${x} ${520 + i * 60 + Math.sin(t + i) * 10})`} d={`M -22 ${f} Q -11 -6 0 0 Q 11 -6 22 ${f}`} stroke="#3a2a2a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      <Man t={t} pulse={pulse} uid="mk30e" x={380} y={1900} s={0.62} closed={0.6} gazeY={-0.5} smile={0.95} lArm={[-20, 140]} rArm={[-20, 140]} />
      <Bowl x={380} y={1900 - 0.62 * 550} s={0.55} fill={1} />
      {burst(t, 40.9, 380, 1500, 18, 3301)}
      {burst(t, 42.3, 380, 1500, 14, 7717)}
      {Array.from({ length: 12 }, (_, i) => { const r = rn(i + 980), dd = ((t - 40) * 0.25 + r()) % 1; return t > 40 && <path key={i} d={PETAL} transform={`translate(${r() * W + Math.sin(t + i) * 40} ${dd * 1600}) rotate(${t * 50 + i * 30})`} fill={i % 3 ? "#c8143c" : "#ff6f8e"} opacity={0.8} />; })}
    </g>
  );
};
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 9.5, r: (t, p) => <S_Alone t={t} pulse={p} /> },
  { a: 9.5, b: 18.8, r: (t, p) => <S_Walk t={t} pulse={p} /> },
  { a: 18.8, b: 28.5, r: (t, p) => <S_Door t={t} pulse={p} /> },
  { a: 28.5, b: 38.8, r: (t, p) => <S_Bheek t={t} pulse={p} /> },
  { a: 38.8, b: MERAKOI_DUR + 1, r: (t, p) => <S_Dawn t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1130: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.6], [1, 0]), interp(t, [MERAKOI_DUR - 1.0, MERAKOI_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.02 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
        <defs><radialGradient id="vig30" cx="50%" cy="46%" r="75%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.5} /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#vig30)" />
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <EndCard t={t} start={43.8} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>SABRI BROTHERS · MERA KOI NAHIN HAI TERE SIWA</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
