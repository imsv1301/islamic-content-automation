import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1213riddle-timing.json";
import { Seeker, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Rain, W, H } from "./AnimKit";
import { Label } from "./RiddleAnim1124";
import { Tag } from "./RiddleAnim1201";
import { P1, P2, P3, labY } from "./RiddleAnim1203";
import { Shop, Machine, Clock } from "./RiddleAnim1212";

/* Solve by Sunrise · 13 Dec 2026 · Riddle #28 solution (five minutes) + Riddle #29 "one brick weighs one kilogram plus
   half a brick: how much does one brick weigh?" (answer: two kilograms). Ordinary people with faces, Person 1/2/3. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1213_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";

const Grid: React.FC<{ t: number; a: number; lit: number }> = ({ t, a, lit }) => (
  <g>{Array.from({ length: 100 }, (_, i) => { const p = k(t, a + i * 0.008, a + 0.2 + i * 0.008); if (p <= 0) return null; const on = k(t, lit + i * 0.006, lit + 0.3 + i * 0.006); return (
    <g key={i} transform={`translate(${198 + (i % 10) * 76} ${820 + Math.floor(i / 10) * 70}) scale(${p})`}>
      <rect x={-32} y={-42} width={64} height={48} rx={8} fill="#4c5a78" stroke="#8fa0c8" strokeWidth={3} />
      {on > 0 ? <circle cy={-19} r={17 * on} fill={["#e5383b", "#2ec27e", "#7aa2ff", "#ff8fa3", "#ffd166"][i % 5]} /> : <circle cy={-20} r={11} fill={AMB} opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />}
    </g>); })}</g>
);
/* S0 recap of #28 */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const ma = wt(0, "machines"), to = wt(0, "toys"), mi = wt(0, "minutes"), hu = wt(0, "hundred");
  return (
    <g>
      <Shop t={t} />
      {t < hu - 0.3 ? <>
        {[{ x: 200, y: 1150 }, { x: 540, y: 1150 }, { x: 880, y: 1150 }, { x: 370, y: 1440 }, { x: 710, y: 1440 }].map((m, i) => <Machine key={i} x={m.x} y={m.y} s={1.05 * pop(t, 0.1 + i * 0.1)} t={t} toy={k(t, to - 0.2 + i * 0.08, to + 0.4 + i * 0.08)} i={i} />)}
        <Tag x={540} y={620} s={pop(t, ma - 0.1)} txt="5 MACHINES · 5 TOYS" w={680} />
        <Tag x={540} y={780} s={pop(t, mi - 0.2)} txt="5 MINUTES" c="#0b1026" fg="#9fb7ff" w={420} />
      </> : <>
        <Grid t={t} a={hu - 0.3} lit={999} />
        <Tag x={540} y={620} s={pop(t, hu - 0.1)} txt="100 MACHINES: HOW LONG?" w={820} />
      </>}
    </g>
  );
};
/* S1: one machine, one toy, the clock sweeps five minutes */
const S_One: React.FC<{ t: number }> = ({ t }) => {
  const fm = L(1).start, ea = wt(1, "each"), to = wt(1, "toy"), mi = wt(1, "minutes", 1);
  return (
    <g>
      <Shop t={t} />
      <Machine x={540} y={1440} s={1.85 * pop(t, ea - 0.4)} t={t} toy={k(t, to - 0.1, mi)} i={1} />
      <Clock x={540} y={580} s={1.2 * pop(t, fm + 0.1)} mins={5 * k(t, ea, mi + 0.3)} txt="5 MINUTES" />
      <Tag x={540} y={860} s={pop(t, to - 0.1)} txt="1 MACHINE = 1 TOY" c="#2ec27e" fg="#fff" w={620} />
      <Sparkles t={t} at={mi + 0.2} cx={540} cy={1400} n={12} c="#2ec27e" />
    </g>
  );
};
/* S2: a hundred machines work at once */
const S_All: React.FC<{ t: number }> = ({ t }) => {
  const hu = wt(2, "hundred"), tg = wt(2, "together"), ty = wt(2, "toys"), fi = wt(2, "five");
  return (
    <g>
      <Shop t={t} />
      <Grid t={t} a={hu - 0.3} lit={ty - 0.2} />
      <Clock x={240} y={560} s={pop(t, tg - 0.2)} mins={5 * k(t, tg, fi + 0.4)} txt="" />
      <Tag x={700} y={520} s={pop(t, hu - 0.1)} txt="100 MACHINES" w={500} />
      <Tag x={700} y={650} s={pop(t, ty - 0.1)} txt="100 TOYS" c="#0b1026" fg="#9fb7ff" w={380} />
      <Tag x={540} y={1500} s={pop(t, fi - 0.1)} txt="SAME 5 MINUTES" c="#2ec27e" fg="#fff" w={580} />
    </g>
  );
};
/* a brick (or half brick with a broken edge); origin = bottom centre */
export const Brick: React.FC<{ x: number; y: number; s?: number; half?: boolean }> = ({ x, y, s = 1, half }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {half ? <path d="M -65 0 L -65 -100 L 58 -100 L 40 -76 L 66 -54 L 44 -30 L 62 0 Z" fill="#b5523b" stroke="#7c3324" strokeWidth={7} strokeLinejoin="round" />
      : <rect x={-130} y={-100} width={260} height={100} rx={10} fill="#b5523b" stroke="#7c3324" strokeWidth={7} />}
    {(half ? [-30] : [-70, 0, 70]).map((dx) => <rect key={dx} x={dx - 20} y={-70} width={40} height={40} rx={20} fill="#7c3324" />)}
  </g>
);
export const Weight: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-118} r={24} fill="none" stroke="#4a4f5a" strokeWidth={14} /><path d="M -62 0 L -44 -100 L 44 -100 L 62 0 Z" fill="#6c7280" stroke="#4a4f5a" strokeWidth={6} /><text y={-32} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#fff">1 kg</text></g>
);
export const Yard: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="yd29" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0b1026" /><stop offset="100%" stopColor="#33201a" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#yd29)" />
    <circle cx={900} cy={420} r={70} fill="#e8e4d2" opacity={0.9} />
    {Array.from({ length: 7 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}-${c}`} x={c * 140 - (r % 2) * 70} y={1080 + r * 62} width={132} height={54} rx={6} fill={r % 2 ? "#5a2c22" : "#62301f"} opacity={0.75} />))}
    <rect y={1514} width={W} height={406} fill="#241812" />
    <g transform="translate(120 1514)"><rect x={-8} y={-760} width={16} height={760} fill="#3a2b20" /><circle cy={-772} r={26} fill="#ffe2a0" opacity={flick(t, 3)} /><Glow id="yl29" cx={0} cy={-772} r={520} c="#ffb547" o={0.45} /></g>
    <Brick x={930} y={1514} s={0.8} /><Brick x={900} y={1434} s={0.8} /><Brick x={990} y={1354} s={0.8} half />
    <Rain t={t} n={26} o={0.18} />
  </g>
);
const S_Title: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start, p = pop(t, a + 0.2, 0.5);
  return (
    <g>
      <Yard t={t} />
      <Brick x={540} y={1500} s={1.8 * pop(t, a)} />
      <g transform={`translate(540 640) scale(${p})`}>
        <text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd3e6" letterSpacing={10}>NEW PUZZLE</text>
        <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#29</text>
      </g>
    </g>
  );
};
/* S4: the sign builds up word by word while Person 1 reads it */
const S_Sign: React.FC<{ t: number }> = ({ t }) => {
  const we = wt(4, "weighs"), kg = wt(4, "kilogram"), ha = wt(4, "half"), sg = wt(4, "sign");
  return (
    <g>
      <Yard t={t} />
      <g transform={`translate(540 720) scale(${pop(t, sg - 0.3)})`}>
        <rect x={-460} y={-260} width={920} height={500} rx={36} fill="#f4efe2" stroke={AMB} strokeWidth={12} />
        <text y={-170} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#7c3324" letterSpacing={6}>BUILDER'S YARD</text>
        <Brick x={-285} y={90} s={0.95} />
        {pop(t, we - 0.1) > 0 && <text x={-110} y={75} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={100 * pop(t, we - 0.1)} fill="#0b1026">=</text>}
        {pop(t, kg - 0.1) > 0 && <Weight x={40} y={100} s={1.1 * pop(t, kg - 0.1)} />}
        {pop(t, ha - 0.3) > 0 && <text x={175} y={72} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={100 * pop(t, ha - 0.3)} fill="#0b1026">+</text>}
        {pop(t, ha - 0.1) > 0 && <Brick x={320} y={90} s={pop(t, ha - 0.1)} half />}
        <text x={320} y={160} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#0b1026" opacity={k(t, ha, ha + 0.3)}>½ brick</text>
      </g>
      <g transform="translate(360 1850) scale(0.68)"><Seeker uid="p1r29" t={t} look={P1} blink={blinkAt(t, 1)} brow={0.6} smile={0.3} gazeY={-0.8} gazeX={0.3} rArm={[-6, 8]} lArm={t > ha ? [-20, 140] : [-6, 8]} /></g>
      <Label x={360} y={labY(1850, 0.68)} n={1} o={0.9} />
    </g>
  );
};
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const sy = wt(5, "says"), on = wt(5, "one"), th = wt(5, "three"), no = wt(5, "no"), wa = wt(5, "way");
  return (
    <g>
      <Yard t={t} />
      <Brick x={540} y={1514} s={1.1} />
      <g transform="translate(200 1830) scale(0.62)"><Seeker uid="p2r29" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.8} brow={0.6} wide={0.3} gazeX={0.6} mouthOpen={t > sy - 0.2 && t < th - 0.2 ? 0.25 + 0.15 * Math.sin(t * 14) : 0} rArm={t > on - 0.4 ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={200} y={labY(1830, 0.62)} n={2} o={0.9} />
      <g transform="translate(880 1830) scale(0.62)"><Seeker uid="p3r29" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.2} brow={-0.5} gazeX={-0.6} mouthOpen={t > no - 0.2 && t < wa + 0.6 ? 0.35 : 0} lArm={t > no - 0.3 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={880} y={labY(1830, 0.62)} n={3} o={0.9} />
      {pop(t, on - 0.1) > 0 && <g transform={`translate(380 560) scale(${pop(t, on - 0.1)})`}><rect x={-260} y={-90} width={520} height={170} rx={50} fill="#fff" /><path d="M -130 80 L -180 150 L -80 80 Z" fill="#fff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill="#0b1026">1½ KILOS!</text></g>}
      {pop(t, no - 0.1) > 0 && <g transform={`translate(760 800) scale(${pop(t, no - 0.1)})`}><rect x={-220} y={-90} width={440} height={170} rx={50} fill="#7aa2ff" /><path d="M 60 80 L 110 150 L 130 80 Z" fill="#7aa2ff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#fff">NO WAY!</text></g>}
    </g>
  );
};
/* a perfectly level scale: brick on one side, 1 kg + half brick on the other (does not give the answer away) */
export const Balance: React.FC<{ t: number; y: number; s: number }> = ({ t, y, s }) => {
  const tilt = 1.2 * Math.sin(t * 2);
  return (
    <g transform={`translate(540 ${y}) scale(${s})`}>
      <path d="M -150 0 L 150 0 L 90 -50 L -90 -50 Z" fill="#8a6420" />
      <rect x={-16} y={-560} width={32} height={520} fill="#b88a2e" />
      <g transform={`translate(0 -560) rotate(${tilt})`}>
        <rect x={-350} y={-12} width={700} height={24} rx={12} fill="#f2c46b" />
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 330} 0) rotate(${-tilt})`}>
          <line x1={-120} y1={0} x2={-100} y2={300} stroke="#b88a2e" strokeWidth={5} /><line x1={120} y1={0} x2={100} y2={300} stroke="#b88a2e" strokeWidth={5} />
          <path d="M -150 300 L 150 300 Q 130 360 0 360 Q -130 360 -150 300 Z" fill="#b88a2e" />
          {d < 0 ? <Brick x={0} y={300} s={0.95} /> : <><Weight x={-52} y={300} /><Brick x={72} y={300} s={0.85} half /></>}
        </g>)}
        <circle r={30} fill="#8a6420" />
      </g>
    </g>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => (
  <g>
    <Yard t={t} />
    <rect x={300} y={1325} width={480} height={34} rx={10} fill="#6e452c" /><rect x={340} y={1355} width={30} height={160} fill="#553321" /><rect x={710} y={1355} width={30} height={160} fill="#553321" />
    <Balance t={t} y={1330} s={vote ? 0.74 : 0.88} />
    <g transform="translate(900 1590) scale(0.4)"><Seeker uid={`q29${vote ? "v" : ""}`} t={t} look={P1} blink={blinkAt(t, 4)} gazeY={-0.5} gazeX={-0.5} brow={0.6} smile={0.3} rArm={[-6, 8]} lArm={[-40 - 6 * Math.sin(t * 3), 60]} /></g>
    <Label x={900} y={labY(1590, 0.4)} n={1} o={0.9} />
  </g>
);
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, p = pop(t, a, 0.45);
  if (t < a || t > L(7).start - 0.1) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 300, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.94)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "34px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 66, fontWeight: 900, lineHeight: 1.12, marginTop: 10 }}>HOW MUCH DOES ONE BRICK WEIGH?</div>
    <div style={{ color: "#fff", fontSize: 38, fontWeight: 700, marginTop: 16 }}>1 brick = 1 kg + ½ brick</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  if (t < a - 0.1) return null;
  const opts = ["1½ kg", "2 kg", "3 kg"];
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
      {sol ? "RIDDLE #28 · THE ANSWER" : `DAY 29 · 11:${String(42 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE YARD · RIDDLE #29`}</span>
  </div>;
};

export const RiddleAnim1213: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_One t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_All t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Sign t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Argue t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(6), b: RIDDLE1213_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1213_DUR - 0.6, RIDDLE1213_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.3} b={wt(0, "hundred") - 0.5} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={L(1).start} b={b(1)} top={260} bg="#2ec27e" size={50}>THE ANSWER: 5 MINUTES</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={b(4)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={40}>THE CLUE IS ON THE SIGN</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.9)" size={56} top={1590} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1213riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
