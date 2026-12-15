import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1214riddle-timing.json";
import { Seeker, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, W, H, rn } from "./AnimKit";
import { Label } from "./RiddleAnim1124";
import { Tag } from "./RiddleAnim1201";
import { P1, P2, P3, labY } from "./RiddleAnim1203";
import { Brick, Weight, Yard, Balance } from "./RiddleAnim1213";

/* Solve by Sunrise · 14 Dec 2026 · Riddle #29 solution (two kilograms) + Riddle #30 "a floating boat with a ladder on its
   side, five steps above the water; the sea rises by two steps: how many steps are above the water now?" (answer: five,
   the boat floats up with the tide). Ordinary people with faces, Person 1/2/3. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1214_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";

/* S0 recap: the level scale from yesterday */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const br = wt(0, "brick"), kg = wt(0, "kilogram"), ha = wt(0, "half"), so = wt(0, "so");
  return (
    <g>
      <Yard t={t} />
      <Balance t={t} y={1500} s={0.95 * pop(t, 0.1)} />
      <Tag x={540} y={620} s={pop(t, br - 0.2)} txt="1 BRICK =" w={480} />
      <Tag x={540} y={750} s={pop(t, kg - 0.2)} txt="1 KG + ½ BRICK" w={620} c="#f4efe2" fg="#7c3324" />
      <Tag x={540} y={880} s={pop(t, so - 0.1)} txt="WHOLE BRICK = ?" w={660} />
      <Sparkles t={t} at={ha} cx={720} cy={1050} n={8} c={AMB} />
    </g>
  );
};
/* S1: two kilograms, stamped on the whole brick */
const S_Two: React.FC<{ t: number }> = ({ t }) => {
  const a = L(1).start;
  return (
    <g>
      <Yard t={t} />
      <Brick x={540} y={1300} s={2.6 * pop(t, a - 0.1)} />
      <g transform={`translate(540 800) scale(${pop(t, a + 0.15, 0.45)}) rotate(-6)`}><rect x={-300} y={-140} width={600} height={260} rx={44} fill="#2ec27e" stroke="#fff" strokeWidth={10} /><text y={55} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill="#fff">2 KG</text></g>
      <Sparkles t={t} at={a + 0.2} cx={540} cy={820} n={18} c="#2ec27e" />
      <g transform="translate(200 1860) scale(0.55)"><Seeker uid="p1r30a" t={t} look={P1} blink={blinkAt(t, 1)} smile={1} brow={0.6} gazeX={0.7} gazeY={-0.6} rArm={[-150, -20 + 15 * Math.sin(t * 9)]} lArm={[-6, 8]} /></g>
    </g>
  );
};
/* S2: the brick splits in two; the 1 kg weight drops into the other half; 1 + 1 = 2 */
const S_Why: React.FC<{ t: number }> = ({ t }) => {
  const ot = wt(2, "other"), ha = wt(2, "half", 1), wh = wt(2, "whole"), tw = wt(2, "two");
  const sp = k(t, L(2).start + 0.2, L(2).start + 0.8), fly = k(t, L(2).start + 0.3, ot);
  return (
    <g>
      <Yard t={t} />
      <g transform={`translate(${-60 * sp} 0) translate(360 1250) scale(-2 2)`}><Brick x={0} y={0} half /></g>
      <g transform={`translate(${60 * sp + 720} ${interp(fly, [0, 1], [700, 1250])}) scale(${fly < 1 ? 1.5 : 1})`}>
        {fly < 1 ? <Weight x={0} y={0} s={1.3} /> : <g transform="scale(2)"><Brick x={0} y={0} half /></g>}
      </g>
      <Tag x={270} y={880} s={pop(t, L(2).start + 0.5)} txt="½ BRICK" w={360} />
      <Tag x={780} y={880} s={pop(t, ot - 0.1)} txt="= 1 KG" w={320} c="#f4efe2" fg="#7c3324" />
      <Tag x={270} y={1380} s={pop(t, ha - 0.1)} txt="1 KG" w={260} c="#2ec27e" fg="#fff" />
      <Tag x={780} y={1380} s={pop(t, ha + 0.1)} txt="1 KG" w={260} c="#2ec27e" fg="#fff" />
      <Tag x={540} y={640} s={pop(t, Math.max(wh, tw - 0.6) - 0.1)} txt="1 KG + 1 KG = 2 KG" w={760} />
      <Sparkles t={t} at={tw} cx={540} cy={640} n={14} c={AMB} />
      <Sparkles t={t} at={ot} cx={780} cy={1200} n={10} c={AMB} />
    </g>
  );
};
/* night harbour */
export const Sea: React.FC<{ t: number; level: number }> = ({ t, level }) => (
  <g>
    <path d={`M -20 ${level} ${Array.from({ length: 12 }, (_, i) => `Q ${i * 100 + 50 - 20} ${level + 14 * Math.sin(t * 2.4 + i)} ${(i + 1) * 100 - 20} ${level}`).join(" ")} L 1120 1940 L -20 1940 Z`} fill="#14456b" opacity={0.95} />
    {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 41), x = (r() * W + t * 40) % W, y = level + 60 + r() * 500; return <path key={i} d={`M ${x} ${y} q 30 -12 60 0`} stroke="#8fc7f2" strokeWidth={5} fill="none" opacity={0.45} />; })}
  </g>
);
export const Harbour: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="hb30" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0b1026" /><stop offset="100%" stopColor="#2a2a55" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#hb30)" />
    <circle cx={880} cy={440} r={78} fill="#e8e4d2" />
    <Glow id="mn30" cx={880} cy={440} r={360} c="#cfd8ff" o={0.35} />
    {Array.from({ length: 30 }, (_, i) => { const r = rn(i + 900); return <circle key={i} cx={r() * W} cy={200 + r() * 700} r={2 + r() * 3} fill="#fff" opacity={0.4 + 0.4 * flick(t, i)} />; })}
    <path d="M 0 1180 L 120 1120 L 300 1170 L 420 1130 L 560 1180 L 1080 1150 L 1080 1400 L 0 1400 Z" fill="#171a33" />
  </g>
);
/* the floating boat with its ladder; waterline sits at y = 0; five rungs above it, two under it */
export const Boat: React.FC<{ t: number; x: number; y: number; s?: number; lit?: number; person?: React.ReactNode; covered?: boolean }> = ({ t, x, y, s = 1, lit = 0, person, covered }) => (
  <g transform={`translate(${x} ${y + 8 * Math.sin(t * 1.8)}) scale(${s}) rotate(${0.8 * Math.sin(t * 1.3)})`}>
    {person}
    <path d="M -420 -330 L 420 -330 Q 390 -40 260 90 L -260 90 Q -390 -40 -420 -330 Z" fill="#8a4b2a" stroke="#5a2c16" strokeWidth={12} />
    <rect x={-440} y={-355} width={880} height={38} rx={18} fill="#c0763a" />
    {[-250, -160, -70].map((yy) => <path key={yy} d={`M ${-390 - (yy + 160) * 0.1} ${yy} L ${390 + (yy + 160) * 0.1} ${yy}`} stroke="#6e3b1f" strokeWidth={6} />)}
    <line x1={100} y1={-340} x2={100} y2={130} stroke="#f2d9a0" strokeWidth={14} /><line x1={240} y1={-340} x2={240} y2={130} stroke="#f2d9a0" strokeWidth={14} />
    {[-300, -240, -180, -120, -60, 40, 100].map((yy, i) => <g key={yy}><line x1={100} y1={yy} x2={240} y2={yy} stroke={i < lit ? "#ffd166" : "#f2d9a0"} strokeWidth={i < lit ? 20 : 14} />
      {i < lit && <text x={290} y={yy + 18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#fff" stroke="#0b1026" strokeWidth={9} paintOrder="stroke">{i + 1}</text>}</g>)}
    {/* after the tide the ladder is covered, so the steps can't be counted off the screen */}
    {covered && <g><rect x={62} y={-372} width={216} height={520} rx={26} fill="#27345e" stroke={AMB} strokeWidth={10} /><text x={170} y={-135} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150} fill={AMB}>?</text></g>}
  </g>
);
const S_Title: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start, p = pop(t, a + 0.2, 0.5);
  return (
    <g>
      <Harbour t={t} />
      <Boat t={t} x={540} y={1420} s={0.85 * pop(t, a)} />
      <Sea t={t} level={1420} />
      <g transform={`translate(540 560) scale(${p})`}>
        <text y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd3e6" letterSpacing={10}>NEW PUZZLE</text>
        <text y={140} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#30</text>
      </g>
    </g>
  );
};
const S_Boat: React.FC<{ t: number }> = ({ t }) => {
  const bo = wt(4, "boat"), fi = wt(4, "five"), wa = wt(4, "water");
  const lit = Math.floor(k(t, fi, wa + 0.2) * 5 + 0.001);
  return (
    <g>
      <Harbour t={t} />
      <Boat t={t} x={interp(k(t, L(4).start, bo + 0.4), [0, 1], [760, 540])} y={1430} s={0.95} lit={t < fi ? 0 : Math.max(1, lit)}
        person={<g transform="translate(-200 -200) scale(0.52)"><Seeker uid="p1r30b" t={t} look={P1} blink={blinkAt(t, 2)} smile={0.7} brow={0.4} gazeX={0.7} gazeY={0.3} rArm={[-30, 100]} lArm={t > fi ? [-60, 40] : [-6, 8]} /></g>} />
      <Sea t={t} level={1430} />
      <Label x={335} y={760} n={1} o={0.95} />
      <Tag x={700} y={620} s={pop(t, fi - 0.1)} txt="5 STEPS DRY" w={520} />
    </g>
  );
};
/* the tide, shown on a harbour post only (the boat is not shown, so nothing is given away) */
const S_Tide: React.FC<{ t: number }> = ({ t }) => {
  const ti = wt(5, "tide"), ri = wt(5, "rises"), tw = wt(5, "two");
  const up = k(t, ri - 0.1, tw + 0.6), level = interp(up, [0, 1], [1420, 1180]);
  return (
    <g>
      <Harbour t={t} />
      <rect x={470} y={760} width={140} height={1180} rx={20} fill="#6e452c" />
      {[1420, 1300, 1180].map((y, i) => <g key={y}><line x1={450} y1={y} x2={630} y2={y} stroke="#f2d9a0" strokeWidth={10} strokeDasharray="24 14" /><text x={730} y={y + 16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#fff">{["NOW", "+1", "+2"][i]}</text></g>)}
      <Sea t={t} level={level} />
      <Tag x={540} y={560} s={pop(t, ti - 0.1)} txt="HIGH TIDE" w={440} />
      <Tag x={540} y={690} s={pop(t, tw - 0.2)} txt="SEA +2 STEPS ↑" w={660} c="#f4efe2" fg="#14456b" />
    </g>
  );
};
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const on = wt(6, "now"), th = wt(6, "dry"), no = wt(6, "no"), wa = wt(6, "way");
  return (
    <g>
      <Harbour t={t} />
      <rect y={1500} width={W} height={420} fill="#4a3020" />{[1580, 1680, 1780].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#331f14" strokeWidth={8} />)}
      <g transform="translate(250 1830) scale(0.68)"><Seeker uid="p2r30" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.8} brow={0.6} wide={0.3} gazeX={0.6} mouthOpen={t > on - 0.3 && t < th + 0.3 ? 0.25 + 0.15 * Math.sin(t * 14) : 0} rArm={t > on - 0.4 ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={250} y={labY(1830, 0.68)} n={2} o={0.9} />
      <g transform="translate(830 1830) scale(0.68)"><Seeker uid="p3r30" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.2} brow={-0.5} gazeX={-0.6} mouthOpen={t > no - 0.2 && t < wa + 0.6 ? 0.35 : 0} lArm={t > no - 0.3 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={830} y={labY(1830, 0.68)} n={3} o={0.9} />
      {pop(t, th - 0.4) > 0 && <g transform={`translate(380 520) scale(${pop(t, th - 0.4)})`}><rect x={-280} y={-90} width={560} height={170} rx={50} fill="#fff" /><path d="M -130 80 L -180 150 L -80 80 Z" fill="#fff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#0b1026">ONLY 3 DRY!</text></g>}
      {pop(t, no - 0.1) > 0 && <g transform={`translate(720 760) scale(${pop(t, no - 0.1)})`}><rect x={-220} y={-90} width={440} height={170} rx={50} fill="#7aa2ff" /><path d="M 60 80 L 110 150 L 130 80 Z" fill="#7aa2ff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#fff">NO WAY!</text></g>}
    </g>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => (
  <g>
    <Harbour t={t} />
    <Boat t={t} x={540} y={vote ? 1500 : 1440} s={vote ? 0.72 : 0.9} covered person={<g transform="translate(-200 -200) scale(0.52)"><Seeker uid={vote ? "q30v" : "q30"} t={t} look={P1} blink={blinkAt(t, 4)} smile={0.5} brow={0.8} gazeX={0.6} gazeY={-0.3} rArm={[20, 140]} lArm={[-6, 8]} tilt={5 * Math.sin(t * 2)} /></g>} />
    <Sea t={t} level={vote ? 1500 : 1440} />
    <g transform={`translate(540 ${vote ? 1110 : 900}) scale(${pop(t, L(7).start + 0.2)})`}><text y={0} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={vote ? 0 : 150} fill={AMB} stroke="#0b1026" strokeWidth={12} paintOrder="stroke">?</text></g>
  </g>
);
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start, p = pop(t, a, 0.45);
  if (t < a || t > L(8).start - 0.1) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 300, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.94)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "34px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 66, fontWeight: 900, lineHeight: 1.12, marginTop: 10 }}>HOW MANY STEPS ARE ABOVE THE WATER NOW?</div>
    <div style={{ color: "#fff", fontSize: 38, fontWeight: 700, marginTop: 16 }}>5 dry steps · sea rises 2 steps</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(8).start;
  if (t < a - 0.1) return null;
  const opts = ["3 steps", "5 steps", "7 steps"];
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
      {sol ? "RIDDLE #29 · THE ANSWER" : `DAY 30 · 9:${String(15 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE HARBOUR · RIDDLE #30`}</span>
  </div>;
};

export const RiddleAnim1214: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Two t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Why t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Boat t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Tide t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Argue t={t} /> },
    { a: b(6), b: b(7), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(7), b: RIDDLE1214_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1214_DUR - 0.6, RIDDLE1214_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.3} b={wt(0, "so") - 0.3} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={L(1).start} b={b(1)} top={260} bg="#2ec27e" size={50}>THE ANSWER: 2 KG</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={b(3) + 1.8} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={40}>LOOK AT THE BOAT</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.9)" size={56} top={1590} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1214riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
