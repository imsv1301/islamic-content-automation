import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1201riddle-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Rain, W, H, rn } from "./AnimKit";
import { Night, Label } from "./RiddleAnim1124";
import { Garden, Hole, DirtPile, HX, HY, HW, HD, SK } from "./RiddleAnim1130";

/* Solve by Sunrise · 1 Dec 2026 · Riddle #23 solution (none: a hole is empty; 8 m³ is only its size) + Riddle #24
   "storm, cold dark cabin, one match: a candle, an oil lamp and a fireplace; what do you light first?" (answer: the match).
   Mystery palette (night, amber, rain). Ordinary people with faces, named only Person 1/2/3. No salam. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1201_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";
const P1: Look = { beard: true, cap: null, top: "#e07a2f", topD: "#b85f1f", pants: "#2c3446", shawl: false, hair: "#2a1d14" };
const P2: Look = { beard: false, cap: null, hijab: "#8a3b4f", top: "#c0788a", topD: "#9b5a6b", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const P3: Look = { beard: false, cap: null, top: "#3f7d6b", topD: "#2f5f51", pants: "#22262e", shawl: false, hair: "#120c08", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };

const handR = (a: [number, number]) => { const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180; return { x: 136 - 195 * Math.sin(A) - 176 * Math.sin(E), y: -645 + 195 * Math.cos(A) + 176 * Math.cos(E) }; };
export const Tag: React.FC<{ x: number; y: number; s: number; txt: string; c?: string; fg?: string; w?: number }> = ({ x, y, s, txt, c = "#0b1026", fg = AMB, w = 420 }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-48} width={w} height={92} rx={44} fill={c} stroke={fg} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={fg}>{txt}</text></g>
);

/* S0: recap: the hole with its 2 m labels, the dirt pile; a big "?" over the pit */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const di = wt(0, "digs"), mu = wt(0, "much");
  return (
    <g>
      <Garden t={t} />
      <Rain t={t} n={30} o={0.2} />
      <DirtPile x={140} y={1420} s={1.1} />
      <Hole d={k(t, di - 0.6, di + 0.6) * 0.8 + 0.2} />
      <g transform="translate(800 1500) scale(0.62)"><Seeker uid="r01a" t={t} look={P1} blink={blinkAt(t, 1)} smile={0.5} gazeX={-0.7} gazeY={0.5} lArm={[-6, 8]} rArm={[10, 40]} /></g>
      <Label x={800} y={880} n={1} o={0.9} />
      {["2 m DEEP", "2 m WIDE", "2 m LONG"].map((s, i) => <Tag key={i} x={360} y={620 + i * 110} s={pop(t, wt(0, ["deep", "wide", "long"][i]) - 0.1)} txt={s} w={300} />)}
      {pop(t, mu - 0.1) > 0 && <text x={HX + HW / 2 + SK / 2} y={1260 - 10 * Math.sin(t * 3)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={180 * pop(t, mu - 0.1)} fill="#fff">?</text>}
    </g>
  );
};
/* S1: "None!": a torch beam sweeps into the pit: EMPTY; an arrow points from the pit to the dirt pile OUTSIDE */
const S_Empty: React.FC<{ t: number }> = ({ t }) => {
  const no = wt(1, "none"), em = wt(1, "empty"), du = wt(1, "dug");
  const beam = k(t, no - 0.2, no + 0.5), sweep = Math.sin(t * 2) * 30;
  const ra: [number, number] = [20, 60], h = handR(ra), px = 820, py = 1520, ps = 0.6;
  const hx = px + ps * h.x, hy = py + ps * h.y;
  return (
    <g>
      <g transform="translate(540 1300) scale(1.25) translate(-540 -1300)">
        <Garden t={t} />
        <DirtPile x={140} y={1420} s={1.1} />
        <Hole d={1} />
      </g>
      <rect width={W} height={H} fill="#000" opacity={0.25} />
      {beam > 0 && <path d={`M ${hx} ${hy} L ${560 + sweep - 200} ${1460} L ${560 + sweep + 160} ${1520} Z`} fill="#fff3b0" opacity={0.35 * beam} />}
      <g transform={`translate(${px} ${py}) scale(${ps})`}><Seeker uid="r01b" t={t} look={P1} blink={blinkAt(t, 2)} smile={0.3 + 0.6 * k(t, em, em + 0.5)} wide={0.4 * beam} gazeX={-0.8} gazeY={0.6} rArm={ra} lArm={[-6, 8]} /></g>
      <rect x={hx - 16} y={hy - 30} width={32} height={60} rx={8} fill="#40404c" transform={`rotate(-60 ${hx} ${hy})`} />
      <Tag x={560} y={1180} s={pop(t, em - 0.1)} txt="EMPTY!" c="#2ec27e" fg="#fff" w={340} />
      {t > du - 0.2 && <g opacity={pop(t, du - 0.2)}>
        <path d={`M 470 1360 Q 330 1220 ${200} 1300`} stroke={AMB} strokeWidth={10} fill="none" strokeDasharray={`${400 * k(t, du - 0.2, du + 0.5)} 500`} strokeLinecap="round" />
        <Tag x={220} y={1110} s={pop(t, du + 0.3)} txt="DIRT: OUT HERE" w={400} />
      </g>}
      {pop(t, no - 0.1) > 0 && t < em && <text x={540} y={760} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170 * pop(t, no - 0.1)} fill="#2ec27e">NONE!</text>}
    </g>
  );
};
/* S2: the 8 m³ label slides onto the hole's outline as SIZE (not dirt); then the answer card */
const S_Size: React.FC<{ t: number }> = ({ t }) => {
  const ei = wt(2, "eight"), si = wt(2, "size"), an = wt(2, "answer");
  const slide = k(t, si - 0.3, si + 0.4);
  return (
    <g>
      <Garden t={t} />
      <DirtPile x={140} y={1420} s={1.1} />
      <Hole d={1} />
      <path d={`M ${HX} ${HY} L ${HX + HW} ${HY} L ${HX + HW + SK} ${HY + HD} L ${HX + SK} ${HY + HD} Z`} fill="none" stroke={AMB} strokeWidth={10} strokeDasharray="24 16" opacity={k(t, si - 0.2, si + 0.3)} strokeDashoffset={-t * 60} />
      {pop(t, ei - 0.1) > 0 && <g transform={`translate(${interp(slide, [0, 1], [540, HX + HW / 2 + SK / 2])} ${interp(slide, [0, 1], [700, 1210])}) scale(${pop(t, ei - 0.1) * (1 - 0.2 * slide)})`}>
        <rect x={-200} y={-60} width={400} height={116} rx={50} fill="#0b1026" stroke="#7aa2ff" strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#7aa2ff">{slide > 0.6 ? "SIZE: 8 m³" : "8 m³"}</text></g>}
      <Sparkles t={t} at={an + 0.4} cx={540} cy={820} n={14} c="#2ec27e" />
    </g>
  );
};
const S_Title: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start, flash = Math.max(0, 1 - Math.abs(t - a - 0.15) * 6) + Math.max(0, 1 - Math.abs(t - a - 0.5) * 8) * 0.6;
  const p = pop(t, a + 0.3, 0.5);
  return (
    <g>
      <Night t={t} />
      <Rain t={t} n={90} o={0.45} />
      <path d="M 760 0 L 700 240 L 760 240 L 640 520" stroke="#fff8d0" strokeWidth={10} fill="none" opacity={flash} />
      <rect width={W} height={H} fill="#fff" opacity={flash * 0.35} />
      <g transform={`translate(540 900) scale(${p})`}>
        <text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd3e6" letterSpacing={10}>NEW MYSTERY</text>
        <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#24</text>
      </g>
    </g>
  );
};

