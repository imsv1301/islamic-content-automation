import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/morekhawaja-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { interp } from "../qawwali/anim/Seeker";
import { Glow, PETAL, burst, k, flick, ease } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";
import { POOR, Night, Man } from "./Qawwali1202";
import { Name, Diya, Ground } from "./Qawwali1212";

/* Mehfil-e-Sama qawwali · 13 Dec 2026 (Rajab; Urs of Khwaja Gharib Nawaz rahmatullahi alaih is 6 Rajab) · "More Khawaja"
   (Ustad Nusrat Fateh Ali Khan; D8l0JyPM5NU, clip 70.5-137.6 s: "aaja ji ... gharib nawaz ... apna kar liya ... tumre dware
   aan padi hoon ... laaj"). Traditional-style kalam of unverified author -> NO lyric lines on screen, only clearly heard words +
   credits. Khwaja sahib is NEVER drawn and no grave is drawn: an ordinary seeker, a plain lamp-lit doorway and his name in gold
   in the sky. Dua is made under the open sky (to Allah); no prostration at the door. No halo behind any head, no spinning text.
   Silent render; audio in naat.yml. */
export const MORE_DUR = 67.1;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const dware = (a: number, t1: number, t2: number, t3: number, t4: number, b: number): G => ({ a, b, words: [{ w: "TUMRE", t: t1 }, { w: "DWARE", t: t2, big: true, gold: true }, { w: "AAN", t: t3, big: true }, { w: "PADI", t: t4, big: true, hold: b - 0.2 }] });
const GROUPS: G[] = [
  { a: 0.2, b: 4.6, words: [{ w: "AAJA", t: 0.25, big: true, gold: true }, { w: "JI", t: 1.7, big: true, gold: true, hold: 4.3 }] },
  { a: 5.2, b: 11.0, words: [{ w: "GHAREEB", t: 5.3, big: true, gold: true }, { w: "NAWAZ", t: 7.0, big: true, gold: true, hold: 10.6 }] },
  { a: 27.3, b: 33.0, words: [{ w: "APNA", t: 27.4, big: true, gold: true }, { w: "KAR", t: 28.6, big: true }, { w: "KIYA", t: 29.7, big: true, hold: 32.6 }] },
  dware(36.3, 36.4, 37.0, 38.5, 39.1, 41.3),
  { a: 41.5, b: 46.0, words: [{ w: "DWARE", t: 41.6, big: true, gold: true }, { w: "AAN", t: 43.2, big: true }, { w: "PADI", t: 43.9, big: true, hold: 45.8 }] },
  { a: 49.3, b: 52.3, words: [{ w: "AAN", t: 50.1, big: true }, { w: "PADI", t: 50.7, big: true, gold: true, hold: 52.1 }] },
  { a: 54.9, b: 58.2, words: [{ w: "AAN", t: 55.0, big: true }, { w: "PADI", t: 55.4, big: true, gold: true, hold: 58.0 }] },
  dware(58.4, 58.5, 59.5, 60.7, 61.7, 63.0),
  { a: 63.2, b: 64.2, words: [{ w: "DWARE", t: 63.4, big: true, gold: true }] },
];
const CREDIT: Credit = { title: ["More", "Khawaja"], kalam: "QAWWALI · MANQABAT", artist: "USTAD NUSRAT FATEH ALI KHAN", rights: "AUDIO © ORIENTAL STAR AGENCIES · SHARED WITH CREDIT" };

