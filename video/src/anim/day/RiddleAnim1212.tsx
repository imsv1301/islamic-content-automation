import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1212riddle-timing.json";
import { Seeker, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Rain, W, H, rn } from "./AnimKit";
import { Label } from "./RiddleAnim1124";
import { Tag } from "./RiddleAnim1201";
import { P1, P2, P3, labY } from "./RiddleAnim1203";
import { Apple, Bowl, Kitchen } from "./RiddleAnim1211";

/* Solve by Sunrise · 12 Dec 2026 · Riddle #27 solution (two: Person 1 took two apples) + Riddle #28 "five machines make
   five toys in five minutes: how long do one hundred machines need for one hundred toys?" (answer: five minutes).
   Mystery palette (night, amber, rain). Ordinary people with faces, named only Person 1/2/3. No salam. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1212_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";

/* Person 1 with one apple in each hand, grow = apple pop-in */
const Holder: React.FC<{ t: number; grow: number; uid: string; smile?: number }> = ({ t, grow, uid, smile = 0.6 }) => (
  <g>
    <g transform="translate(540 1810) scale(0.75)"><Seeker uid={uid} t={t} look={P1} blink={blinkAt(t, 1)} smile={smile} brow={0.4} gazeY={0.2} lArm={[-20, -80]} rArm={[-20, -80]} /></g>
    {grow > 0 && [-282, 282].map((dx, i) => <Apple key={i} x={540 + dx} y={1400 + 5 * Math.sin(t * 2.4 + i)} s={0.85 * grow} />)}
    <Label x={540} y={labY(1810, 0.75)} n={1} o={0.9} />
  </g>
);
/* S0: recap: three apples in the bowl, two lift out; a "?" */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const ta = wt(0, "took"), tw = wt(0, "two"), ho = wt(0, "how");
  const up = k(t, ta, tw + 0.5);
  return (
    <g>
      <Kitchen t={t} />
      <Bowl x={540} y={1330} s={0.9} />
      {[-110, 0, 110].map((x, i) => <Apple key={i} x={540 + x} y={1255 - (i > 0 ? 330 * up + 10 * Math.sin(t * 3 + i) * up : 0)} s={0.9 * pop(t, 0.15 + i * 0.2)} r={i > 0 ? 18 * up : 0} />)}
      {pop(t, ho - 0.1) > 0 && <text x={260} y={900 - 10 * Math.sin(t * 3)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={230 * pop(t, ho - 0.1)} fill="#fff">?</text>}
    </g>
  );
};
/* S1: "Two!": the two apples are in Person 1's hands */
const S_Two: React.FC<{ t: number }> = ({ t }) => {
  const two = wt(1, "two"), ha = wt(1, "hands");
  return (
    <g>
      <Kitchen t={t} />
      <Bowl x={540} y={900} s={0.55} />
      <Apple x={540} y={855} s={0.55} />
      <Holder t={t} uid="r12two" grow={pop(t, two - 0.1)} smile={0.9} />
      <Tag x={540} y={620} s={pop(t, two - 0.1)} txt="TWO!" c="#2ec27e" fg="#fff" w={320} />
      <Sparkles t={t} at={ha} cx={260} cy={1400} n={10} c="#2ec27e" />
      <Sparkles t={t} at={ha} cx={820} cy={1400} n={10} c="#2ec27e" />
    </g>
  );
};
/* S2: "one apple is only what stayed behind": the bowl with one, crossed-out "1", THE TRAP */
const S_Trap: React.FC<{ t: number }> = ({ t }) => {
  const on = wt(2, "one"), be = wt(2, "behind"), tr = wt(2, "trap");
  return (
    <g>
      <Kitchen t={t} />
      <Bowl x={540} y={1330} s={0.9} />
      <Apple x={540} y={1255} s={0.9 + 0.06 * Math.sin(t * 6) * k(t, on, be)} />
      <g transform={`translate(540 740) scale(${pop(t, on - 0.1)})`}><circle r={110} fill="#0b1026" stroke="#e5383b" strokeWidth={8} /><text y={45} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={130} fill="#e5383b">1</text><line x1={-95} y1={70} x2={95} y2={-70} stroke="#e5383b" strokeWidth={18} strokeLinecap="round" opacity={k(t, tr - 0.25, tr + 0.1)} /></g>
      <Tag x={540} y={930} s={pop(t, be - 0.1)} txt="LEFT BEHIND" w={440} />
      <Tag x={540} y={1060} s={pop(t, tr - 0.1)} txt="THE TRAP" c="#e5383b" fg="#fff" w={360} />
    </g>
  );
};
/* night toy workshop: pegboard, rainy window, swinging lamp, floor */
export const Shop: React.FC<{ t: number }> = ({ t }) => {
  const sw = 5 * Math.sin(t * 1.3);
  return (
    <g>
      <defs><linearGradient id="ws28" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0f1426" /><stop offset="100%" stopColor="#2e1e16" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#ws28)" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={90 + (i % 8) * 130} cy={840 + Math.floor(i / 8) * 90} r={6} fill="#000" opacity={0.35} />)}
      <rect x={740} y={340} width={260} height={300} rx={16} fill="#1a2440" stroke="#4a3626" strokeWidth={14} />
      <g opacity={0.6}>{Array.from({ length: 14 }, (_, i) => { const r = rn(i + 440), y = ((r() * 300 + t * 600) % 300); return <line key={i} x1={750 + r() * 240} y1={340 + y} x2={744 + r() * 240} y2={360 + y} stroke="#9fb7ff" strokeWidth={2} />; })}</g>
      <rect y={1480} width={W} height={440} fill="#231610" />
      <g transform={`translate(440 0) rotate(${sw})`}>
        <line x1={0} y1={0} x2={0} y2={300} stroke="#5a3b22" strokeWidth={5} />
        <path d="M -60 300 L 60 300 L 34 360 L -34 360 Z" fill="#7a5a3a" />
        <circle cy={372} r={18} fill="#ffe2a0" opacity={flick(t, 4)} />
        <Glow id="lp28" cx={0} cy={380} r={700} c="#ffb547" o={0.4} />
      </g>
    </g>
  );
};
/* one toy machine with a turning cog, a piston and a toy that rides out; origin = bottom centre (200 wide) */
export const Machine: React.FC<{ x: number; y: number; s?: number; t: number; toy: number; i: number }> = ({ x, y, s = 1, t, toy, i }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-95} y={-200} width={190} height={200} rx={24} fill="#4c5a78" stroke="#8fa0c8" strokeWidth={6} />
    <rect x={-20} y={-258 + 14 * Math.sin(t * 8 + i)} width={40} height={70} rx={8} fill="#8fa0c8" />
    <g transform={`translate(0 -130) rotate(${t * 140 + i * 30})`}><circle r={38} fill={AMB} />{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={-9} y={-54} width={18} height={24} rx={4} fill={AMB} transform={`rotate(${j * 60})`} />)}<circle r={13} fill="#0b1026" /></g>
    <rect x={-58} y={-70} width={116} height={70} rx={10} fill="#141a2e" />
    {toy > 0 && <g transform={`translate(0 ${-8 + 60 * toy}) scale(${Math.min(1, toy * 1.4)})`}><circle cy={-44} r={24} fill={["#e5383b", "#2ec27e", "#7aa2ff", "#ff8fa3", "#ffd166"][i % 5]} /><circle cx={-18} cy={-62} r={10} fill={["#e5383b", "#2ec27e", "#7aa2ff", "#ff8fa3", "#ffd166"][i % 5]} /><circle cx={18} cy={-62} r={10} fill={["#e5383b", "#2ec27e", "#7aa2ff", "#ff8fa3", "#ffd166"][i % 5]} /><circle cx={-8} cy={-48} r={4} fill="#0b1026" /><circle cx={8} cy={-48} r={4} fill="#0b1026" /><rect x={-20} y={-24} width={40} height={24} rx={12} fill={["#e5383b", "#2ec27e", "#7aa2ff", "#ff8fa3", "#ffd166"][i % 5]} /></g>}
  </g>
);
const FIVE = [{ x: 200, y: 1150 }, { x: 540, y: 1150 }, { x: 880, y: 1150 }, { x: 370, y: 1440 }, { x: 710, y: 1440 }];
export const Clock: React.FC<{ x: number; y: number; s: number; mins: number; txt: string }> = ({ x, y, s, mins, txt }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={105} fill="#f4efe2" stroke={AMB} strokeWidth={10} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-88} x2={0} y2={-74} stroke="#0b1026" strokeWidth={6} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-76} stroke="#e5383b" strokeWidth={10} strokeLinecap="round" transform={`rotate(${mins * 6})`} />
    <circle r={10} fill="#0b1026" />
    <text y={170} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#fff">{txt}</text>
  </g>
);
const S_Title: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start, p = pop(t, a + 0.2, 0.5);
  return (
    <g>
      <Shop t={t} />
      <Machine x={540} y={1440} s={1.6} t={t} toy={0} i={1} />
      <g transform={`translate(540 640) scale(${p})`}>
        <text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd3e6" letterSpacing={10}>NEW PUZZLE</text>
        <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#28</text>
      </g>
    </g>
  );
};
/* S4: five machines appear on "five machines", toys ride out on "toys", the clock sweeps to 5 on "five minutes" */
const S_Five: React.FC<{ t: number }> = ({ t }) => {
  const ma = wt(4, "machines"), to = wt(4, "toys"), mi = wt(4, "minutes"), same = wt(4, "same");
  const sweep = k(t, to, mi + 0.6);
  return (
    <g>
      <Shop t={t} />
      {FIVE.map((m, i) => pop(t, ma - 0.5 + i * 0.14) <= 0 ? null : <Machine key={i} x={m.x} y={m.y} s={1.05 * pop(t, ma - 0.5 + i * 0.14)} t={t} toy={k(t, to - 0.1 + i * 0.1, to + 0.5 + i * 0.1)} i={i} />)}
      <Clock x={540} y={560} s={pop(t, mi - 1.0)} mins={5 * sweep} txt="5 MINUTES" />
      <Tag x={270} y={830} s={pop(t, ma - 0.1)} txt="5 MACHINES" w={400} />
      <Tag x={830} y={830} s={pop(t, to - 0.1)} txt="5 TOYS" c="#0b1026" fg="#9fb7ff" w={300} />
      <Tag x={540} y={1550} s={pop(t, same - 0.2)} txt="SAME SPEED" c="#2ec27e" fg="#fff" w={420} />
    </g>
  );
};
/* S5: Person 2 "100 MINUTES!" vs Person 3 "NO WAY!" */
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const sy = wt(5, "says"), hu = wt(5, "hundred"), th = wt(5, "three"), no = wt(5, "no"), wa = wt(5, "way");
  return (
    <g>
      <Shop t={t} />
      {[0, 1, 2].map((i) => <Machine key={i} x={300 + i * 240} y={1180} s={0.7} t={t} toy={0} i={i} />)}
      <g transform="translate(200 1830) scale(0.62)"><Seeker uid="p2r28" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.8} brow={0.6} wide={0.3} gazeX={0.6} mouthOpen={t > sy - 0.2 && t < th - 0.2 ? 0.25 + 0.15 * Math.sin(t * 14) : 0} rArm={t > hu - 0.4 ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={200} y={labY(1830, 0.62)} n={2} o={0.9} />
      <g transform="translate(880 1830) scale(0.62)"><Seeker uid="p3r28" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.2} brow={-0.5} gazeX={-0.6} mouthOpen={t > no - 0.2 && t < wa + 0.6 ? 0.35 : 0} lArm={t > no - 0.3 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={880} y={labY(1830, 0.62)} n={3} o={0.9} />
      {pop(t, hu - 0.1) > 0 && <g transform={`translate(380 560) scale(${pop(t, hu - 0.1)})`}><rect x={-300} y={-90} width={600} height={170} rx={50} fill="#fff" /><path d="M -130 80 L -180 150 L -80 80 Z" fill="#fff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#0b1026">100 MINUTES!</text></g>}
      {pop(t, no - 0.1) > 0 && <g transform={`translate(760 800) scale(${pop(t, no - 0.1)})`}><rect x={-220} y={-90} width={440} height={170} rx={50} fill="#7aa2ff" /><path d="M 60 80 L 110 150 L 130 80 Z" fill="#7aa2ff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#fff">NO WAY!</text></g>}
    </g>
  );
};
/* S6/S7: a hundred little machines fill the wall; question card, then vote */
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => {
  const a = L(6).start;
  const sun = vote ? k(t, L(7).start, L(7).start + 2.5) : 0;
  return (
    <g>
      <Shop t={t} />
      <rect width={W} height={H} fill="#ffcf6a" opacity={0.1 * sun} />
      {Array.from({ length: 100 }, (_, i) => { const p = k(t, a + i * 0.012, a + 0.2 + i * 0.012); return p <= 0 ? null : <g key={i} transform={`translate(${300 + (i % 10) * 76} ${920 + Math.floor(i / 10) * 70}) scale(${p})`}><rect x={-32} y={-42} width={64} height={48} rx={8} fill="#4c5a78" stroke="#8fa0c8" strokeWidth={3} /><circle cy={-20} r={11} fill={AMB} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} /></g>; })}
      <g transform="translate(120 1575) scale(0.42)"><Seeker uid={`q28${vote ? "v" : ""}`} t={t} look={P1} blink={blinkAt(t, 4)} gazeY={-0.5} gazeX={0.5} brow={0.6} smile={0.3} rArm={[-40 - 6 * Math.sin(t * 3), 60]} lArm={[-6, 8]} /></g>
      <Label x={120} y={labY(1575, 0.42)} n={1} o={0.9} />
      <Rain t={t} n={8} o={0.08} />
    </g>
  );
};
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, p = pop(t, a, 0.45);
  if (t < a || t > L(7).start + 0.2) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 300, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.94)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "34px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 66, fontWeight: 900, lineHeight: 1.12, marginTop: 10 }}>100 MACHINES, 100 TOYS: HOW LONG?</div>
    <div style={{ color: "#fff", fontSize: 38, fontWeight: 700, marginTop: 16 }}>5 machines · 5 toys · 5 minutes</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  if (t < a - 0.1) return null;
  const opts = ["100 minutes", "5 minutes", "1 minute"];
  return <div style={{ position: "absolute", left: 90, right: 90, top: 250, fontFamily: FONT, textAlign: "center" }}>
    <div style={{ color: "#fff", fontSize: 60, fontWeight: 900, marginBottom: 14, opacity: pop(t, a), textShadow: "0 4px 16px #000" }}>COMMENT <span style={{ color: AMB }}>1 · 2 · 3</span></div>
    {opts.map((o, i) => { const p = pop(t, a + 0.25 + i * 0.25); return <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, background: "rgba(11,16,38,0.95)", border: `4px solid ${AMB}`, borderRadius: 30, padding: "16px 30px", margin: "16px 0", transform: `translateX(${(1 - p) * 600}px)`, opacity: p }}>
      <div style={{ width: 80, height: 80, borderRadius: 40, background: AMB, color: "#0b1026", fontSize: 50, fontWeight: 900, lineHeight: "80px" }}>{i + 1}</div>
      <div style={{ color: "#fff", fontSize: 60, fontWeight: 800 }}>{o}</div></div>; })}
  </div>;
};
const HUD: React.FC<{ t: number }> = ({ t }) => {
  const sol = t < L(3).start;
  return <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center", fontFamily: FONT }}>
    <span style={{ background: "rgba(11,16,38,0.85)", color: AMB, border: `3px solid ${AMB}`, borderRadius: 40, padding: "12px 28px", fontWeight: 800, fontSize: 32, letterSpacing: "0.08em" }}>
      {sol ? "RIDDLE #27 · THE ANSWER" : `DAY 28 · 11:${String(40 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE WORKSHOP · RIDDLE #28`}</span>
  </div>;
};

export const RiddleAnim1212: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Two t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Trap t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Five t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Argue t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(6), b: RIDDLE1212_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1212_DUR - 0.6, RIDDLE1212_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.4} b={b(0)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={wt(1, "two")} b={b(1)} top={260} bg="#2ec27e" size={50}>THE ANSWER: TWO</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={wt(4, "all")} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={38}>CLUE 1 · 5 MACHINES · 5 TOYS · 5 MIN</Card>
      <Card font={FONT} t={t} a={wt(4, "all")} b={b(4)} top={260} bg="#0b1026" fg="#7aa2ff" border="4px solid #7aa2ff" size={42}>CLUE 2 · ALL THE SAME SPEED</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.9)" size={56} top={1590} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1212riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
