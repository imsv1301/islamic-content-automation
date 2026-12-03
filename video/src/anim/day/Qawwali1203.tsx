import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/noormujassam-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { interp } from "../qawwali/anim/Seeker";
import { Stars, Glow, PETAL, burst, k, flick } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";
import { SEEK, POOR, Night, Court, Calli, Man } from "./Qawwali1202";

/* Mehfil-e-Sama qawwali · 3 Dec 2026 (Thursday, Shab-e-Jumu'ah: durood) · "Ya Muhammad Noor-e-Mujassam" (Sabri Brothers;
   zwjcS5hGCc8, clip 455.9-536.9 s: "Salle 'ala nabiyyina, salle 'ala Muhammad", the refrain "Ya Muhammad noor-e-mujassam,
   ya Habibi ya Maulai" twice, the verse "tasveer-e-kamaal-e-mohabbat, tanveer-e-jamaal-e-khudai", the refrain again).
   Modern kalam -> NO lyric lines on screen, only clearly heard words (p >= 0.5) + credits; the animation acts out the meaning.
   The Prophet ﷺ is NEVER drawn or shown as a figure, light-figure, star or lamp-person: only his blessed name in gold
   calligraphy high in the sky; the "noor" is shown only as light falling on an ordinary world (windows, a lamp, a rose).
   Nothing is drawn for Allah. Ordinary people with faces, small and to the side, never centred under the name (the centre column stays empty).
   No halo behind any head; no spinning text. Silent render; audio is added in naat.yml. */
export const NOOR_DUR = 81.0;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const GROUPS: G[] = [
  { a: 0.0, b: 6.6, words: [{ w: "SALLE 'ALA", t: 0.05 }, { w: "NABIYYINA", t: 1.5, big: true, gold: true }, { w: "SALLE 'ALA", t: 3.6 }, { w: "MUHAMMAD", t: 5.7, big: true, gold: true }] },
  { a: 6.9, b: 14.5, words: [{ w: "YA", t: 6.9 }, { w: "MUHAMMAD", t: 7.6, big: true }, { w: "NOOR-E", t: 8.7, gold: true }, { w: "MUJASSAM", t: 9.6, big: true, gold: true, hold: 10.9 }, { w: "YA HABIB", t: 11.0, big: true, hold: 14.3 }] },
  { a: 17.2, b: 26.0, words: [{ w: "YA", t: 17.3 }, { w: "MUHAMMAD", t: 18.3, big: true }, { w: "NOOR-E", t: 21.8, gold: true }, { w: "MUJASSAM", t: 22.7, big: true, gold: true, hold: 24.0 }, { w: "YA HABIB", t: 24.1, big: true, hold: 25.9 }] },
  { a: 40.2, b: 46.0, words: [{ w: "MOHABBAT", t: 40.4, big: true, gold: true, hold: 45.6 }] },
  { a: 46.5, b: 50.5, words: [{ w: "NOOR-E", t: 48.3, gold: true }, { w: "MUJASSAM", t: 49.1, big: true, gold: true, hold: 50.4 }] },
  { a: 56.0, b: 59.0, words: [{ w: "NOOR", t: 56.6, big: true, gold: true, hold: 58.8 }] },
];
const CREDIT: Credit = { title: ["Ya Muhammad", "Noor-e-Mujassam"], kalam: "QAWWALI", artist: "SABRI BROTHERS", rights: "AUDIO © OSA · SHARED WITH CREDIT" };

