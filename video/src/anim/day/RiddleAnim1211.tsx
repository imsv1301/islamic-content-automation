import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1211riddle-timing.json";
import { Seeker, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Rain, W, H, rn } from "./AnimKit";
import { Label } from "./RiddleAnim1124";
import { Tag } from "./RiddleAnim1201";
import { Store, Scale, swing, Feather, FeatherBag, IronBag, P1, P2, P3, labY } from "./RiddleAnim1203";

/* Solve by Sunrise · 11 Dec 2026 · Riddle #26 solution (neither: 1 kg is 1 kg, the scale balances)
   + Riddle #27 "three apples in a bowl, Person 1 takes away two: how many does Person 1 have?" (answer: two).
   Mystery palette (night, amber, rain). Ordinary people with faces, named only Person 1/2/3. No salam. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1211_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";

export const Apple: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M 0 -52 Q -62 -62 -62 0 Q -62 62 -24 62 Q 0 54 24 62 Q 62 62 62 0 Q 62 -62 0 -52 Z" fill="#d93a3a" stroke="#9c2323" strokeWidth={5} />
    <path d="M -28 -26 Q -40 -10 -34 14" stroke="#ff8a8a" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} />
    <path d="M 0 -52 Q 4 -76 14 -86" stroke="#5a3b22" strokeWidth={7} strokeLinecap="round" fill="none" />
    <path d="M 8 -66 Q 40 -92 64 -70 Q 38 -50 8 -66 Z" fill="#3fa564" />
  </g>
);
export const Bowl: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 -20 Q -210 110 0 110 Q 210 110 230 -20 Z" fill="#c9a36a" stroke="#8a6a3a" strokeWidth={6} />
    <rect x={-250} y={-34} width={500} height={26} rx={13} fill="#dcb97e" stroke="#8a6a3a" strokeWidth={5} />
  </g>
);
/* night kitchen: wall, rainy window, table, swinging lamp */
export const Kitchen: React.FC<{ t: number }> = ({ t }) => {
  const sw = 5 * Math.sin(t * 1.3);
  return (
    <g>
      <defs><linearGradient id="kt27" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#141028" /><stop offset="100%" stopColor="#33211a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#kt27)" />
      <rect x={90} y={360} width={280} height={340} rx={16} fill="#1a2440" stroke="#4a3626" strokeWidth={14} />
      <line x1={230} y1={360} x2={230} y2={700} stroke="#4a3626" strokeWidth={8} />
      <g opacity={0.6}>{Array.from({ length: 14 }, (_, i) => { const r = rn(i + 140), y = ((r() * 340 + t * 600) % 340); return <line key={i} x1={100 + r() * 250} y1={360 + y} x2={94 + r() * 250} y2={380 + y} stroke="#9fb7ff" strokeWidth={2} />; })}</g>
      {[0, 1, 2].map((i) => <rect key={i} x={700 + i * 100} y={420 + (i % 2) * 40} width={70} height={120} rx={10} fill="#4a3626" opacity={0.6} />)}
      <rect y={1430} width={W} height={490} fill="#2a1a10" />
      <rect x={0} y={1400} width={W} height={50} fill="#6a4524" />
      <g transform={`translate(540 0) rotate(${sw})`}>
        <line x1={0} y1={0} x2={0} y2={300} stroke="#5a3b22" strokeWidth={5} />
        <path d="M -60 300 L 60 300 L 34 360 L -34 360 Z" fill="#7a5a3a" />
        <circle cy={372} r={18} fill="#ffe2a0" opacity={flick(t, 3)} />
        <Glow id="lp27" cx={0} cy={380} r={660} c="#ffb547" o={0.42} />
      </g>
    </g>
  );
};
const APX = [-110, 0, 110];
/* S0: recap: the scale rocks under a "?" with both bags */
const S_Recap: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Store t={t} />
    <Scale t={t} tilt={swing(t)} lBag={1} rBag={1} y={1500} s={0.9} />
    <g transform="translate(180 1840) scale(0.55)"><Seeker uid="r11a" t={t} look={P1} blink={blinkAt(t, 1)} smile={0.3} brow={0.5} gazeX={0.7} gazeY={-0.3} lArm={[-6, 8]} rArm={[-6, 8]} /></g>
    <Label x={180} y={labY(1840, 0.55)} n={1} o={0.9} />
  </g>
);
/* S1: "Neither!": the beam swings, then settles LEVEL; 1 KG = 1 KG */
const S_Neither: React.FC<{ t: number }> = ({ t }) => {
  const ne = wt(1, "neither"), kg = wt(1, "kilogram"), ba = wt(1, "level");
  const settle = k(t, ne, ne + 1.6);
  const tilt = swing(t) * (1 - settle) * (1 - settle);
  return (
    <g>
      <Store t={t} />
      <Scale t={t} tilt={tilt} lBag={1} rBag={1} y={1500} s={0.9} q={1 - k(t, ne + 0.5, ne + 0.9)} />
      <Tag x={540} y={620} s={pop(t, ne - 0.1)} txt="NEITHER!" c="#2ec27e" fg="#fff" w={460} />
      <Tag x={540} y={760} s={pop(t, kg - 0.1)} txt="1 KG = 1 KG" w={480} />
      <Tag x={540} y={900} s={pop(t, ba - 0.1)} txt="PERFECTLY LEVEL" c="#2ec27e" fg="#fff" w={600} />
      <Sparkles t={t} at={ne + 1.6} cx={540} cy={860} n={14} c="#2ec27e" />
    </g>
  );
};
/* S2: iron is packed tight (small), feathers take more space (big) */
const S_Why: React.FC<{ t: number }> = ({ t }) => {
  const ir = wt(2, "iron"), pa = wt(2, "squeezed"), fe = wt(2, "feathers"), sp = wt(2, "space");
  const b1 = 6 * Math.sin(t * 2), b2 = 6 * Math.sin(t * 2 + 1.5);
  return (
    <g>
      <Store t={t} />
      <g opacity={pop(t, ir - 0.3)}><IronBag x={300} y={1400 + b1} s={1.3} /></g>
      <g opacity={pop(t, fe - 0.3)}><FeatherBag x={760} y={1400 + b2} s={2.0} t={t} /></g>
      <Tag x={300} y={1520} s={pop(t, pa - 0.1)} txt="SQUEEZED TIGHT" w={440} />
      <Tag x={760} y={1520} s={pop(t, sp - 0.3)} txt="TAKES MORE SPACE" c="#0b1026" fg="#9fb7ff" w={520} />
      {t > fe && Array.from({ length: 8 }, (_, i) => { const r = rn(i + 170), d = ((t - fe) * 0.35 + r()) % 1; return <Feather key={i} x={560 + r() * 400 + 40 * Math.sin(t * 2 + i)} y={900 + d * 500} r={t * 60 + i * 40} s={0.6} o={0.8 * (1 - d)} />; })}
    </g>
  );
};
const S_Title: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start, p = pop(t, a + 0.3, 0.5);
  return (
    <g>
      <Kitchen t={t} />
      <Bowl x={540} y={1330} s={0.9} />
      <g transform={`translate(540 560) scale(${p})`}>
        <text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd3e6" letterSpacing={10}>NEW MYSTERY</text>
        <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#27</text>
      </g>
    </g>
  );
};
/* S4: three apples in the bowl, Person 1 reaches in and takes two away */
const S_Apples: React.FC<{ t: number }> = ({ t }) => {
  const th = wt(4, "three"), ta = wt(4, "takes"), aw = wt(4, "away"), tw = wt(4, "two");
  const go = k(t, ta, aw + 0.5);
  const arm: [number, number] = t > ta - 0.5 && t < aw + 0.9 ? [-75, 10] : [-20, 100];
  const move = (i: number) => { const g = k(t, ta + i * 0.35, ta + 0.9 + i * 0.35); return { x: 540 + APX[i] + (770 - 540 - APX[i]) * g + (i - 1) * 0, y: 1255 - 190 * Math.sin(g * Math.PI) - 20 * g * 0 + (1330 - 1255 - 60) * 0 + (g * 180) }; };
  return (
    <g>
      <Kitchen t={t} />
      <Bowl x={540} y={1330} s={0.9} />
      {[0, 1, 2].map((i) => {
        const gone = i > 0, m = move(i), appear = pop(t, th - 0.5 + i * 0.25);
        if (appear <= 0) return null;
        const x = gone ? m.x : 540 + APX[i], y = gone ? m.y : 1255;
        return <Apple key={i} x={x} y={y + 8 * Math.sin(t * 2 + i) * (go > 0 ? 0 : 0)} s={0.9 * appear} r={gone ? go * 20 : 0} />;
      })}
      <g transform="translate(870 1840) scale(0.62)"><Seeker uid="r11c" t={t} look={P1} blink={blinkAt(t, 3)} smile={0.5} brow={0.3} gazeX={-0.7} gazeY={-0.1} lArm={arm} rArm={[-6, 8]} /></g>
      <Label x={870} y={labY(1840, 0.62)} n={1} o={0.9} />
      <Tag x={540} y={720} s={pop(t, th - 0.2)} txt="3 APPLES" w={400} />
      <Tag x={540} y={850} s={pop(t, tw - 0.2)} txt="TAKES AWAY 2" c="#0b1026" fg="#9fb7ff" w={520} />
    </g>
  );
};
/* S5: Person 2 "ONE APPLE!" vs Person 3 "STILL THREE!" */
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const sy = wt(5, "says"), on = wt(5, "one"), no = wt(5, "no"), st = wt(5, "still"), th = wt(5, "three");
  return (
    <g>
      <Kitchen t={t} />
      <Bowl x={790} y={1330} s={0.8} />
      <Apple x={790} y={1262} s={0.8} />
      <Apple x={960} y={1350} s={0.45} r={14} /><Apple x={1010} y={1360} s={0.45} r={-10} />
      <g transform="translate(130 1840) scale(0.62)"><Seeker uid="p2r27" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.8} brow={0.6} wide={0.3} gazeX={0.6} mouthOpen={t > sy - 0.2 && t < no - 0.2 ? 0.3 : 0} rArm={t > on - 0.4 ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={130} y={labY(1840, 0.62)} n={2} o={0.9} />
      <g transform="translate(400 1840) scale(0.62)"><Seeker uid="p3r27" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.3} brow={-0.5} gazeX={-0.6} mouthOpen={t > no - 0.2 && t < th + 0.4 ? 0.35 : 0} lArm={t > no - 0.3 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={t > st - 0.3 ? [-150, -40] : [-6, 8]} /></g>
      <Label x={400} y={labY(1840, 0.62)} n={3} o={0.9} />
      {pop(t, on - 0.1) > 0 && <g transform={`translate(300 620) scale(${pop(t, on - 0.1)})`}><rect x={-250} y={-90} width={500} height={170} rx={50} fill="#fff" /><path d="M -80 80 L -120 150 L -30 80 Z" fill="#fff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill="#0b1026">ONE APPLE!</text></g>}
      {pop(t, st - 0.1) > 0 && <g transform={`translate(740 800) scale(${pop(t, st - 0.1)})`}><rect x={-290} y={-90} width={580} height={170} rx={50} fill="#7aa2ff" /><path d="M -40 80 L -80 150 L 20 80 Z" fill="#7aa2ff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#fff">STILL THREE!</text></g>}
    </g>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => {
  const a = vote ? L(7).start : L(6).start;
  const sun = vote ? k(t, a, a + 2.5) : 0;
  return (
    <g>
      <Kitchen t={t} />
      <rect width={W} height={H} fill="#ffcf6a" opacity={0.1 * sun} />
      <Bowl x={540} y={1250} s={0.7} />
      <Apple x={540} y={1190} s={0.7} />
      <Apple x={850} y={1260} s={0.4} r={14} /><Apple x={910} y={1268} s={0.4} r={-10} />
      <g transform="translate(200 1760) scale(0.5)"><Seeker uid={`q27a${vote ? "v" : ""}`} t={t} look={P1} blink={blinkAt(t, 4)} gazeY={-0.4} gazeX={0.4} brow={0.5} smile={0.3} rArm={[-40 - 6 * Math.sin(t * 3), 60]} lArm={[-6, 8]} /></g>
      <Label x={200} y={labY(1760, 0.5)} n={1} o={0.9} />
      <Rain t={t} n={8} o={0.08} />
    </g>
  );
};
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, p = pop(t, a, 0.45);
  if (t < a || t > L(7).start + 0.2) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 380, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.92)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "40px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 74, fontWeight: 900, lineHeight: 1.1, marginTop: 10 }}>HOW MANY APPLES DOES PERSON 1 HAVE?</div>
    <div style={{ color: "#fff", fontSize: 40, fontWeight: 700, marginTop: 18 }}>3 in the bowl · takes away 2</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  if (t < a - 0.1) return null;
  const opts = ["1 apple", "2 apples", "3 apples"];
  return <div style={{ position: "absolute", left: 90, right: 90, top: 300, fontFamily: FONT, textAlign: "center" }}>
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
      {sol ? "RIDDLE #26 · THE ANSWER" : `DAY 27 · 06:${String(30 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} AM · THE KITCHEN · RIDDLE #27`}</span>
  </div>;
};

export const RiddleAnim1211: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Neither t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Why t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Apples t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Argue t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(6), b: RIDDLE1211_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1211_DUR - 0.6, RIDDLE1211_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.4} b={b(0)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={wt(1, "neither")} b={b(1)} top={260} bg="#2ec27e" size={50}>THE ANSWER: NEITHER</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={wt(4, "takes")} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={42}>CLUE 1 · 3 APPLES IN A BOWL</Card>
      <Card font={FONT} t={t} a={wt(4, "takes")} b={b(4)} top={260} bg="#0b1026" fg="#7aa2ff" border="4px solid #7aa2ff" size={42}>CLUE 2 · TAKES AWAY 2</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.88)" size={58} top={1580} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1211riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
