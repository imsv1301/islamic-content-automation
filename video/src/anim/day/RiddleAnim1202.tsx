import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1202riddle-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Rain, W, H, rn } from "./AnimKit";
import { Label } from "./RiddleAnim1124";
import { Cabin, Candle, OilLamp, Fireplace, Matchbox, Tag } from "./RiddleAnim1201";

/* Solve by Sunrise · 2 Dec 2026 · Riddle #24 solution (the match: you light the match before anything else) + Riddle #25
   "one lily pad that doubles every day covers the whole pond on day 48: on which day was it half covered?" (answer: day 47).
   Mystery palette (night, amber, moonlit pond). Ordinary people with faces, named only Person 1/2/3. No salam. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1202_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";
const P1: Look = { beard: true, cap: null, top: "#e07a2f", topD: "#b85f1f", pants: "#2c3446", shawl: false, hair: "#2a1d14" };
const P2: Look = { beard: false, cap: null, hijab: "#8a3b4f", top: "#c0788a", topD: "#9b5a6b", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const P3: Look = { beard: false, cap: null, top: "#3f7d6b", topD: "#2f5f51", pants: "#22262e", shawl: false, hair: "#120c08", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };
const handR = (a: [number, number]) => { const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180; return { x: 136 - 195 * Math.sin(A) - 176 * Math.sin(E), y: -645 + 195 * Math.cos(A) + 176 * Math.cos(E) }; };

/* a burning match flame */
const Flame: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const f = 1 + 0.12 * Math.sin(t * 23) + 0.06 * Math.sin(t * 37);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M 0 ${-60 * f} Q 26 -20 14 4 Q 0 16 -14 4 Q -26 -20 0 ${-60 * f} Z`} fill="#ff9e1b" />
      <path d={`M 0 ${-34 * f} Q 12 -10 7 2 Q 0 8 -7 2 Q -12 -10 0 ${-34 * f} Z`} fill="#fff1a8" />
    </g>
  );
};
const FireFlames: React.FC<{ x: number; y: number; on: number; t: number }> = ({ x, y, on, t }) => on <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${on})`}>
    {[-80, -30, 20, 70].map((dx, i) => { const h = 150 + 40 * Math.sin(t * (9 + i) + i); return <path key={i} d={`M ${dx - 40} 0 Q ${dx - 30} ${-h * 0.6} ${dx} ${-h} Q ${dx + 30} ${-h * 0.6} ${dx + 40} 0 Z`} fill={i % 2 ? "#ffb547" : "#ff6b1b"} opacity={0.9} />; })}
    {[-40, 30].map((dx, i) => { const h = 80 + 20 * Math.sin(t * 13 + i); return <path key={i} d={`M ${dx - 22} 0 Q ${dx} ${-h} ${dx + 22} 0 Z`} fill="#fff1a8" />; })}
  </g>
);

