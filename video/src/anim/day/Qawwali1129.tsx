import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/karam-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Stars, Glow, PETAL, burst, k } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";

/* Mehfil-e-Sama qawwali · 29 Nov 2026 · "Is Karam Ka Karoon Shukr Kaise Ada" (Ustad Nusrat Fateh Ali Khan; jpPvH0408zs,
   clip 89.5–161.0 s: the verse "Tara mere naseeb ka tabinda kar diya / Itni badi Huzoor ki banda nawaziyan /
   Mujh ko mere sawal pe sharminda kar diya", then the refrain "Is karam ka karoon shukr kaise ada, jo karam mujh pe
   mere Nabi kar diya" repeated; ends before the instrumental at 160 s).
   Modern kalam -> NO lyric lines on screen, only the clearly heard title words + credits; the animation acts out the meaning.
   The Prophet ﷺ is NEVER drawn: his kindness is shown only as light from an open doorway and as gifts of light.
   No halo behind any head; no spinning text. Silent render. */
export const KARAM_DUR = 71.5;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const SEEK: Look = { beard: true, cap: "#f4efe6", top: "#e9dcc3", topD: "#c8b89a", shawl: true, hair: "#1f1510", beardC: "#2a1d14" };
const GROUPS: G[] = [
  { a: 27.0, b: 33.6, words: [{ w: "IS KARAM KA", t: 27.0, big: true }, { w: "SHUKR", t: 29.2, big: true, gold: true }, { w: "KAISE ADA", t: 30.8, big: true, hold: 33.4 }] },
  { a: 43.2, b: 47.9, words: [{ w: "IS KARAM KA", t: 43.3, big: true }, { w: "SHUKR", t: 45.4, big: true, gold: true }, { w: "KAISE ADA", t: 46.8, hold: 47.8 }] },
  { a: 48.0, b: 54.2, words: [{ w: "JO KARAM", t: 48.1, big: true, gold: true }, { w: "MUJH PE", t: 49.5 }, { w: "MERE NABI ﷺ", t: 50.4, big: true, gold: true, hold: 54.0 }] },
];
const CREDIT: Credit = { title: ["Is Karam Ka Karoon", "Shukr Kaise Ada"], kalam: "QAWWALI", artist: "USTAD NUSRAT FATEH ALI KHAN", rights: "AUDIO © ORIGINAL PUBLISHER · SHARED WITH CREDIT" };