/* --- the cabin --- */
export const Candle: React.FC<{ x: number; y: number; s?: number; hi?: number; t: number }> = ({ x, y, s = 1, hi = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.15 * hi)})`}>
    {hi > 0 && <circle cy={-70} r={110} fill="none" stroke={AMB} strokeWidth={6} opacity={hi * (0.6 + 0.4 * Math.sin(t * 8))} />}
    <ellipse cx={0} cy={4} rx={60} ry={14} fill="#6b4630" />
    <rect x={-26} y={-150} width={52} height={150} rx={8} fill="#f3ead2" /><path d="M -26 -150 Q -10 -130 0 -150 Q 14 -128 26 -150" fill="#e8dcc0" />
    <line x1={0} y1={-150} x2={0} y2={-178} stroke="#2a2a2a" strokeWidth={5} />
  </g>
);
export const OilLamp: React.FC<{ x: number; y: number; s?: number; hi?: number; t: number }> = ({ x, y, s = 1, hi = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.15 * hi)})`}>
    {hi > 0 && <circle cy={-110} r={130} fill="none" stroke={AMB} strokeWidth={6} opacity={hi * (0.6 + 0.4 * Math.sin(t * 8))} />}
    <ellipse cx={0} cy={-10} rx={70} ry={18} fill="#7a5a2a" /><path d="M -60 -10 Q -70 -70 0 -80 Q 70 -70 60 -10 Z" fill="#b8893a" />
    <path d="M -40 -80 Q -50 -170 0 -200 Q 50 -170 40 -80 Z" fill="#cfe3ea" opacity={0.45} stroke="#9fb8c2" strokeWidth={4} />
    <rect x={-6} y={-130} width={12} height={40} fill="#3a2a1a" /><path d="M -30 -205 L 30 -205 L 20 -225 L -20 -225 Z" fill="#7a5a2a" />
    <path d="M 60 -40 Q 110 -60 100 -120" stroke="#7a5a2a" strokeWidth={10} fill="none" />
  </g>
);
export const Fireplace: React.FC<{ x: number; y: number; hi?: number; t: number }> = ({ x, y, hi = 0, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-200} y={-520} width={400} height={520} fill="#4a3a34" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + (i % 4) * 100 + (Math.floor(i / 4) % 2) * 50} y={-520 + Math.floor(i / 4) * 60} width={96} height={56} fill="#5a463e" stroke="#3a2c26" strokeWidth={4} />)}
    <rect x={-240} y={-540} width={480} height={40} rx={6} fill="#6b4630" />
    <path d="M -150 0 L -150 -280 Q 0 -360 150 -280 L 150 0 Z" fill="#120c0a" />
    {[[-80, -30, -20], [0, -50, 10], [80, -30, 25]].map(([lx, ly, r], i) => <rect key={i} x={lx - 90} y={ly - 18} width={180} height={36} rx={18} fill="#7a4a2a" transform={`rotate(${r} ${lx} ${ly})`} />)}
    {hi > 0 && <path d="M -170 10 L -170 -300 Q 0 -390 170 -300 L 170 10 Z" fill="none" stroke={AMB} strokeWidth={8} opacity={hi * (0.6 + 0.4 * Math.sin(t * 8))} />}
  </g>
);
export const Matchbox: React.FC<{ x: number; y: number; s?: number; r?: number; hi?: number; t: number }> = ({ x, y, s = 1, r = 0, hi = 0, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + 0.25 * hi)})`}>
    {hi > 0 && <circle r={90} fill="none" stroke={AMB} strokeWidth={6} opacity={hi * (0.6 + 0.4 * Math.sin(t * 8))} />}
    <rect x={-55} y={-34} width={110} height={68} rx={8} fill="#c0392b" /><rect x={-55} y={-12} width={110} height={24} fill="#f2c46b" />
    <rect x={20} y={-80} width={8} height={70} fill="#e8d2a0" /><circle cx={24} cy={-84} r={9} fill="#8a1c1c" />
  </g>
);
/* dark cabin interior: wooden walls, a window with lightning, a table; dark = how dark it is (0..1) */
export const Cabin: React.FC<{ t: number; dark?: number }> = ({ t, dark = 1 }) => {
  const fl = Math.max(0, Math.sin(t * 1.3) > 0.97 ? 1 : 0, Math.max(0, 1 - Math.abs((t % 7) - 3.2) * 5));
  return (
    <g>
      <rect width={W} height={H} fill="#3a2a22" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 108} y={0} width={104} height={1500} fill={i % 2 ? "#43302a" : "#3d2c26"} />)}
      <rect x={110} y={360} width={300} height={360} fill="#0b1026" stroke="#2a1d18" strokeWidth={18} />
      <line x1={260} y1={360} x2={260} y2={720} stroke="#2a1d18" strokeWidth={12} /><line x1={110} y1={540} x2={410} y2={540} stroke="#2a1d18" strokeWidth={12} />
      <g opacity={fl}><path d="M 300 370 L 250 470 L 290 470 L 230 600" stroke="#fff8d0" strokeWidth={8} fill="none" /></g>
      <g clipPath="url(#win24)"><Rain t={t} n={20} o={0.5} /></g>
      <defs><clipPath id="win24"><rect x={110} y={360} width={300} height={360} /></clipPath></defs>
      <rect y={1500} width={W} height={420} fill="#2a1d18" />
      <rect width={W} height={H} fill="#05060f" opacity={0.55 * dark} />
      <rect width={W} height={H} fill="#dfe6ff" opacity={0.25 * fl} />
    </g>
  );
};
/* S4: storm knocks the power out (the ceiling bulb dies); three people in the cold dark cabin, shivering; Person 1 holds ONE match */
const S_Cabin: React.FC<{ t: number }> = ({ t }) => {
  const po = wt(4, "power"), co = wt(4, "cold"), ma = wt(4, "match");
  const out = k(t, po - 0.1, po + 0.2), shiver = t > co - 0.2 ? Math.sin(t * 40) * 1.5 : 0;
  const ra: [number, number] = t > ma - 0.5 ? [-40, 60] : [-6, 8], h = handR(ra);
  const ppl = [{ x: 220, l: P1, n: 1 }, { x: 540, l: P2, n: 2 }, { x: 860, l: P3, n: 3 }];
  return (
    <g>
      <Cabin t={t} dark={out} />
      <g transform="translate(540 0)"><line x1={0} y1={0} x2={0} y2={300} stroke="#1a1a1a" strokeWidth={6} /><circle cx={0} cy={330} r={36} fill={out < 1 ? "#fff3b0" : "#555"} opacity={1 - 0.6 * out} />{out < 1 && <Glow id="bulb24" cx={0} cy={330} r={500} c="#fff3b0" o={0.5 * (1 - out)} />}</g>
      {ppl.map((p, i) => (
        <g key={i}>
          <g transform={`translate(${p.x + (i === 0 ? 0 : shiver)} 1760) scale(0.6)`}><Seeker uid={`c24${i}`} t={t} look={p.l} blink={blinkAt(t, 3 + i)} smile={0.1} brow={0.7} wide={0.3 * out} gazeX={i === 0 ? 0.3 : i === 1 ? -0.3 : -0.5} gazeY={-0.3} rArm={i === 0 ? ra : t > co - 0.2 ? [-20, 120] : [-6, 8]} lArm={t > co - 0.2 ? [-20, 120] : [-6, 8]} /></g>
          <Label x={p.x} y={1200} n={p.n} o={0.9} />
        </g>
      ))}
      {t > ma - 0.5 && <Matchbox x={220 + 0.6 * h.x} y={1760 + 0.6 * h.y - 30} s={0.8} hi={k(t, ma - 0.1, ma + 0.3)} t={t} />}
      <Tag x={540} y={560} s={pop(t, po - 0.1) * (t < co ? 1 : 0)} txt="POWER CUT!" c="#e5383b" fg="#fff" w={420} />
      {t >= co && <Tag x={540} y={560} s={pop(t, co - 0.1) * (t < ma - 0.2 ? 1 : 0)} txt="COLD + DARK" w={420} />}
      {t >= ma - 0.2 && <Tag x={540} y={560} s={pop(t, ma - 0.2)} txt="JUST 1 MATCH" w={440} />}
      {t > co && Array.from({ length: 6 }, (_, i) => { const r = rn(i + 60), d = ((t - co) * 0.7 + r()) % 1; return <circle key={i} cx={500 + r() * 120} cy={1230 - d * 120} r={10 + d * 14} fill="#cfd3e6" opacity={0.3 * (1 - d)} />; })}
    </g>
  );
};
/* S5: the three things light up (highlight rings) on their words: candle · oil lamp · fireplace */
const S_Things: React.FC<{ t: number }> = ({ t }) => {
  const ca = wt(5, "candle"), oi = wt(5, "oil"), fi = wt(5, "fireplace"), wo = wt(5, "wood");
  return (
    <g>
      <Cabin t={t} dark={0.5} />
      <Fireplace x={800} y={1500} hi={k(t, fi - 0.1, fi + 0.3)} t={t} />
      <rect x={60} y={1260} width={520} height={30} rx={10} fill="#6b4630" /><rect x={90} y={1290} width={24} height={210} fill="#5a3b22" /><rect x={520} y={1290} width={24} height={210} fill="#5a3b22" />
      <Candle x={190} y={1260} hi={k(t, ca - 0.1, ca + 0.3)} t={t} />
      <OilLamp x={420} y={1260} hi={k(t, oi - 0.1, oi + 0.3)} t={t} />
      <Tag x={200} y={900} s={pop(t, ca - 0.1)} txt="CANDLE" w={280} />
      <Tag x={440} y={780} s={pop(t, oi - 0.1)} txt="OIL LAMP" w={300} />
      <Tag x={800} y={860} s={pop(t, fi - 0.1)} txt="FIREPLACE" w={340} />
      {t > wo && <Sparkles t={t} at={wo} cx={800} cy={1460} n={8} c={AMB} />}
    </g>
  );
};
/* S6: Person 2 "CANDLE FIRST!" vs Person 3 "NO, THE FIREPLACE!" */
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const sy = wt(6, "says"), ca = wt(6, "candle"), fi = wt(6, "fireplace");
  return (
    <g>
      <Cabin t={t} dark={0.55} />
      <Fireplace x={540} y={1500} t={t} />
      <g transform="translate(170 1760) scale(0.62)"><Seeker uid="p2r24" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.7} brow={0.7} wide={0.3} gazeX={0.6} mouthOpen={t > sy - 0.2 && t < ca + 0.6 ? 0.3 : 0} rArm={t > sy - 0.3 ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={170} y={1250} n={2} o={0.9} />
      <g transform="translate(910 1760) scale(0.62)"><Seeker uid="p3r24" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.2} brow={-0.4} gazeX={-0.6} mouthOpen={t > fi - 0.8 && t < fi + 0.5 ? 0.3 : 0} lArm={t > fi - 0.8 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={910} y={1250} n={3} o={0.9} />
      {pop(t, ca - 0.1) > 0 && <g transform={`translate(330 620) scale(${pop(t, ca - 0.1)})`}><rect x={-260} y={-90} width={520} height={170} rx={50} fill="#fff" /><path d="M -80 80 L -110 150 L -30 80 Z" fill="#fff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill="#0b1026">CANDLE FIRST!</text></g>}
      {pop(t, fi - 0.3) > 0 && <g transform={`translate(740 840) scale(${pop(t, fi - 0.3)})`}><rect x={-280} y={-90} width={560} height={170} rx={50} fill="#7aa2ff" /><path d="M 60 80 L 110 150 L 120 80 Z" fill="#7aa2ff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill="#fff">THE FIREPLACE!</text></g>}
    </g>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => {
  const a = vote ? L(8).start : L(7).start;
  const sun = vote ? k(t, a, a + 2.5) : 0;
  return (
    <g>
      <Cabin t={t} dark={0.6 - 0.3 * sun} />
      <rect width={W} height={H} fill="#ffcf6a" opacity={0.08 * sun} />
      {[{ x: 200, l: P1, n: 1 }, { x: 540, l: P2, n: 2 }, { x: 880, l: P3, n: 3 }].map((p, i) => (
        <g key={i}>
          <g transform={`translate(${p.x} 1780) scale(0.5)`}><Seeker uid={`q24${i}${vote ? "v" : ""}`} t={t} look={p.l} blink={blinkAt(t, 4 + i)} gazeY={-0.5} gazeX={(1 - i) * 0.4} brow={0.5} smile={0.3} rArm={i === 0 ? [-40 - 6 * Math.sin(t * 3), 60] : [-6, 8]} /></g>
          <Label x={p.x} y={1350} n={p.n} o={0.9} />
        </g>
      ))}
    </g>
  );
};
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start, p = pop(t, a, 0.45);
  if (t < a || t > L(8).start + 0.2) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 470, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.92)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "40px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 74, fontWeight: 900, lineHeight: 1.1, marginTop: 10 }}>WHAT DOES PERSON 1 LIGHT FIRST?</div>
    <div style={{ color: "#fff", fontSize: 40, fontWeight: 700, marginTop: 18 }}>1 match · candle · oil lamp · fireplace</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(8).start;
  if (t < a - 0.1) return null;
  const opts = ["The candle", "The fireplace", "The match"];
  return <div style={{ position: "absolute", left: 90, right: 90, top: 330, fontFamily: FONT, textAlign: "center" }}>
    <div style={{ color: "#fff", fontSize: 60, fontWeight: 900, marginBottom: 24, opacity: pop(t, a) }}>COMMENT <span style={{ color: AMB }}>1 · 2 · 3</span></div>
    {opts.map((o, i) => { const p = pop(t, a + 0.25 + i * 0.25); return <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, background: "rgba(11,16,38,0.9)", border: `4px solid ${AMB}`, borderRadius: 30, padding: "18px 30px", margin: "18px 0", transform: `translateX(${(1 - p) * 600}px)`, opacity: p }}>
      <div style={{ width: 80, height: 80, borderRadius: 40, background: AMB, color: "#0b1026", fontSize: 50, fontWeight: 900, lineHeight: "80px" }}>{i + 1}</div>
      <div style={{ color: "#fff", fontSize: 60, fontWeight: 800 }}>{o}</div></div>; })}
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 700, marginTop: 20, opacity: pop(t, a + 1.2) }}>Answer drops tomorrow, at sunrise ☀️</div>
  </div>;
};
const HUD: React.FC<{ t: number }> = ({ t }) => {
  const sol = t < L(3).start;
  return <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center", fontFamily: FONT }}>
    <span style={{ background: "rgba(11,16,38,0.85)", color: AMB, border: `3px solid ${AMB}`, borderRadius: 40, padding: "12px 28px", fontWeight: 800, fontSize: 32, letterSpacing: "0.08em" }}>
      {sol ? "RIDDLE #23 · THE ANSWER" : `DAY 24 · 11:${String(40 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE CABIN · RIDDLE #24`}</span>
  </div>;
};

export const RiddleAnim1201: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Empty t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Size t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Cabin t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Things t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Argue t={t} /> },
    { a: b(6), b: b(7), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(7), b: RIDDLE1201_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1201_DUR - 0.6, RIDDLE1201_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.4} b={b(0)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={wt(1, "empty")} b={b(1)} top={260} bg="#0b1026" fg="#2ec27e" border="4px solid #2ec27e" size={42}>A HOLE IS EMPTY</Card>
      <Card font={FONT} t={t} a={wt(2, "answer")} b={b(2)} top={260} bg="#2ec27e" size={50}>THE ANSWER: NONE</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={b(4)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={42}>CLUE 1 · ONE MATCH ONLY</Card>
      <Card font={FONT} t={t} a={L(5).start + 0.2} b={b(5)} top={260} bg="#0b1026" fg="#7aa2ff" border="4px solid #7aa2ff" size={40}>CLUE 2 · CANDLE · LAMP · FIRE</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.88)" size={58} top={1580} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1201riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
