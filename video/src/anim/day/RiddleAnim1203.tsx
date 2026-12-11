import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1203riddle-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Rain, W, H, rn } from "./AnimKit";
import { Label } from "./RiddleAnim1124";
import { Tag } from "./RiddleAnim1201";
import { PondNight, Pond, ALL } from "./RiddleAnim1202";

/* Solve by Sunrise · 3 Dec 2026 · Riddle #25 solution (day 47: it doubles every day, so the day before full it was half)
   + Riddle #26 "one kilogram of feathers and one kilogram of iron on a balance scale: which bag is heavier?" (answer: neither,
   both weigh one kilogram). The scale keeps swinging under a "?" so the riddle part never gives the answer away.
   Mystery palette (night, amber, rain). Ordinary people with faces, named only Person 1/2/3. No salam. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1203_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";
export const P1: Look = { beard: true, cap: null, top: "#e07a2f", topD: "#b85f1f", pants: "#2c3446", shawl: false, hair: "#2a1d14" };
export const P2: Look = { beard: false, cap: null, hijab: "#8a3b4f", top: "#c0788a", topD: "#9b5a6b", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
export const P3: Look = { beard: false, cap: null, top: "#3f7d6b", topD: "#2f5f51", pants: "#22262e", shawl: false, hair: "#120c08", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };
const handR = (a: [number, number]) => { const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180; return { x: 136 - 195 * Math.sin(A) - 176 * Math.sin(E), y: -645 + 195 * Math.cos(A) + 176 * Math.cos(E) }; };
export const labY = (feet: number, s: number) => feet - 880 * s - 50;

/* DAY counter box */
const DayBox: React.FC<{ t: number; day: number; at: number; full?: boolean; y?: number }> = ({ t, day, at, full, y = 620 }) => (
  <g transform={`translate(540 ${y}) scale(${pop(t, at)})`}>
    <rect x={-230} y={-70} width={460} height={130} rx={40} fill="#0b1026" stroke={full ? "#2ec27e" : AMB} strokeWidth={6} />
    <text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill={full ? "#2ec27e" : AMB}>DAY {day}</text>
  </g>
);
/* S0: recap: the full pond on DAY 48, Person 1 at the edge, a big "?" */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const ha = wt(0, "half");
  return (
    <g>
      <PondNight t={t} />
      <Pond t={t} n={ALL} />
      <g transform="translate(900 1640) scale(0.62)"><Seeker uid="r03a" t={t} look={P1} blink={blinkAt(t, 1)} smile={0.3} brow={0.6} gazeX={-0.7} gazeY={0.5} lArm={[-20, 120]} rArm={[-6, 8]} /></g>
      <Label x={900} y={labY(1640, 0.62)} n={1} o={0.9} />
      <DayBox t={t} day={48} at={wt(0, "forty") - 0.2} full />
      {pop(t, ha - 0.2) > 0 && <text x={540} y={880 - 10 * Math.sin(t * 3)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={180 * pop(t, ha - 0.2)} fill="#fff">?</text>}
    </g>
  );
};
/* S1: "Day 47!" half pond; "double every day" -> it doubles to the FULL pond on day 48; "the day before" -> back to 47 = HALF */
const S_Half: React.FC<{ t: number }> = ({ t }) => {
  const d47 = wt(1, "day"), db = wt(1, "double"), be = wt(1, "before"), ha = wt(1, "half");
  const up = k(t, db, db + 0.8), down = k(t, be - 0.1, be + 0.6);
  const f = up * (1 - down);
  const n = ALL * Math.pow(2, f - 1);
  const day = f > 0.5 ? 48 : 47;
  return (
    <g>
      <PondNight t={t} />
      <Pond t={t} n={n} />
      {/* a dashed line down the middle shows the half */}
      <line x1={540} y1={880} x2={540} y2={1420} stroke={AMB} strokeWidth={6} strokeDasharray="22 18" opacity={0.3 + 0.5 * (1 - f)} />
      <g transform="translate(900 1640) scale(0.62)"><Seeker uid="r03b" t={t} look={P1} blink={blinkAt(t, 2)} smile={0.7} wide={0.3} gazeX={-0.7} gazeY={0.4} lArm={t > ha - 0.3 ? [-60, 30] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={900} y={labY(1640, 0.62)} n={1} o={0.9} />
      <DayBox t={t} day={day} at={d47 - 0.2} full={day === 48} />
      {t < db && pop(t, d47) > 0 && <text x={540} y={830} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110 * pop(t, d47)} fill={AMB} stroke="#0b1026" strokeWidth={8} paintOrder="stroke">DAY 47!</text>}
      <Tag x={540} y={800} s={t >= db && t < be - 0.1 ? pop(t, db) : 0} txt="×2 → FULL ON DAY 48" w={600} />
      <Tag x={540} y={800} s={t >= be - 0.1 ? pop(t, be - 0.1) : 0} txt="THE DAY BEFORE = HALF" c="#2ec27e" fg="#fff" w={640} />
      <Sparkles t={t} at={ha} cx={540} cy={1150} n={14} c="#2ec27e" />
    </g>
  );
};
/* S2: "Day 24 was the trap": a DAY 24 card is struck out (THE TRAP); "the answer is: day 47" in green */
const S_Trap: React.FC<{ t: number }> = ({ t }) => {
  const tw = wt(2, "twenty"), tr = wt(2, "trap"), an = wt(2, "answer");
  return (
    <g>
      <PondNight t={t} />
      <g transform="translate(540 1220) scale(0.6) translate(-540 -1150)"><Pond t={t} n={ALL / 2} /></g>
      <g transform={`translate(540 620) scale(${pop(t, tw - 0.2)})`}>
        <rect x={-230} y={-70} width={460} height={130} rx={40} fill="#0b1026" stroke="#e5383b" strokeWidth={6} />
        <text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill="#e5383b">DAY 24</text>
        <line x1={-210} y1={40} x2={210} y2={-40} stroke="#e5383b" strokeWidth={14} strokeLinecap="round" opacity={k(t, tr - 0.2, tr + 0.1)} />
      </g>
      <Tag x={540} y={790} s={pop(t, tr - 0.1)} txt="THE TRAP" c="#e5383b" fg="#fff" w={360} />
      <DayBox t={t} day={47} at={an} full y={960} />
      <Sparkles t={t} at={an + 0.3} cx={540} cy={960} n={14} c="#2ec27e" />
    </g>
  );
};
/* night store room with a swinging lamp and a rainy window */
export const Store: React.FC<{ t: number }> = ({ t }) => {
  const sw = 6 * Math.sin(t * 1.4);
  return (
    <g>
      <defs><linearGradient id="st26" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#120d18" /><stop offset="100%" stopColor="#2c1d14" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#st26)" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 125} y={0} width={6} height={1500} fill="#000" opacity={0.25} />)}
      <rect x={720} y={380} width={260} height={320} rx={16} fill="#1a2440" stroke="#4a3626" strokeWidth={14} />
      <line x1={850} y1={380} x2={850} y2={700} stroke="#4a3626" strokeWidth={8} />
      <g opacity={0.6}>{Array.from({ length: 14 }, (_, i) => { const r = rn(i + 40), y = ((r() * 320 + t * 600) % 320); return <line key={i} x1={730 + r() * 240} y1={380 + y} x2={724 + r() * 240} y2={400 + y} stroke="#9fb7ff" strokeWidth={2} />; })}</g>
      <rect y={1500} width={W} height={420} fill="#2a1a10" />
      <g transform={`translate(540 0) rotate(${sw})`}>
        <line x1={0} y1={0} x2={0} y2={300} stroke="#5a3b22" strokeWidth={5} />
        <path d="M -60 300 L 60 300 L 34 360 L -34 360 Z" fill="#7a5a3a" />
        <circle cy={372} r={18} fill="#ffe2a0" opacity={flick(t, 2)} />
        <Glow id="lp26" cx={0} cy={380} r={640} c="#ffb547" o={0.42} />
      </g>
    </g>
  );
};
export const Feather: React.FC<{ x: number; y: number; r?: number; s?: number; o?: number }> = ({ x, y, r = 0, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><path d="M 0 -40 Q 16 -10 0 40 Q -16 -10 0 -40 Z" fill="#f5f1e6" /><line x1={0} y1={-40} x2={0} y2={46} stroke="#cfc6b4" strokeWidth={3} /></g>
);
/* the two sacks; origin = bottom centre */
export const FeatherBag: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-30, 0, 28].map((dx, i) => <Feather key={i} x={dx} y={-190 + 6 * Math.sin(t * 3 + i)} r={dx * 0.8} s={1.1} />)}
    <path d="M -95 0 Q -120 -110 -60 -165 L 60 -165 Q 120 -110 95 0 Z" fill="#f2ead8" stroke="#c9bda4" strokeWidth={5} />
    <rect x={-52} y={-176} width={104} height={14} rx={7} fill="#b49b72" />
    <rect x={-54} y={-110} width={108} height={64} rx={12} fill="#fff" stroke={AMB} strokeWidth={4} />
    <text y={-66} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#0b1026">1 KG</text>
  </g>
);
export const IronBag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-40, 0, 40].map((dx, i) => <rect key={i} x={dx - 18} y={-200 - (i % 2) * 14} width={36} height={60} rx={4} fill="#6c7280" stroke="#4a4f5a" strokeWidth={3} />)}
    <path d="M -95 0 Q -120 -110 -60 -165 L 60 -165 Q 120 -110 95 0 Z" fill="#5a5f6b" stroke="#3a3e47" strokeWidth={5} />
    <rect x={-52} y={-176} width={104} height={14} rx={7} fill="#2c3038" />
    <rect x={-54} y={-110} width={108} height={64} rx={12} fill="#fff" stroke={AMB} strokeWidth={4} />
    <text y={-66} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#0b1026">1 KG</text>
  </g>
);
/* balance scale centred at (cx, base y); tilt in degrees; bags shown per side (0..1 drop-in) */
export const Scale: React.FC<{ t: number; cx?: number; y?: number; s?: number; tilt: number; lBag: number; rBag: number; q?: number }> = ({ t, cx = 540, y = 1500, s = 1, tilt, lBag, rBag, q = 1 }) => (
  <g transform={`translate(${cx} ${y}) scale(${s})`}>
    <path d="M -150 0 L 150 0 L 90 -50 L -90 -50 Z" fill="#8a6420" />
    <rect x={-16} y={-640} width={32} height={600} fill="#b88a2e" />
    <g transform={`translate(0 -640) rotate(${tilt})`}>
      <rect x={-380} y={-12} width={760} height={24} rx={12} fill="#f2c46b" />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 360} 0) rotate(${-tilt})`}>
        <line x1={-120} y1={0} x2={-100} y2={300} stroke="#b88a2e" strokeWidth={5} /><line x1={120} y1={0} x2={100} y2={300} stroke="#b88a2e" strokeWidth={5} />
        <path d="M -150 300 L 150 300 Q 130 360 0 360 Q -130 360 -150 300 Z" fill="#b88a2e" />
        {d < 0 ? (lBag > 0 && <g opacity={Math.min(1, lBag * 2)}><FeatherBag x={0} y={300 - 160 * (1 - lBag)} s={0.95} t={t} /></g>) : (rBag > 0 && <g opacity={Math.min(1, rBag * 2)}><IronBag x={0} y={300 - 160 * (1 - rBag)} s={0.95} /></g>)}
      </g>)}
      <circle r={30} fill="#8a6420" />
    </g>
    {q > 0 && <g transform={`translate(0 -640) scale(${q})`}><circle r={78} fill="#0b1026" stroke={AMB} strokeWidth={6} /><text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={90} fill={AMB}>?</text></g>}
  </g>
);
/* the beam never settles while the riddle is open: an undecided swing */
export const swing = (t: number) => 11 * Math.sin(t * 2.1) + 4 * Math.sin(t * 5.3);
/* S3: title #26: the scale rocks under thunder light */
const S_Title: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start, p = pop(t, a + 0.3, 0.5);
  return (
    <g>
      <Store t={t} />
      <Scale t={t} tilt={swing(t)} lBag={0} rBag={0} y={1560} s={0.9} />
      <g transform={`translate(540 560) scale(${p})`}>
        <text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd3e6" letterSpacing={10}>NEW MYSTERY</text>
        <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#26</text>
      </g>
    </g>
  );
};
/* S4: Person 1 carries the bags: the feather sack drops onto the left pan on "feathers", the iron sack onto the right on "iron" */
const S_Bags: React.FC<{ t: number }> = ({ t }) => {
  const sc = wt(4, "scale"), fe = wt(4, "feathers"), ir = wt(4, "iron");
  const lB = k(t, fe - 0.4, fe + 0.1), rB = k(t, ir - 0.4, ir + 0.1);
  const ra: [number, number] = (t > fe - 0.7 && t < fe + 0.1) || (t > ir - 0.7 && t < ir + 0.1) ? [-75, 10] : [-20, 100];
  return (
    <g>
      <Store t={t} />
      <Scale t={t} tilt={swing(t)} lBag={lB} rBag={rB} y={1560} s={0.78} cx={600} q={pop(t, sc - 0.2)} />
      <g transform="translate(150 1820) scale(0.62)"><Seeker uid="r03c" t={t} look={P1} blink={blinkAt(t, 3)} smile={0.5} brow={0.3} gazeX={0.7} gazeY={-0.1} rArm={ra} lArm={[-6, 8]} /></g>
      <Label x={150} y={labY(1820, 0.62)} n={1} o={0.9} />
      {t > fe && Array.from({ length: 8 }, (_, i) => { const r = rn(i + 70), d = ((t - fe) * 0.35 + r()) % 1; return <Feather key={i} x={320 + r() * 200 + 40 * Math.sin(t * 2 + i)} y={1000 + d * 500} r={t * 60 + i * 40} s={0.6} o={0.8 * (1 - d)} />; })}
      <Tag x={330} y={760} s={pop(t, fe - 0.2)} txt="1 KG FEATHERS" w={440} />
      <Tag x={750} y={880} s={pop(t, ir - 0.2)} txt="1 KG IRON" c="#0b1026" fg="#9fb7ff" w={360} />
    </g>
  );
};
/* S5: Person 2 "THE IRON!" vs Person 3 "THE FEATHERS!" */
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const sy = wt(5, "says"), ir = wt(5, "iron"), no = wt(5, "no"), fe = wt(5, "feathers"), ma = wt(5, "many");
  return (
    <g>
      <Store t={t} />
      <Scale t={t} tilt={swing(t)} lBag={1} rBag={1} y={1300} s={0.55} />
      <g transform="translate(190 1820) scale(0.62)"><Seeker uid="p2r26" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.8} brow={0.6} wide={0.3} gazeX={0.6} mouthOpen={t > sy - 0.2 && t < no - 0.2 ? 0.3 : 0} rArm={t > ir - 0.4 ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={190} y={labY(1820, 0.62)} n={2} o={0.9} />
      <g transform="translate(890 1820) scale(0.62)"><Seeker uid="p3r26" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.3} brow={-0.5} gazeX={-0.6} mouthOpen={t > no - 0.2 && t < ma + 0.4 ? 0.35 : 0} lArm={t > no - 0.3 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={t > ma - 0.3 ? [-150, -40] : [-6, 8]} /></g>
      <Label x={890} y={labY(1820, 0.62)} n={3} o={0.9} />
      {pop(t, ir - 0.1) > 0 && <g transform={`translate(300 520) scale(${pop(t, ir - 0.1)})`}><rect x={-240} y={-90} width={480} height={170} rx={50} fill="#fff" /><path d="M -80 80 L -120 150 L -30 80 Z" fill="#fff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#0b1026">THE IRON!</text></g>}
      {pop(t, fe - 0.1) > 0 && <g transform={`translate(760 700) scale(${pop(t, fe - 0.1)})`}><rect x={-280} y={-90} width={560} height={170} rx={50} fill="#7aa2ff" /><path d="M 60 80 L 110 150 L 120 80 Z" fill="#7aa2ff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill="#fff">THE FEATHERS!</text></g>}
      {t > ma && Array.from({ length: 10 }, (_, i) => { const r = rn(i + 90), d = ((t - ma) * 0.4 + r()) % 1; return <Feather key={i} x={600 + r() * 420} y={820 + d * 500} r={t * 50 + i * 30} s={0.55} o={0.8 * (1 - d)} />; })}
    </g>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => {
  const a = vote ? L(7).start : L(6).start;
  const sun = vote ? k(t, a, a + 2.5) : 0;
  return (
    <g>
      <Store t={t} />
      <rect width={W} height={H} fill="#ffcf6a" opacity={0.1 * sun} />
      <Scale t={t} tilt={swing(t)} lBag={1} rBag={1} y={1180} s={0.4} />
      {[{ x: 200, l: P1, n: 1 }, { x: 540, l: P2, n: 2 }, { x: 880, l: P3, n: 3 }].map((p, i) => (
        <g key={i}>
          <g transform={`translate(${p.x} 1700) scale(0.46)`}><Seeker uid={`q26${i}${vote ? "v" : ""}`} t={t} look={p.l} blink={blinkAt(t, 4 + i)} gazeY={-0.5} gazeX={(1 - i) * 0.4} brow={0.5} smile={0.3} rArm={i === 0 ? [-40 - 6 * Math.sin(t * 3), 60] : [-6, 8]} /></g>
          <Label x={p.x} y={labY(1700, 0.46)} n={p.n} o={0.9} />
        </g>
      ))}
      <Rain t={t} n={8} o={0.08} />
    </g>
  );
};
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, p = pop(t, a, 0.45);
  if (t < a || t > L(7).start + 0.2) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 380, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.92)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "40px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 80, fontWeight: 900, lineHeight: 1.1, marginTop: 10 }}>WHICH BAG IS HEAVIER?</div>
    <div style={{ color: "#fff", fontSize: 40, fontWeight: 700, marginTop: 18 }}>1 kg of feathers · 1 kg of iron</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  if (t < a - 0.1) return null;
  const opts = ["The iron", "The feathers", "Neither"];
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
      {sol ? "RIDDLE #25 · THE ANSWER" : `DAY 26 · 10:${String(5 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE STORE ROOM · RIDDLE #26`}</span>
  </div>;
};

export const RiddleAnim1203: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Half t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Trap t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Bags t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Argue t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(6), b: RIDDLE1203_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1203_DUR - 0.6, RIDDLE1203_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.4} b={b(0)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={wt(2, "answer")} b={b(2)} top={260} bg="#2ec27e" size={50}>THE ANSWER: DAY 47</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={wt(4, "iron")} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={42}>CLUE 1 · 1 KG OF FEATHERS</Card>
      <Card font={FONT} t={t} a={wt(4, "iron")} b={b(4)} top={260} bg="#0b1026" fg="#7aa2ff" border="4px solid #7aa2ff" size={42}>CLUE 2 · 1 KG OF IRON</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.88)" size={58} top={1580} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1203riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