const Night: React.FC<{ t: number; dawn?: number }> = ({ t, dawn = 0 }) => (
  <g>
    <defs><linearGradient id="kq29" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dawn > 0.5 ? "#f2a66a" : "#0a0820"} /><stop offset="65%" stopColor={dawn > 0.5 ? "#ffe2b4" : "#262049"} /><stop offset="100%" stopColor="#1a1a22" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#kq29)" />
    <Stars t={t} o={1 - dawn} />
    <path d="M 0 1440 Q 300 1360 560 1410 T 1080 1380 L 1080 1920 L 0 1920 Z" fill={dawn > 0.5 ? "#7a5a3a" : "#1b1622"} />
  </g>
);
const Man: React.FC<{ t: number; pulse: number; uid: string; x?: number; y?: number; s?: number; closed?: number; gazeY?: number; gazeX?: number; smile?: number; brow?: number; tear?: number; nod?: number; lArm?: [number, number]; rArm?: [number, number]; wide?: number }> = ({ t, pulse, uid, x = 540, y = 1860, s = 0.66, closed = 0, gazeY = 0, gazeX = 0, smile = 0.4, brow = 0, tear = 0, nod = 0, lArm = [-6, 8], rArm = [-6, 8], wide = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Seeker uid={uid} t={t} look={SEEK} blink={blinkAt(t, 3)} closed={closed} wide={wide} gazeX={gazeX} gazeY={gazeY} smile={smile} brow={brow} tear={tear} nod={nod + 2 * pulse + 2 * Math.sin(t * 1.6)} lArm={lArm} rArm={rArm} /></g>
);
const Star5: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${r / 20})`} d="M 0 -20 L 5 -6 L 20 -6 L 8 3 L 12 18 L 0 9 L -12 18 L -8 3 L -20 -6 L -5 -6 Z" fill={c} opacity={o} />
);
/* A 0–9.8 "tara mere naseeb ka tabinda kar diya": the seeker looks up at one small dim star that swells and shines */
const S_Star: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const sh = k(t, 5.6, 8.0);
  return (
    <g>
      <Night t={t} />
      <Glow id="st29" cx={720} cy={480} r={120 + 380 * sh} c="#ffe08a" o={0.15 + 0.6 * sh} />
      <Star5 x={720} y={480} r={14 + 50 * sh + 4 * pulse} c="#fff2b8" o={0.4 + 0.6 * sh} />
      {sh > 0.4 && Array.from({ length: 8 }, (_, i) => <line key={i} x1={720} y1={480} x2={720 + Math.cos(i * 0.785) * (90 + 120 * sh)} y2={480 + Math.sin(i * 0.785) * (90 + 120 * sh)} stroke="#fff2b8" strokeWidth={4} opacity={0.5 * sh} />)}
      <Man t={t} pulse={pulse} uid="k29a" x={420} gazeY={-0.9} gazeX={0.5} wide={0.5 * sh} smile={0.3 + 0.6 * sh} brow={0.4} lArm={t > 6 ? [-120, 10] : [-6, 8]} />
      {/* the star's light falls on the path in front of him */}
      <path d={`M 700 520 L ${520 - 80 * sh} 1500 L ${640 + 80 * sh} 1500 Z`} fill="#ffe08a" opacity={0.12 * sh} />
    </g>
  );
};
/* B 9.8–18.4 "itni badi Huzoor ki banda nawaziyan": a humble doorway pours warm light; petals and light-gifts drift into his open hands (no one drawn) */
const S_Door: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const op = k(t, 9.8, 12.5);
  return (
    <g>
      <Night t={t} />
      <g transform="translate(680 1440)">
        <rect x={-210} y={-760} width={420} height={760} fill="#2a1f2e" stroke="#8a6a3a" strokeWidth={14} />
        <path d="M -210 -760 Q 0 -930 210 -760" fill="#2a1f2e" stroke="#8a6a3a" strokeWidth={14} />
        <rect x={-190} y={-740} width={380 * op} height={740} fill="#fff1c8" opacity={0.95} />
        <Glow id="dr29" cx={0} cy={-380} r={700} c="#ffd27a" o={0.55 * op} />
        <path d={`M -190 0 L ${-560 - 120 * op} 420 L ${260 + 60 * op} 420 L 190 0 Z`} fill="#ffe8b0" opacity={0.22 * op} />
      </g>
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 900), d = ((t - 11) * 0.35 + r()) % 1; return t > 11 && <g key={i} transform={`translate(${560 + (r() - 0.5) * 420 + Math.sin(t + i) * 30} ${900 + d * 700})`} opacity={1 - d}>{i % 2 ? <path d={PETAL} transform={`rotate(${t * 60 + i * 40}) scale(0.9)`} fill="#e0546e" /> : <circle r={10} fill="#fff2b8" />}</g>; })}
      <Man t={t} pulse={pulse} uid="k29b" x={300} y={1900} s={0.62} gazeX={0.6} gazeY={-0.5} smile={0.5 + 0.4 * op} wide={0.3 * op} closed={t > 15 ? 0.5 : 0} lArm={[-20, 140]} rArm={[-20, 140]} />
    </g>
  );
};
/* C 18.4–26.6 "mujh ko mere sawal pe sharminda kar diya": in the same light he lowers his head, a hand over his eyes, a tear; the gifts keep coming */
const S_Shy: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const bow = k(t, 18.6, 20.5);
  return (
    <g>
      <Night t={t} />
      <Glow id="sy29" cx={250} cy={350} r={700} c="#ffd27a" o={0.3} />
      <Man t={t} pulse={pulse} uid="k29c" x={540} y={1900} s={0.66} closed={0.3 + 0.6 * bow} gazeY={0.8 * bow} smile={0.2} brow={0.6 * bow} tear={k(t, 21.5, 25.5)} nod={14 * bow} rArm={bow > 0.5 ? [-25, 150] : [-6, 8]} lArm={[-6, 8]} />
      {Array.from({ length: 10 }, (_, i) => { const r = rn(i + 950), d = ((t - 18) * 0.3 + r()) % 1; return <circle key={i} cx={200 + r() * 680} cy={300 + d * 900} r={6 + r() * 6} fill="#fff2b8" opacity={(1 - d) * 0.8} />; })}
    </g>
  );
};
/* D 26.6–48 refrain "is karam ka karoon shukr kaise ada": hand on heart, he counts the gifts on his fingers; lamps light one by one on the beat; petal bursts on SHUKR */
const S_Shukr: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const lit = Math.max(0, Math.min(9, Math.floor((t - 27) / 2.2) + 1));
  return (
    <g>
      <Night t={t} />
      {Array.from({ length: 9 }, (_, i) => { const x = 110 + i * 107, y = 980 + 40 * Math.sin(i * 0.9), on = i < lit; return <g key={i} transform={`translate(${x} ${y})`}><line x1={0} y1={-400} x2={0} y2={-50} stroke="#5a3b22" strokeWidth={3} /><path d="M -26 -50 L 26 -50 L 20 10 L -20 10 Z" fill="#8a5a2a" /><path d="M -16 -42 L 16 -42 L 12 2 L -12 2 Z" fill="#ffe2a0" opacity={on ? 0.8 + 0.2 * pulse : 0.1} />{on && <Glow id={`lp29${i}`} cx={0} cy={-20} r={130} c="#ffb547" o={0.45} />}</g>; })}
      <Man t={t} pulse={pulse} uid="k29d" x={540} y={1900} s={0.62} closed={0.6} gazeY={-0.3} smile={0.7} rArm={[40, 115]} lArm={[-6, 8]} />
      {burst(t, 29.2, 540, 820, 18, 4711)}
      {burst(t, 45.4, 540, 820, 18, 9133)}
    </g>
  );
};
/* E 48–71.5 "jo karam mujh pe mere Nabi ﷺ kar diya": dawn breaks; he raises his hands in gratitude; birds, petals; the doorway of light far away on the horizon */
const S_Dawn: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const d = k(t, 48, 53);
  return (
    <g>
      <Night t={t} dawn={d} />
      <circle cx={900} cy={1400} r={110 + 20 * d} fill="#ffd27a" opacity={0.85 * d} />
      <Glow id="dw29" cx={900} cy={1380} r={600} c="#ffcf7a" o={0.45 * d} />
      {Array.from({ length: 6 }, (_, i) => { const x = ((t - 48) * (70 + i * 10) + i * 220) % 1300 - 120, f = Math.sin(t * 8 + i) * 12; return <path key={i} transform={`translate(${x} ${520 + i * 60 + Math.sin(t + i) * 10})`} d={`M -22 ${f} Q -11 -6 0 0 Q 11 -6 22 ${f}`} stroke="#3a2a2a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      <Man t={t} pulse={pulse} uid="k29e" x={420} y={1900} s={0.62} closed={0.7} gazeY={-0.6} smile={0.9} lArm={[-20, 140]} rArm={[-20, 140]} />
      {Array.from({ length: 12 }, (_, i) => { const r = rn(i + 990), dd = ((t - 50) * 0.25 + r()) % 1; return t > 50 && <path key={i} d={PETAL} transform={`translate(${r() * W + Math.sin(t + i) * 40} ${dd * 1600}) rotate(${t * 50 + i * 30})`} fill={i % 3 ? "#c8143c" : "#ff6f8e"} opacity={0.8} />; })}
    </g>
  );
};
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 9.8, r: (t, p) => <S_Star t={t} pulse={p} /> },
  { a: 9.8, b: 18.4, r: (t, p) => <S_Door t={t} pulse={p} /> },
  { a: 18.4, b: 26.6, r: (t, p) => <S_Shy t={t} pulse={p} /> },
  { a: 26.6, b: 48.0, r: (t, p) => <S_Shukr t={t} pulse={p} /> },
  { a: 48.0, b: KARAM_DUR + 1, r: (t, p) => <S_Dawn t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1129: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.6], [1, 0]), interp(t, [KARAM_DUR - 1.0, KARAM_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.02 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
        <defs><radialGradient id="vig29" cx="50%" cy="46%" r="75%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.5} /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#vig29)" />
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <EndCard t={t} start={65.5} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>NUSRAT FATEH ALI KHAN · IS KARAM KA KAROON SHUKR</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
