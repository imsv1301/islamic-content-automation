import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1130riddle-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Rain, W, H, rn } from "./AnimKit";
import { Night, Label } from "./RiddleAnim1124";
import { Stadium, Badge, Runner } from "./RiddleAnim1129";

/* Solve by Sunrise · 30 Nov 2026 · Riddle #22 solution (second: passing the 2nd-place runner puts you in 2nd, the leader
   is still ahead) + Riddle #23 "a hole 2 m deep, 2 m wide, 2 m long: how much dirt is in the hole?" (answer: none, a hole
   is empty). Mystery palette (night, amber, rain). Ordinary people with faces, named only Person 1/2/3. No salam. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1130_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";
const P1: Look = { beard: true, cap: null, top: "#e07a2f", topD: "#b85f1f", pants: "#2c3446", shawl: false, hair: "#2a1d14" };
const P2: Look = { beard: false, cap: null, hijab: "#8a3b4f", top: "#c0788a", topD: "#9b5a6b", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const P3: Look = { beard: false, cap: null, top: "#3f7d6b", topD: "#2f5f51", pants: "#22262e", shawl: false, hair: "#120c08", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };
const RA: Look = { beard: false, cap: null, top: "#3a6ea5", topD: "#2c5580", pants: "#1d2333", shawl: false, hair: "#1a120c", skin: ["#e3b58e", "#c99a72", "#a77850"] };
const RB: Look = { beard: false, cap: null, top: "#7d5ba6", topD: "#5f4580", pants: "#1d2333", shawl: false, hair: "#24170f", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };

/* right-hand position of a Seeker rig (local coords, before the rig's own transform) for rArm = [shoulder, elbow] */
const handR = (a: [number, number]) => { const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180; return { x: 136 - 195 * Math.sin(A) - 176 * Math.sin(E), y: -645 + 195 * Math.cos(A) + 176 * Math.cos(E) }; };