/* S0: recap: dark cabin, the three things ringed, Person 1 holding one match; a big "?" */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const ca = wt(0, "candle"), oi = wt(0, "oil"), fi = wt(0, "fireplace"), ma = wt(0, "match");
  const ra: [number, number] = [-40, 60], h = handR(ra);
  return (
    <g>
      <Cabin t={t} dark={0.7} />
      <Fireplace x={800} y={1500} hi={k(t, fi - 0.1, fi + 0.3)} t={t} />
      <rect x={300} y={1260} width={330} height={30} rx={10} fill="#6b4630" /><rect x={320} y={1290} width={24} height={210} fill="#5a3b22" /><rect x={590} y={1290} width={24} height={210} fill="#5a3b22" />
      <Candle x={380} y={1260} s={0.8} hi={k(t, ca - 0.1, ca + 0.3)} t={t} />
      <OilLamp x={540} y={1260} s={0.75} hi={k(t, oi - 0.1, oi + 0.3)} t={t} />
      <g transform="translate(230 1780) scale(0.6)"><Seeker uid="r02a" t={t} look={P1} blink={blinkAt(t, 1)} smile={0.2} brow={0.6} gazeX={0.5} gazeY={-0.2} rArm={ra} lArm={[-20, 120]} /></g>
      <Label x={230} y={1195} n={1} o={0.9} />
      <Matchbox x={230 + 0.6 * h.x} y={1780 + 0.6 * h.y - 30} s={0.8} hi={k(t, ma - 0.1, ma + 0.3)} t={t} />
      {pop(t, wt(0, "first") - 0.2) > 0 && <text x={560} y={820 - 10 * Math.sin(t * 3)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={200 * pop(t, wt(0, "first") - 0.2)} fill="#fff">?</text>}
    </g>
  );
};
/* S1: "The match!": Person 1 strikes it: the flame bursts and the cabin glows warm */
const S_Strike: React.FC<{ t: number }> = ({ t }) => {
  const ma = wt(1, "match"), fi = wt(1, "first"), an = wt(1, "anything");
  const strike = k(t, ma - 0.25, ma + 0.05);
  const ra: [number, number] = [interp(strike, [0, 1], [-30, -55]), interp(strike, [0, 1], [50, 80])], h = handR(ra);
  const lit = t > ma, hx = 400 + 0.85 * h.x, hy = 1820 + 0.85 * h.y;
  return (
    <g>
      <Cabin t={t} dark={lit ? 0.75 - 0.25 * k(t, ma, ma + 1) : 0.85} />
      {lit && <Glow id="m02s" cx={hx + 10} cy={hy - 110} r={520} c="#ffb547" o={0.55 * k(t, ma, ma + 0.4)} />}
      <g transform="translate(400 1820) scale(0.85)"><Seeker uid="r02b" t={t} look={P1} blink={blinkAt(t, 2)} smile={0.2 + 0.7 * k(t, ma, ma + 0.5)} wide={0.4 * k(t, ma, ma + 0.3)} gazeX={0.6} gazeY={-0.5} rArm={ra} lArm={[-30, 80]} /></g>
      <rect x={hx - 5} y={hy - 95} width={10} height={95} fill="#e8d2a0" />
      <circle cx={hx} cy={hy - 98} r={10} fill="#8a1c1c" />
      {lit && <Flame x={hx} y={hy - 100} s={1.2 + 0.4 * pop(t, ma)} t={t} />}
      {lit && <Sparkles t={t} at={ma} cx={hx} cy={hy - 140} n={10} c={AMB} />}
      {pop(t, ma - 0.1) > 0 && t < fi + 0.2 && <text x={540} y={700} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150 * pop(t, ma - 0.1)} fill={AMB}>THE MATCH!</text>}
      <Tag x={540} y={700} s={t >= fi + 0.2 ? pop(t, fi + 0.2) : 0} txt="FIRST: LIGHT THE MATCH" w={680} />
      <Tag x={540} y={820} s={pop(t, an - 0.1)} txt="THEN EVERYTHING ELSE" c="#2ec27e" fg="#fff" w={620} />
    </g>
  );
};
/* S2: the match lights the candle, then the fireplace roars; CANDLE vs FIREPLACE = THE TRAP; the room warms */
const S_Trap: React.FC<{ t: number }> = ({ t }) => {
  const tr = wt(2, "trap"), an = wt(2, "answer");
  const a = L(2).start, cand = t > a + 0.4, fire = k(t, a + 1.2, a + 1.9);
  return (
    <g>
      <Cabin t={t} dark={0.6 - 0.45 * fire} />
      <rect width={W} height={H} fill="#ff9e3b" opacity={0.12 * fire} />
      <Fireplace x={760} y={1500} t={t} />
      {fire > 0 && <Glow id="f02t" cx={760} cy={1380} r={700} c="#ff9e3b" o={0.5 * fire} />}
      <FireFlames x={760} y={1460} on={fire} t={t} />
      <rect x={60} y={1260} width={360} height={30} rx={10} fill="#6b4630" /><rect x={80} y={1290} width={24} height={210} fill="#5a3b22" /><rect x={380} y={1290} width={24} height={210} fill="#5a3b22" />
      <Candle x={160} y={1260} s={0.8} t={t} />
      {cand && <><Glow id="c02t" cx={160} cy={1130} r={260} c="#ffd27a" o={0.5} /><Flame x={160} y={1118} s={0.8} t={t} /></>}
      <OilLamp x={320} y={1260} s={0.75} t={t} />
      {[{ x: 300, txt: "CANDLE?" }, { x: 760, txt: "FIREPLACE?" }].map((o, i) => { const p = pop(t, tr - 0.3 + i * 0.15); return p <= 0 ? null : <g key={i}>
        <Tag x={o.x} y={760} s={p} txt={o.txt} w={360} />
        <line x1={o.x - 170} y1={790} x2={o.x + 170} y2={730} stroke="#e5383b" strokeWidth={14} strokeLinecap="round" opacity={k(t, tr, tr + 0.3)} />
      </g>; })}
      <Tag x={540} y={900} s={pop(t, tr)} txt="THE TRAP" c="#e5383b" fg="#fff" w={360} />
      <Sparkles t={t} at={an + 0.3} cx={540} cy={620} n={14} c="#2ec27e" />
    </g>
  );
};
/* moonlit night sky + reeds */
export const PondNight: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="pn25" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0b1026" /><stop offset="55%" stopColor="#1d2547" /><stop offset="100%" stopColor="#1b2a2a" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#pn25)" />
    {Array.from({ length: 40 }, (_, i) => { const r = rn(i + 900); return <circle key={i} cx={r() * W} cy={r() * 700} r={1.5 + r() * 2.5} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * (0.6 + r()) + i))} />; })}
    <circle cx={120} cy={430} r={54} fill="#f4efd6" />
    <Glow id="moon25" cx={120} cy={430} r={220} c="#f4efd6" o={0.25} />
    <path d="M 0 760 Q 270 700 540 740 T 1080 720 L 1080 1920 L 0 1920 Z" fill="#14231f" />
  </g>
);
export const POND = { cx: 540, cy: 1150, rx: 470, ry: 250 };
/* lily pad slots packed inside the pond ellipse; the first ones near the middle */
export const SLOTS = (() => {
  const out: { x: number; y: number; r: number; a: number }[] = [];
  for (let gy = -5; gy <= 5; gy++) for (let gx = -8; gx <= 8; gx++) {
    const x = gx * 58 + (gy % 2 ? 29 : 0), y = gy * 48;
    if ((x / (POND.rx - 30)) ** 2 + (y / (POND.ry - 24)) ** 2 <= 1) { const r = rn(gx * 31 + gy * 7 + 500); out.push({ x, y, r: 30 + r() * 8, a: r() * 360 }); }
  }
  return out.sort((p, q) => (p.x ** 2 + (p.y * 1.8) ** 2) - (q.x ** 2 + (q.y * 1.8) ** 2));
})();
const LilyPad: React.FC<{ x: number; y: number; r: number; a: number; s: number; flower?: boolean }> = ({ x, y, r, a, s, flower }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.55})`}>
    <path d={`M 0 0 L ${r * Math.cos((a * Math.PI) / 180)} ${r * Math.sin((a * Math.PI) / 180)} A ${r} ${r} 0 1 1 ${r * Math.cos(((a + 28) * Math.PI) / 180)} ${r * Math.sin(((a + 28) * Math.PI) / 180)} Z`} fill="#3fa34d" stroke="#2b7a38" strokeWidth={3} />
    {flower && <g transform="scale(1 1.8)">{[0, 60, 120, 180, 240, 300].map((p) => <ellipse key={p} cx={0} cy={-10} rx={6} ry={13} fill="#ffd1e8" transform={`rotate(${p})`} />)}<circle r={6} fill="#ffd23f" /></g>}
  </g>
);
/* the pond with n pads showing (pads pop in) */
export const Pond: React.FC<{ t: number; n: number; at?: number[] }> = ({ t, n }) => (
  <g>
    <ellipse cx={POND.cx} cy={POND.cy + 20} rx={POND.rx + 40} ry={POND.ry + 34} fill="#3b2f25" />
    <ellipse cx={POND.cx} cy={POND.cy} rx={POND.rx} ry={POND.ry} fill="#1c3f5a" />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={POND.cx + 80 * Math.sin(t * 0.7 + i)} cy={POND.cy - 120 + i * 45} rx={120 + 30 * Math.sin(t + i)} ry={6} fill="#5d8fb0" opacity={0.25} />)}
    <ellipse cx={POND.cx - 300} cy={POND.cy - 110} rx={70} ry={20} fill="#f4efd6" opacity={0.25 + 0.05 * Math.sin(t * 2)} />
    {SLOTS.slice(0, Math.min(SLOTS.length, Math.round(n))).map((p, i) => <LilyPad key={i} x={POND.cx + p.x} y={POND.cy + p.y + 2 * Math.sin(t * 1.5 + i)} r={p.r} a={p.a} s={1} flower={i === 0} />)}
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${70 + i * 14} 1420 Q ${60 + i * 14 + 10 * Math.sin(t + i)} ${1240 - (i % 3) * 30} ${80 + i * 14 + 20 * Math.sin(t * 0.8 + i)} ${1150 - (i % 3) * 40}`} stroke="#2f5a3a" strokeWidth={6} fill="none" />)}
  </g>
);
export const ALL = SLOTS.length;
/* S3: title #25 */
const S_Title: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start, p = pop(t, a + 0.3, 0.5);
  return (
    <g>
      <PondNight t={t} />
      <Pond t={t} n={1} />
      <g transform={`translate(540 560) scale(${p})`}>
        <text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd3e6" letterSpacing={10}>NEW MYSTERY</text>
        <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#25</text>
      </g>
    </g>
  );
};
/* S4: Person 1 kneels at the pond: ONE pad; DAY 1, 2, 3, 4 doubling 1 -> 2 -> 4 -> 8, then fast-forward to DAY 48: FULL */
const S_Pond: React.FC<{ t: number }> = ({ t }) => {
  const ti = wt(4, "tiny"), dbl = wt(4, "double"), d48 = wt(4, "forty"), wh = wt(4, "whole");
  const step = Math.max(0.35, (d48 - 0.5 - dbl) / 3);
  let day = 1, n = 1;
  if (t > dbl) { day = Math.min(4, 2 + Math.floor((t - dbl) / step)); n = 2 ** (day - 1); }
  const ff = k(t, d48 - 0.4, wh + 0.4);
  if (t > d48 - 0.4) { const dc = interp(ff, [0, 1], [4, 48]); day = Math.round(dc); n = Math.max(8, ALL * Math.pow(2, dc - 48)); }
  return (
    <g>
      <PondNight t={t} />
      <Pond t={t} n={n} />
      <g transform="translate(900 1640) scale(0.62)"><Seeker uid="r02c" t={t} look={P1} blink={blinkAt(t, 3)} smile={0.4} wide={0.4 * ff} brow={0.4} gazeX={-0.7} gazeY={0.6} lArm={t > ti - 0.3 && t < dbl ? [-50, 30] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={900} y={1150 - 280} n={1} o={0.9} />
      {t > ti - 0.2 && t < dbl && <circle cx={POND.cx + SLOTS[0].x} cy={POND.cy + SLOTS[0].y} r={70} fill="none" stroke={AMB} strokeWidth={6} opacity={0.6 + 0.4 * Math.sin(t * 8)} />}
      <g transform={`translate(540 620) scale(${pop(t, L(4).start + 0.2)})`}>
        <rect x={-230} y={-70} width={460} height={130} rx={40} fill="#0b1026" stroke={day >= 48 ? "#2ec27e" : AMB} strokeWidth={6} />
        <text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill={day >= 48 ? "#2ec27e" : AMB}>DAY {day}</text>
      </g>
      {t > dbl && t < d48 - 0.4 && <Tag x={540} y={790} s={pop(t, dbl)} txt={`×2 EVERY DAY · ${n} PAD${n > 1 ? "S" : ""}`} w={640} />}
      {t > wh - 0.2 && <Tag x={540} y={790} s={pop(t, wh - 0.2)} txt="WHOLE POND COVERED" c="#2ec27e" fg="#fff" w={640} />}
    </g>
  );
};
/* S5: Person 2 "DAY 24!" vs Person 3 "NO WAY!" at the full pond */
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const sy = wt(5, "says"), tw = wt(5, "twenty"), no = wt(5, "no");
  return (
    <g>
      <PondNight t={t} />
      <g transform="translate(540 1000) scale(0.7) translate(-540 -1150)"><Pond t={t} n={ALL} /></g>
      <g transform="translate(190 1800) scale(0.62)"><Seeker uid="p2r25" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.8} brow={0.6} wide={0.3} gazeX={0.6} mouthOpen={t > sy - 0.2 && t < no - 0.2 ? 0.3 : 0} rArm={t > tw - 0.4 ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={190} y={1200} n={2} o={0.9} />
      <g transform="translate(890 1800) scale(0.62)"><Seeker uid="p3r25" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.2} brow={-0.5} gazeX={-0.6} mouthOpen={t > no - 0.2 && t < no + 0.6 ? 0.35 : 0} lArm={t > no - 0.3 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={890} y={1200} n={3} o={0.9} />
      {pop(t, tw - 0.1) > 0 && <g transform={`translate(340 560) scale(${pop(t, tw - 0.1)})`}><rect x={-280} y={-90} width={560} height={170} rx={50} fill="#fff" /><path d="M -80 80 L -120 150 L -30 80 Z" fill="#fff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill="#0b1026">DAY 24: HALF!</text></g>}
      {pop(t, no - 0.1) > 0 && <g transform={`translate(760 760) scale(${pop(t, no - 0.1)})`}><rect x={-220} y={-90} width={440} height={170} rx={50} fill="#7aa2ff" /><path d="M 60 80 L 110 150 L 120 80 Z" fill="#7aa2ff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#fff">NO WAY!</text></g>}
    </g>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => {
  const a = vote ? L(7).start : L(6).start;
  const sun = vote ? k(t, a, a + 2.5) : 0;
  return (
    <g>
      <PondNight t={t} />
      <rect width={W} height={H} fill="#ffcf6a" opacity={0.1 * sun} />
      <g transform="translate(540 1020) scale(0.55) translate(-540 -1150)"><Pond t={t} n={ALL} /></g>
      {[{ x: 200, l: P1, n: 1 }, { x: 540, l: P2, n: 2 }, { x: 880, l: P3, n: 3 }].map((p, i) => (
        <g key={i}>
          <g transform={`translate(${p.x} 1760) scale(0.48)`}><Seeker uid={`q25${i}${vote ? "v" : ""}`} t={t} look={p.l} blink={blinkAt(t, 4 + i)} gazeY={-0.5} gazeX={(1 - i) * 0.4} brow={0.5} smile={0.3} rArm={i === 0 ? [-40 - 6 * Math.sin(t * 3), 60] : [-6, 8]} /></g>
          <Label x={p.x} y={1290} n={p.n} o={0.9} />
        </g>
      ))}
      <Rain t={t} n={8} o={0.08} />
    </g>
  );
};
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, p = pop(t, a, 0.45);
  if (t < a || t > L(7).start + 0.2) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 440, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.92)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "40px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 74, fontWeight: 900, lineHeight: 1.1, marginTop: 10 }}>ON WHICH DAY WAS THE POND HALF COVERED?</div>
    <div style={{ color: "#fff", fontSize: 40, fontWeight: 700, marginTop: 18 }}>doubles every day · full on day 48</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  if (t < a - 0.1) return null;
  const opts = ["Day 24", "Day 47", "Day 12"];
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
      {sol ? "RIDDLE #24 · THE ANSWER" : `DAY 25 · 9:${String(10 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE POND · RIDDLE #25`}</span>
  </div>;
};

export const RiddleAnim1202: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Strike t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Trap t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Pond t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Argue t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(6), b: RIDDLE1202_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1202_DUR - 0.6, RIDDLE1202_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.4} b={b(0)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={wt(2, "answer")} b={b(2)} top={260} bg="#2ec27e" size={50}>THE ANSWER: THE MATCH</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={wt(4, "double")} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={42}>CLUE 1 · ONE LILY PAD</Card>
      <Card font={FONT} t={t} a={wt(4, "double")} b={b(4)} top={260} bg="#0b1026" fg="#7aa2ff" border="4px solid #7aa2ff" size={40}>CLUE 2 · DOUBLES · FULL ON DAY 48</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.88)" size={58} top={1580} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1202riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