/* A 0-6.6 night courtyard: lamps come on along the arches; a young listener at the side lifts his palms for durood */
const S_Durood: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Court t={t} id="a3" lit={k(t, 0.3, 5.5)} />
    <Man t={t} pulse={pulse} uid="nm1" x={240} y={1880} s={0.55} gazeX={0.5} gazeY={-0.5} closed={t > 3.5 ? 0.6 : 0} smile={0.6} rArm={[-20, 140]} lArm={[-20, 140]} />
    <Man t={t} pulse={pulse} uid="nm2" look={POOR[0]} x={850} y={1880} s={0.5} gazeX={-0.4} gazeY={-0.4} smile={0.6} rArm={t > 5.6 ? [40, 115] : [-20, 140]} lArm={[-20, 140]} />
    {burst(t, 1.5, 540, 1150, 12, 3101)}
    {burst(t, 5.7, 540, 1150, 16, 3102)}
  </g>
);
/* a sleeping town of flat roofs; lit = 0..1 how many windows have caught the light */
const Town: React.FC<{ t: number; lit: number; id: string }> = ({ t, lit, id }) => (
  <g>
    {Array.from({ length: 9 }, (_, i) => { const r = rn(i + 60), x = i * 125 - 20, h = 260 + r() * 320, y = 1500 - h; return <g key={i}>
      <rect x={x} y={y} width={130} height={h + 40} fill="#15111e" stroke="#211a2c" strokeWidth={4} />
      {[0, 1].map((j) => { const on = lit > ((i * 2 + j) % 18) / 18; return <g key={j}><rect x={x + 22 + j * 52} y={y + 60} width={34} height={46} rx={14} fill="#ffcf7a" opacity={0.06 + 0.7 * (on ? 1 : 0) * flick(t, i + j)} />{on && <Glow id={`tw${id}${i}${j}`} cx={x + 39 + j * 52} cy={y + 83} r={70} c="#ffb547" o={0.35} />}</g>; })}
    </g>; })}
    <rect y={1500} width={W} height={420} fill="#100c16" />
  </g>
);
/* B 6.6-16.4 the blessed name in gold high in the sky; soft rays fall on the town and the windows light one by one;
   two small onlookers on the rooftops at the sides */