/* a tall plain wooden doorway in a sandstone wall; open = 0..1, warm light spills onto the ground (never behind a head) */
export const Door: React.FC<{ x: number; y: number; s?: number; open?: number; t: number; id: string }> = ({ x, y, s = 1, open = 0, t, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-900} width={660} height={900} fill="#4a362c" />
    {Array.from({ length: 9 }, (_, r) => <line key={r} x1={-330} y1={-r * 100} x2={330} y2={-r * 100} stroke="#3a2a22" strokeWidth={5} />)}
    <path d="M -210 0 L -210 -520 Q -200 -700 0 -780 Q 200 -700 210 -520 L 210 0 Z" fill="#c9a26a" />
    <path d="M -180 0 L -180 -510 Q -170 -670 0 -745 Q 170 -670 180 -510 L 180 0 Z" fill="#ffd58a" opacity={0.15 + 0.85 * open} />
    {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 180} 0) scale(${1 - 0.72 * open} 1)`}>
      <path d={d < 0 ? "M 0 0 L 0 -510 Q 10 -670 180 -745 L 180 0 Z" : "M 0 0 L 0 -510 Q -10 -670 -180 -745 L -180 0 Z"} fill="#6b4226" stroke="#3f2614" strokeWidth={8} />
      {[-560, -420, -280, -140].map((yy) => <circle key={yy} cx={-d * 60} cy={yy} r={11} fill="#d9a93f" />)}
      <circle cx={-d * 150} cy={-260} r={22} fill="none" stroke="#d9a93f" strokeWidth={9} />
    </g>)}
    <rect x={-250} y={-18} width={500} height={36} rx={10} fill="#8a6a4a" />
    {open > 0 && <path d="M -150 18 L 150 18 L 330 330 L -330 330 Z" fill="#ffd58a" opacity={0.3 * open * flick(t, 2)} />}
    {[-280, 280].map((dx, i) => <g key={dx} transform={`translate(${dx} -430)`}><Glow id={`${id}l${i}`} cx={0} cy={20} r={170} c="#ffb547" o={0.45} /><line x1={0} y1={-90} x2={0} y2={-30} stroke="#d9a93f" strokeWidth={6} /><path d="M -30 -30 L 30 -30 L 20 50 L -20 50 Z" fill="#8a5a2a" /><path d="M -18 -20 L 18 -20 L 12 40 L -12 40 Z" fill="#ffe2a0" opacity={flick(t, i + 4)} /></g>)}
  </g>
);
export const Lantern: React.FC<{ x: number; y: number; t: number; id: string }> = ({ x, y, t, id }) => (
  <g transform={`translate(${x} ${y})`}><Glow id={id} cx={0} cy={30} r={230} c="#ffb547" o={0.4} /><line x1={0} y1={-30} x2={0} y2={0} stroke="#5a3b22" strokeWidth={6} /><path d="M -26 0 L 26 0 L 19 70 L -19 70 Z" fill="#8a5a2a" /><path d="M -15 9 L 15 9 L 11 61 L -11 61 Z" fill="#ffe2a0" opacity={flick(t, 3)} /></g>
);
/* A 0-11 night road: he walks with a lantern and calls "aaja"; on "Gharib Nawaz" the name appears high in the sky */
const S_Call: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const x = interp(t, [0, 11], [120, 300]), call = k(t, 0.2, 0.8) * (1 - k(t, 4.2, 4.8));
  return (
    <g>
      <Night t={t} id="mk1" />
      <circle cx={900} cy={330} r={58} fill="#f4ecd8" /><circle cx={924} cy={316} r={54} fill="#0a0c20" />
      <Name o={k(t, 5.3, 6.6)} pulse={pulse} y={930} />
      <Door x={810} y={1420} s={0.42} t={t} id="mk1d" />
      <Ground y={1420} c="#241c2a" />
      <path d="M 750 1440 Q 640 1600 220 1920 L 700 1920 Q 800 1620 880 1440 Z" fill="#4a3a3a" opacity={0.75} />
      <Man t={t} pulse={pulse} uid="mk1" x={x} y={1880} s={0.56} gazeX={0.8} gazeY={-0.3 - 0.4 * k(t, 5.3, 6)} smile={0.3} brow={call} walk={t * 1.1} rArm={call > 0.3 ? [-60, 140] : [-6, 8]} lArm={[20, 70]} />
      <Lantern x={x + 140} y={1680 + 6 * Math.sin(t * 5)} t={t} id="mk1l" />
    </g>
  );
};
/* B 11-19 he reaches the closed door and knocks softly */
const S_Door: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const x = interp(t, [11, 14.5], [-40, 190], ), walking = t < 14.5;
  const knock = walking ? 0 : Math.max(0, Math.sin(t * 6.4));
  return (
    <g>
      <Night t={t} id="mk2" />
      <Door x={620} y={1520} s={1.05} t={t} id="mk2d" />
      <Ground y={1530} c="#241c2a" />
      <Man t={t} pulse={pulse} uid="mk2" x={x} y={1885} s={0.62} gazeX={0.8} gazeY={-0.4} smile={0.2} brow={0.8} walk={walking ? t * 1.3 : undefined} rArm={walking ? [-6, 8] : [-70 - 12 * knock, -10]} lArm={[-6, 8]} />
    </g>
  );
};
/* C 19-27.3 he sits down on the doorstep to wait; the night passes, small lamps come on one by one */
const S_Wait: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const sit = ease((t - 19.2) / 1.2);
  return (
    <g>
      <Night t={t} id="mk3" />
      <circle cx={interp(t, [19, 27.3], [180, 860])} cy={interp(t, [19, 23, 27.3], [420, 300, 420])} r={50} fill="#f4ecd8" />
      <Door x={700} y={1500} s={0.92} t={t} id="mk3d" />
      <Ground y={1520} c="#241c2a" />
      <Man t={t} pulse={pulse} uid="mk3" x={220} y={1885 + 120 * sit} s={0.66} gazeY={0.6 * sit} gazeX={0.2} smile={0} brow={1} closed={t > 24 ? 0.5 : 0} tear={k(t, 23.5, 26.5)} nod={6 * sit} rArm={[40, 100]} lArm={[40, 100]} />
      {Array.from({ length: 7 }, (_, i) => <Diya key={i} x={440 + i * 90} y={1690 + (i % 2) * 90} s={0.9} on={k(t, 20 + i * 0.85, 20.5 + i * 0.85)} t={t} i={i} />)}
    </g>
  );
};
/* D 27.3-36.3 "apna kar kiya": the door opens, light spills; he stands, hand on heart, smiling through tears */
const S_Open: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const open = ease((t - 27.6) / 2.4), up = ease((t - 28.6) / 1.2);
  return (
    <g>
      <Night t={t} id="mk4" />
      <Door x={650} y={1450} s={1.02} open={open} t={t} id="mk4d" />
      <Ground y={1780} c="#241c2a" />
      <Man t={t} pulse={pulse} uid="mk4" x={180} y={2005 - 120 * up} s={0.62} gazeX={0.8} gazeY={-0.2} wide={0.4 * open * (1 - k(t, 31, 32))} smile={0.2 + 0.7 * k(t, 29, 31)} tear={k(t, 29.5, 31)} rArm={up > 0.5 ? [35, 118] : [40, 100]} lArm={[-6, 8]} />
      {[29.7, 31.5, 33.6].map((a, i) => burst(t, a, [650, 500, 800][i], 1250, 14, 5100 + i))}
    </g>
  );
};
/* E 36.3-49.3 "tumre dware aan padi hoon": sitting at the threshold under the open sky, hands raised in dua to Allah, a tear */
const S_Dua: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="mk5" />
    <Glow id="mksky" cx={620} cy={220} r={650} c="#9fb7ff" o={0.2 + 0.14 * pulse} />
    <Name o={k(t, 41.4, 42.8) * (1 - k(t, 48.4, 49.2))} pulse={pulse} y={900} />
    <Ground y={1560} c="#1e1824" />
    <Man t={t} pulse={pulse} uid="mk5" x={240} y={1980} s={0.74} gazeY={t < 43.2 ? -0.8 : -0.3} closed={t > 43.9 ? 0.8 : 0} brow={1} smile={t > 46 ? 0.25 : 0} tear={k(t, 39.1, 41)} nod={t > 43.9 ? 4 : 0} rArm={[-22, 148]} lArm={[-22, 148]} />
    <Diya x={640} y={1740} s={1.4} on={1} t={t} i={30} /><Diya x={840} y={1680} s={1.1} on={1} t={t} i={31} /><Diya x={960} y={1780} s={1} on={1} t={t} i={32} />
    {Array.from({ length: 18 }, (_, i) => { const r = rn(i + 5200), dd = ((t - 36) * 0.18 + r()) % 1; return <circle key={i} cx={240 + r() * 640} cy={1420 - dd * 850} r={2 + r() * 4} fill="#ffe2a0" opacity={0.6 * (1 - dd)} />; })}
  </g>
);
/* F 49.3-58.4 "laaj": he holds out a plain green cloth (his need); petals fall into it on the beat and it glows */
const S_Jholi: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const fill = k(t, 50.7, 57);
  return (
    <g>
      <Night t={t} id="mk6" />
      <Door x={830} y={1450} s={0.72} open={1} t={t} id="mk6d" />
      <Ground y={1450} c="#2b2130" />
      <Man t={t} pulse={pulse} uid="mk6" x={290} y={1900} s={0.72} gazeY={t < 53.6 ? -0.6 : 0.5} brow={0.8} smile={0.2 + 0.7 * fill} tear={k(t, 53.6, 55)} rArm={[20, 100]} lArm={[20, 100]} />
      <g transform="translate(290 1560)">
        <Glow id="mkjh" cx={0} cy={20} r={240} c="#ffd58a" o={0.45 * fill} />
        <path d="M -200 -30 Q 0 40 200 -30 Q 150 180 0 190 Q -150 180 -200 -30 Z" fill="#2e6b4a" stroke="#f2c46b" strokeWidth={8} />
        {Array.from({ length: Math.round(26 * fill) }, (_, i) => { const r = rn(i + 5300); return <path key={i} d={PETAL} transform={`translate(${-140 + r() * 280} ${5 + r() * 25}) rotate(${r() * 360}) scale(1.2)`} fill={["#c9184a", "#ff4d6d", "#ffb3c1"][i % 3]} />; })}
      </g>
      {Array.from({ length: 16 }, (_, i) => { const r = rn(i + 5400), dd = ((t - 49.3) * 0.45 + r()) % 1; return <path key={i} d={PETAL} transform={`translate(${160 + r() * 260 + Math.sin(t * 2 + i) * 20} ${700 + dd * 850}) rotate(${t * 60 + i * 40})`} fill={["#c9184a", "#ff4d6d", "#ffb3c1"][i % 3]} opacity={0.85 * (1 - dd * 0.3)} />; })}
      {[50.7, 53.6, 55.4].map((a, i) => burst(t, a, 290, 1500, 14, 5500 + i))}
    </g>
  );
};
/* G 58.4-end dawn at the open door: he shares bread with ordinary people, as was given to him */
const Roti: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><ellipse rx={44} ry={28} fill="#e0a860" stroke="#a8703a" strokeWidth={5} /><circle cx={-13} cy={-4} r={6} fill="#a8703a" /><circle cx={11} cy={7} r={5} fill="#a8703a" /></g>
);
const S_Langar: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="mk7" dawn={1} />
    <Door x={540} y={1380} s={0.66} open={1} t={t} id="mk7d" />
    <Ground y={1390} c="#8a6a4a" />
    <Man t={t} pulse={pulse} uid="mk7" x={200} y={1900} s={0.6} gazeX={0.8} smile={0.9} rArm={[-6, 8]} lArm={[70, 40]} />
    {[{ l: POOR[0], x: 560, a: 59.5 }, { l: POOR[1], x: 760, a: 60.7 }, { l: POOR[2], x: 960, a: 61.7 }].map((p, i) => <g key={i}>
      <Man t={t} pulse={pulse} uid={`mk8${i}`} look={p.l} x={p.x} y={1900} s={0.54} gazeX={-0.7} smile={0.3 + 0.6 * k(t, p.a, p.a + 0.4)} rArm={t > p.a ? [30, 100] : [-6, 8]} lArm={t > p.a ? [30, 100] : [-6, 8]} />
      {t > p.a - 0.6 && <Roti x={interp(t, [p.a - 0.6, p.a], [380, p.x])} y={1690 - 100 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - p.a + 0.6) / 0.6)))} />}
    </g>)}
    {[63.5, 65.6].map((a, i) => burst(t, a, [300, 780][i], 1000, 14, 5600 + i))}
  </g>
);
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 11, r: (t, p) => <S_Call t={t} pulse={p} /> },
  { a: 11, b: 19, r: (t, p) => <S_Door t={t} pulse={p} /> },
  { a: 19, b: 27.3, r: (t, p) => <S_Wait t={t} pulse={p} /> },
  { a: 27.3, b: 36.3, r: (t, p) => <S_Open t={t} pulse={p} /> },
  { a: 36.3, b: 49.3, r: (t, p) => <S_Dua t={t} pulse={p} /> },
  { a: 49.3, b: 58.4, r: (t, p) => <S_Jholi t={t} pulse={p} /> },
  { a: 58.4, b: MORE_DUR + 1, r: (t, p) => <S_Langar t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1213: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.5], [1, 0]), interp(t, [MORE_DUR - 0.6, MORE_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.025 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-600px)" }}><Words t={t} pulse={pulse} groups={GROUPS} /></div>
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-430px)" }}><EndCard t={t} start={64.8} credit={CREDIT} /></div>
      <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)", opacity: t > 64.8 ? 0 : 1 }}>MORE KHAWAJA · NUSRAT FATEH ALI KHAN</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