/* S0: recap: Person 1 overtakes the 2ND runner; a "?" badge pops over Person 1 */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const ov = wt(0, "overtakes"), wp = wt(0, "place", 1);
  const pass = k(t, ov - 0.2, ov + 1.2);
  const p1x = interp(pass, [0, 1], [230, 690]), r2x = interp(pass, [0, 1], [560, 470]);
  return (
    <g>
      <Stadium t={t} />
      <Rain t={t} n={30} o={0.2} />
      <Runner uid="ra30a" t={t} x={880} y={1290} s={0.4} look={RA} seed={3} />
      <Badge x={880} y={860} txt="1ST" c="#d4a017" s={0.75} />
      <Runner uid="rb30a" t={t} x={r2x} y={1440} s={0.46} look={RB} seed={7} smile={0.2} />
      <Badge x={r2x} y={960} txt="2ND" c="#7aa2ff" s={0.75} />
      <Runner uid="p130a" t={t} x={p1x} y={1600} s={0.52} look={P1} seed={1} smile={0.5} />
      <Label x={p1x} y={1100} n={1} o={0.9} />
      {pop(t, wp - 0.1) > 0 && <Badge x={p1x} y={1010} txt="?" c={AMB} s={0.8 * pop(t, wp - 0.1)} />}
    </g>
  );
};
/* S1: "Second!": close up, Person 1 draws level and passes the purple runner; on "take" the 2ND badge flies from him to Person 1, he gets 3RD */
const S_Swap: React.FC<{ t: number }> = ({ t }) => {
  const se = wt(1, "second"), pa = wt(1, "pass"), ta = wt(1, "take");
  const pass = k(t, pa - 0.3, pa + 0.9), fly = k(t, ta - 0.1, ta + 0.5);
  const p1x = interp(pass, [0, 1], [300, 720]), rbx = interp(pass, [0, 1], [620, 380]);
  const bx = interp(fly, [0, 1], [rbx, p1x]), by = interp(fly, [0, 1], [880, 880]) - 160 * Math.sin(fly * Math.PI);
  return (
    <g>
      <g transform="translate(540 1300) scale(1.25) translate(-540 -1300)"><Stadium t={t} run={1.2} /></g>
      <Runner uid="rb30b" t={t} x={rbx} y={1660} s={0.62} look={RB} seed={7} smile={0.2 - 0.3 * fly} />
      <Runner uid="p130b" t={t} x={p1x} y={1700} s={0.66} look={P1} seed={1} smile={0.4 + 0.6 * fly} />
      <Label x={p1x} y={1180} n={1} o={0.9} />
      <Badge x={bx} y={by} txt="2ND" c="#7aa2ff" s={1.1 + 0.3 * Math.sin(fly * Math.PI)} />
      {fly > 0.95 && <Badge x={rbx} y={880} txt="3RD" c="#8a6a50" s={1.0 * pop(t, ta + 0.5)} />}
      {pop(t, se - 0.1) > 0 && t < pa && <g transform={`translate(540 640) scale(${pop(t, se - 0.1)})`}><text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150} fill="#7aa2ff">2ND!</text></g>}
      <Sparkles t={t} at={ta + 0.5} cx={p1x} cy={880} n={12} c="#7aa2ff" />
    </g>
  );
};
/* S2: wide shot: the leader (1ST) is still far ahead near the finish; an arrow "STILL AHEAD"; Person 1 holds 2ND */
const S_Leader: React.FC<{ t: number }> = ({ t }) => {
  const le = wt(2, "leader"), an = wt(2, "answer");
  const finX = interp(k(t, L(2).start, L(2).end), [0, 1], [1100, 980]);
  return (
    <g>
      <Stadium t={t} finish={finX} />
      <Runner uid="ra30c" t={t} x={870} y={1300} s={0.42} look={RA} seed={3} smile={0.7} />
      <Badge x={870} y={860} txt="1ST" c="#d4a017" s={0.8 + 0.08 * Math.sin(t * 6)} />
      <Runner uid="p130c" t={t} x={420} y={1600} s={0.52} look={P1} seed={1} smile={0.8} />
      <Badge x={420} y={1000} txt="2ND" c="#7aa2ff" s={0.85} />
      <Label x={420} y={1100} n={1} o={0.9} />
      {pop(t, le - 0.1) > 0 && <g opacity={pop(t, le - 0.1)}>
        <path d={`M 470 760 Q 640 640 ${780 - 0} 760`} stroke={AMB} strokeWidth={10} fill="none" strokeDasharray={`${360 * k(t, le, le + 0.6)} 400`} strokeLinecap="round" />
        <path d="M 760 720 L 800 770 L 740 784 Z" fill={AMB} opacity={k(t, le + 0.5, le + 0.7)} />
        <g transform={`translate(560 600) scale(${pop(t, le + 0.2)})`}><rect x={-200} y={-46} width={400} height={84} rx={40} fill="#0b1026" stroke={AMB} strokeWidth={4} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={AMB}>STILL AHEAD</text></g>
      </g>}
      <Sparkles t={t} at={an + 0.5} cx={420} cy={1000} n={14} c="#2ec27e" />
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
      <path d="M 300 0 L 360 240 L 300 240 L 420 520" stroke="#fff8d0" strokeWidth={10} fill="none" opacity={flash} />
      <rect width={W} height={H} fill="#fff" opacity={flash * 0.35} />
      <g transform={`translate(540 900) scale(${p})`}>
        <text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd3e6" letterSpacing={10}>NEW MYSTERY</text>
        <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#23</text>
      </g>
    </g>
  );
};
/* night garden: sky, moon, a fence, a hanging lantern on a post, lawn from y=1150 */
export const Garden: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="gd30" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0b1026" /><stop offset="100%" stopColor="#2a2a48" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#gd30)" />
    {Array.from({ length: 26 }, (_, i) => { const r = rn(i + 900); return <circle key={i} cx={r() * W} cy={180 + r() * 700} r={2 + r() * 2.5} fill="#fff" opacity={0.3 + 0.4 * Math.abs(Math.sin(t * 1.5 + i))} />; })}
    <circle cx={200} cy={380} r={70} fill="#f3f0dc" opacity={0.85} /><circle cx={226} cy={364} r={62} fill="#0f1430" opacity={0.85} />
    <rect x={0} y={1000} width={W} height={160} fill="#3a2c24" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${i * 96} 1160 L ${i * 96} 1010 L ${i * 96 + 40} 980 L ${i * 96 + 80} 1010 L ${i * 96 + 80} 1160 Z`} fill="#4a3a2e" stroke="#2a1e16" strokeWidth={4} />)}
    <rect y={1150} width={W} height={770} fill="#1f3a26" />
    {Array.from({ length: 40 }, (_, i) => { const r = rn(i + 40); const x = r() * W, y = 1180 + r() * 700; return <path key={i} d={`M ${x} ${y} q 6 -22 12 0 q 6 -18 12 0`} stroke="#2f5a38" strokeWidth={4} fill="none" />; })}
    <g transform="translate(980 0)"><rect x={-8} y={560} width={16} height={600} fill="#2d2d38" /><rect x={-40} y={540} width={80} height={30} fill="#40404c" /><path d="M -26 570 L 26 570 L 20 660 L -20 660 Z" fill="#ffe2a0" opacity={0.85 + 0.1 * Math.sin(t * 13)} />
      <Glow id="gl30" cx={0} cy={620} r={520} c={AMB} o={0.4} /></g>
  </g>
);
/* the hole: an open box-shaped pit in 3/4 view; d = dig progress 0..1 (opening grows, dark walls deepen) */
export const HX = 300, HY = 1330, HW = 380, HD = 100, SK = 70;
export const Hole: React.FC<{ d: number }> = ({ d }) => {
  if (d <= 0) return null;
  const w = HW * Math.min(1, 0.3 + 0.7 * d), x0 = HX + (HW - w) / 2, dp = HD * Math.min(1, 0.3 + 0.7 * d);
  const tl = [x0, HY], tr = [x0 + w, HY], br = [x0 + w + SK, HY + dp], bl = [x0 + SK, HY + dp];
  const deep = 90 * d;
  return (
    <g>
      <path d={`M ${tl[0]} ${tl[1]} L ${tr[0]} ${tr[1]} L ${br[0]} ${br[1]} L ${bl[0]} ${bl[1]} Z`} fill="#0a0806" />
      <path d={`M ${tl[0]} ${tl[1]} L ${tr[0]} ${tr[1]} L ${tr[0]} ${tr[1] + deep} L ${tl[0]} ${tl[1] + deep} Z`} fill="#4a2f1c" />
      <path d={`M ${tl[0]} ${tl[1]} L ${bl[0]} ${bl[1]} L ${bl[0]} ${Math.min(bl[1] + deep * 0.4, bl[1] + 30)} L ${tl[0]} ${tl[1] + deep} Z`} fill="#3a2414" />
      <path d={`M ${tl[0]} ${tl[1]} L ${tr[0]} ${tr[1]} L ${br[0]} ${br[1]} L ${bl[0]} ${bl[1]} Z`} fill="none" stroke="#6b4630" strokeWidth={8} />
    </g>
  );
};
export const DirtPile: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 0 Q -110 -120 0 -150 Q 110 -120 150 0 Z" fill="#6b4630" />
    <path d="M -90 -30 Q -60 -90 0 -110 Q -30 -60 -90 -30 Z" fill="#7d5538" />
    {[[-60, -40], [20, -80], [70, -30], [-10, -20]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={9} fill="#4a2f1c" />)}
  </g>
);
export const Spade: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-30} y={-40} width={60} height={16} rx={8} fill="#6b4630" />
    <rect x={-7} y={-30} width={14} height={300} fill="#8a5a3a" />
    <path d="M -38 260 L 38 260 L 32 350 Q 0 380 -32 350 Z" fill="#9aa3b5" stroke="#6b7385" strokeWidth={4} />
  </g>
);
const Dim: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; label: string; lx: number; ly: number }> = ({ x1, y1, x2, y2, p, label, lx, ly }) => p <= 0 ? null : (
  <g opacity={Math.min(1, p * 2)}>
    <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * Math.min(1, p)} y2={y1 + (y2 - y1) * Math.min(1, p)} stroke={AMB} strokeWidth={8} strokeLinecap="round" />
    <circle cx={x1} cy={y1} r={10} fill={AMB} /><circle cx={x1 + (x2 - x1) * Math.min(1, p)} cy={y1 + (y2 - y1) * Math.min(1, p)} r={10} fill={AMB} />
    <g transform={`translate(${lx} ${ly}) scale(${Math.min(1, p * 1.6)})`}><rect x={-150} y={-40} width={300} height={74} rx={36} fill="#0b1026" stroke={AMB} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill={AMB}>{label}</text></g>
  </g>
);
/* S4: Person 1 digs: spade goes in and out on a rhythm, the pit opens, the dirt pile grows; dimension lines on deep / wide / long */
const S_Dig: React.FC<{ t: number }> = ({ t }) => {
  const st = L(4).start, dg = wt(4, "digs"), de = wt(4, "deep"), wi = wt(4, "wide"), lo = wt(4, "long");
  const dig = k(t, dg - 0.2, de - 0.1), phase = Math.sin(t * 6);
  const digging = t > dg - 0.3 && t < de;
  const ra: [number, number] = digging ? [20 + 18 * phase, 50 - 20 * phase] : [10, 40];
  const px = 800, py = 1500, ps = 0.62, h = handR(ra);
  return (
    <g>
      <Garden t={t} />
      <DirtPile x={140} y={1420} s={0.3 + 0.8 * dig} />
      <Hole d={dig} />
      <Dim x1={HX + HW + SK + 30} y1={HY + HD} x2={HX + HW + SK + 30} y2={HY + HD + 120} p={k(t, de - 0.1, de + 0.4)} label="2 m DEEP" lx={360} ly={620} />
      <Dim x1={HX + SK} y1={HY + HD + 40} x2={HX + HW + SK} y2={HY + HD + 40} p={k(t, wi - 0.1, wi + 0.4)} label="2 m WIDE" lx={360} ly={730} />
      <Dim x1={HX - 40} y1={HY} x2={HX - 40 + SK} y2={HY + HD} p={k(t, lo - 0.1, lo + 0.4)} label="2 m LONG" lx={360} ly={840} />
      <g transform={`translate(${px} ${py}) scale(${ps})`}><Seeker uid="p130d" t={t} look={P1} blink={blinkAt(t, 1)} smile={0.4} brow={0.3} gazeX={-0.7} gazeY={0.6} tilt={digging ? 4 * phase : 0} nod={digging ? 6 : 0} rArm={ra} lArm={digging ? [30 + 10 * phase, 40] : [-6, 8]} /></g>
      <Spade x={px + ps * h.x} y={py + ps * h.y} r={digging ? 28 + 14 * phase : 18} s={0.7} />
      <Label x={px} y={py - ps * 1000} n={1} o={pop(t, st + 0.2)} />
      {digging && Array.from({ length: 5 }, (_, i) => { const r = rn(i + Math.floor(t * 3) * 7); const d = (t * 3) % 1; return <circle key={i} cx={560 - d * 300 * r()} cy={1340 - Math.sin(d * Math.PI) * 140 * (0.5 + r())} r={10} fill="#6b4630" />; })}
    </g>
  );
};
/* S5: by the pit: Person 2 (left) "8 m³ OF DIRT!", Person 3 (right) "ONLY 4!" */
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const sy = wt(5, "says"), ei = wt(5, "eight"), fo = wt(5, "four");
  return (
    <g>
      <Garden t={t} />
      <DirtPile x={540} y={1250} s={0.7} />
      <Hole d={1} />
      <g transform="translate(170 1700) scale(0.66)"><Seeker uid="p2r30" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.8} brow={0.7} wide={0.3} gazeX={0.6} mouthOpen={t > sy - 0.2 && t < ei + 0.9 ? 0.3 : 0} rArm={t > sy - 0.3 ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={170} y={1000} n={2} o={0.9} />
      <g transform="translate(910 1700) scale(0.66)"><Seeker uid="p3r30" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.2} brow={-0.4} gazeX={-0.6} mouthOpen={t > fo - 0.6 && t < fo + 0.5 ? 0.3 : 0} lArm={t > fo - 0.6 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={910} y={1000} n={3} o={0.9} />
      {pop(t, ei - 0.1) > 0 && <g transform={`translate(330 640) scale(${pop(t, ei - 0.1)})`}><rect x={-240} y={-90} width={480} height={170} rx={50} fill="#fff" /><path d="M -80 80 L -110 150 L -30 80 Z" fill="#fff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#0b1026">8 m³ DIRT!</text></g>}
      {pop(t, fo - 0.3) > 0 && <g transform={`translate(760 840) scale(${pop(t, fo - 0.3)})`}><rect x={-210} y={-90} width={420} height={170} rx={50} fill="#7aa2ff" /><path d="M 60 80 L 110 150 L 120 80 Z" fill="#7aa2ff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#fff">ONLY 4!</text></g>}
    </g>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => {
  const a = vote ? L(7).start : L(6).start;
  const sun = vote ? k(t, a, a + 2.5) : 0;
  return (
    <g>
      <Garden t={t} />
      <rect y={1150} width={W} height={770} fill="#ff9a3c" opacity={0.2 * sun} />
      <rect width={W} height={H} fill="#ffcf6a" opacity={0.1 * sun} />
      <Hole d={1} />
      {[{ x: 160, l: P1, n: 1 }, { x: 540, l: P2, n: 2 }, { x: 920, l: P3, n: 3 }].map((p, i) => (
        <g key={i}>
          <g transform={`translate(${p.x} 1760) scale(0.5)`}><Seeker uid={`q30${i}${vote ? "v" : ""}`} t={t} look={p.l} blink={blinkAt(t, 4 + i)} gazeY={-0.5} gazeX={(1 - i) * 0.4} brow={0.5} smile={0.3} rArm={i === 1 ? [-20 - 10 * Math.sin(t * 3), 120] : [-6, 8]} /></g>
          <Label x={p.x} y={1210} n={p.n} o={0.9} />
        </g>
      ))}
    </g>
  );
};
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, p = pop(t, a, 0.45);
  if (t < a || t > L(7).start + 0.2) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 470, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.92)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "40px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 74, fontWeight: 900, lineHeight: 1.1, marginTop: 10 }}>HOW MUCH DIRT IS IN THE HOLE?</div>
    <div style={{ color: "#fff", fontSize: 40, fontWeight: 700, marginTop: 18 }}>2 m deep · 2 m wide · 2 m long</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  if (t < a - 0.1) return null;
  const opts = ["8 m³", "4 m³", "None"];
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
      {sol ? "RIDDLE #22 · THE ANSWER" : `DAY 23 · 9:${String(10 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE GARDEN · RIDDLE #23`}</span>
  </div>;
};

export const RiddleAnim1130: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Swap t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Leader t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Dig t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Argue t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(6), b: RIDDLE1130_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1130_DUR - 0.6, RIDDLE1130_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.4} b={b(0)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={wt(1, "take")} b={b(1)} top={260} bg="#0b1026" fg="#7aa2ff" border="4px solid #7aa2ff" size={42}>YOU TAKE THEIR PLACE</Card>
      <Card font={FONT} t={t} a={wt(2, "answer")} b={b(2)} top={260} bg="#2ec27e" size={50}>THE ANSWER: SECOND</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={b(4)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={42}>CLUE 1 · A HOLE IN THE GARDEN</Card>
      <Card font={FONT} t={t} a={wt(4, "deep")} b={b(4)} top={370} bg="#0b1026" fg="#7aa2ff" border="4px solid #7aa2ff" size={40}>CLUE 2 · 2 m × 2 m × 2 m</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.88)" size={58} top={1580} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1130riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