const S_Name: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const nm = k(t, 6.9, 8.4), lit = k(t, 8.7, 14.5);
  return (
    <g>
      <Night t={t} id="b3" />
      <Glow id="nmB3" cx={540} cy={440} r={380} c="#ffcf6a" o={0.32 * nm} />
      <Calli x={540} y={520} o={nm} pulse={pulse} size={190} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${540 + (i - 5.5) * 30} 600 L ${540 + (i - 5.5) * 170} 1500`} stroke="#ffe8b0" strokeWidth={7} opacity={0.07 * lit * (0.7 + 0.3 * Math.sin(t * 2 + i))} />)}
      <Town t={t} lit={lit} id="b" />
      <Man t={t} pulse={pulse} uid="nb1" look={POOR[1]} x={110} y={1720} s={0.36} gazeY={-0.7} gazeX={0.4} smile={0.7} rArm={t > 11 ? [40, 115] : [-6, 8]} />
      <Man t={t} pulse={pulse} uid="nb2" look={POOR[3]} x={980} y={1720} s={0.38} gazeY={-0.7} gazeX={-0.4} smile={0.7} rArm={t > 11.4 ? [40, 115] : [-6, 8]} />
      {burst(t, 9.6, 540, 900, 14, 3201)}
    </g>
  );
};
/* C 16.4-31 a dark lane: the young listener walks in with an unlit lamp in his hand; on "noor-e-mujassam" a ray from the
   name above lights his lamp, the lane warms; on "ya Habib" hand on heart, a tear */
const S_Lamp: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const walk = k(t, 16.6, 21.2), on = k(t, 21.8, 22.6), heart = t > 24.1;
  const x = interp(walk, [0, 1], [-40, 330]);
  const s = 0.62, hx = x + s * 1.04 * 397 - 40, hy = 1880 - s * 0.78 * 389 + 40;
  return (
    <g>
      <Night t={t} id="c3" />
      <Calli x={760} y={360} o={k(t, 17.3, 18.8)} pulse={pulse} size={130} />
      {on > 0 && <path d={`M 760 420 L ${hx + 40} ${hy - 120}`} stroke="#ffe8b0" strokeWidth={10} opacity={0.5 * on * (1 - k(t, 23, 24))} strokeLinecap="round" />}
      {[[0, 700, 230, 900], [850, 660, 230, 940]].map(([bx, by, bw, bh], i) => <g key={i}><rect x={bx} y={by} width={bw} height={bh} fill="#1a1424" /><rect x={bx + bw * 0.3} y={by + 140} width={bw * 0.4} height={110} rx={bw * 0.2} fill="#ffcf7a" opacity={0.06 + 0.5 * on * flick(t, i)} /></g>)}
      <path d="M 0 1500 L 1080 1500 L 1080 1920 L 0 1920 Z" fill="#14111a" />
      <rect width={W} height={H} fill="#ffb547" opacity={0.08 * on} />
      <Man t={t} pulse={pulse} uid="nc1" x={x} y={1880} s={s} gazeX={walk < 1 ? 0.6 : 0.3} gazeY={-0.4} smile={0.2 + 0.7 * on} wide={0.3 * on} tear={k(t, 25, 26.5)} closed={t > 27 ? 0.6 : 0} walk={walk > 0 && walk < 1 ? t * 2.8 : undefined} rArm={heart ? [40, 115] : [-55, 20]} lArm={[-6, 8]} />
      {!heart && <g transform={`translate(${hx + 40} ${hy - 40})`}><line x1={0} y1={-70} x2={0} y2={-40} stroke="#5a3b22" strokeWidth={4} /><path d="M -26 -40 L 26 -40 L 18 30 L -18 30 Z" fill="#8a5a2a" /><path d="M -16 -32 L 16 -32 L 11 22 L -11 22 Z" fill="#ffe2a0" opacity={0.12 + 0.88 * on * flick(t, 3)} />{on > 0 && <Glow id="lmC3" cx={0} cy={-5} r={300} c="#ffb547" o={0.55 * on} />}</g>}
      {heart && <g transform="translate(560 1520)"><line x1={0} y1={-70} x2={0} y2={-40} stroke="#5a3b22" strokeWidth={4} /><path d="M -26 -40 L 26 -40 L 18 30 L -18 30 Z" fill="#8a5a2a" /><path d="M -16 -32 L 16 -32 L 11 22 L -11 22 Z" fill="#ffe2a0" opacity={flick(t, 3)} /><Glow id="lmC3b" cx={0} cy={-5} r={300} c="#ffb547" o={0.55} /></g>}
      {burst(t, 22.7, hx + 40, hy - 60, 14, 3301)}
      {burst(t, 24.1, 560, 1300, 12, 3302)}
    </g>
  );
};
/* D 31-46.4 a night garden: a single bud opens into a full rose on "kamaal-e-mohabbat"; on "tanveer" dawn light sweeps
   across the garden; the listener kneels at the side, eyes closed */
const Rose: React.FC<{ x: number; y: number; open: number; s?: number }> = ({ x, y, open, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 Q -10 200 6 420" stroke="#2f5a3a" strokeWidth={14} fill="none" />
    <path d="M 4 200 Q 80 160 120 200 Q 70 230 4 210 Z" fill="#3f7a4a" /><path d="M 2 300 Q -80 260 -120 300 Q -70 330 2 310 Z" fill="#3f7a4a" />
    {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 360, r = 20 + 70 * open; return <ellipse key={i} cx={Math.cos((a * Math.PI) / 180) * r * 0.5} cy={-20 + Math.sin((a * Math.PI) / 180) * r * 0.35} rx={30 + 40 * open} ry={40 + 30 * open} fill={i % 2 ? "#c8143c" : "#e0284e"} opacity={0.4 + 0.6 * Math.min(1, open * 1.5 + 0.2)} transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * r * 0.5} ${-20 + Math.sin((a * Math.PI) / 180) * r * 0.35})`} />; })}
    <ellipse cx={0} cy={-30} rx={30 + 20 * open} ry={44 + 10 * open} fill="#a00f30" />
  </g>
);
const S_Garden: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const open = k(t, 38.0, 41.0), sweep = k(t, 41.9, 46.0);
  return (
    <g>
      <Night t={t} id="d3" dawn={sweep > 0.5 ? 1 : 0} />
      <rect width={W} height={H} fill="#ffd9a0" opacity={0.25 * sweep} />
            <path d="M 0 1300 Q 540 1240 1080 1300 L 1080 1920 L 0 1920 Z" fill={sweep > 0.5 ? "#5a7a3a" : "#16201a"} />
      {Array.from({ length: 12 }, (_, i) => { const r = rn(i + 800); return <g key={i} transform={`translate(${r() * W} ${1320 + r() * 200}) scale(${0.4 + r() * 0.4})`}><path d="M 0 0 Q -20 -80 0 -140 Q 20 -80 0 0" fill={sweep > 0.5 ? "#4f8a4a" : "#1f3324"} /></g>; })}
      <Rose x={600} y={1000} open={open} s={1.2} />
      {open > 0.6 && burst(t, 40.4, 600, 980, 18, 3401)}
      <Man t={t} pulse={pulse} uid="nd1" x={200} y={1880} s={0.56} gazeX={0.6} gazeY={-0.2} closed={0.6} smile={0.5 + 0.4 * sweep} rArm={[40, 115]} lArm={[-20, 140]} />
      {Array.from({ length: 8 }, (_, i) => { const r = rn(i + 820), d = ((t - 38) * 0.3 + r()) % 1; return t > 38 && <circle key={i} cx={300 + r() * 600} cy={1250 - d * 500} r={3 + r() * 4} fill="#ffe2a0" opacity={0.6 * (1 - d)} />; })}
    </g>
  );
};
/* E 46.4-81 dawn courtyard: everyone together, hands on hearts; the name in gold at the top; petals on the beat; end card from 74 */
const S_Dawn: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const dawn = k(t, 46.4, 51);
  return (
    <g>
      <Court t={t} id="e3" lit={1 - dawn} dawn={dawn} />
      <Calli x={540} y={560} o={k(t, 47, 48.5) * (1 - k(t, 73.4, 74.2))} pulse={pulse} size={150} />
      {[{ l: SEEK, x: 120, s: 0.5 }, { l: POOR[3], x: 300, s: 0.52 }, { l: POOR[4], x: 780, s: 0.5 }, { l: POOR[2], x: 960, s: 0.44 }].map((p, i) => (
        <Man key={i} t={t} pulse={pulse} uid={`ne${i}`} look={p.l} x={p.x} y={1890} s={p.s} gazeX={(2 - i) * 0.2} gazeY={-0.4} smile={0.9} closed={t > 55 && i % 2 === 0 ? 0.7 : 0} rArm={t > 48 + i * 0.4 ? [40, 115] : t > 60 && t < 66 ? [-20, 140] : [-6, 8]} lArm={t > 60 && t < 66 ? [-20, 140] : [-6, 8]} />
      ))}
      {[49.1, 56.6, 63.0, 68.5].map((a, i) => burst(t, a, [260, 820, 540, 300][i], 860, 12, 3500 + i))}
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 3600), dd = ((t - 46) * 0.22 + r()) % 1; return t > 46 && <path key={i} d={PETAL} transform={`translate(${r() * W + Math.sin(t + i) * 40} ${dd * 1600}) rotate(${t * 50 + i * 30})`} fill={i % 3 ? "#c8143c" : "#ff6f8e"} opacity={0.8} />; })}
      <Stars t={t} o={0.3 * (1 - dawn)} />
    </g>
  );
};
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 6.7, r: (t, p) => <S_Durood t={t} pulse={p} /> },
  { a: 6.7, b: 16.4, r: (t, p) => <S_Name t={t} pulse={p} /> },
  { a: 16.4, b: 31.0, r: (t, p) => <S_Lamp t={t} pulse={p} /> },
  { a: 31.0, b: 46.4, r: (t, p) => <S_Garden t={t} pulse={p} /> },
  { a: 46.4, b: NOOR_DUR + 1, r: (t, p) => <S_Dawn t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1203: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.6], [1, 0]), interp(t, [NOOR_DUR - 1.0, NOOR_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.02 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
        <defs><radialGradient id="vig03" cx="50%" cy="46%" r="75%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.5} /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#vig03)" />
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,6,16,0.2) 0%, rgba(10,6,16,0.82) 32%, rgba(10,6,16,0.82) 58%, rgba(10,6,16,0.2) 80%)", opacity: interp(t, [73.6, 74.4], [0, 1]) }} />
      <EndCard t={t} start={74.0} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>SABRI BROTHERS · YA MUHAMMAD NOOR-E-MUJASSAM</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
