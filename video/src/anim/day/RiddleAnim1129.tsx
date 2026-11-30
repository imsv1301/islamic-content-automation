import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1129riddle-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Rain, W, H } from "./AnimKit";
import { Night, Label, Rooster, Barn, Egg, PEAK } from "./RiddleAnim1124";

/* Solve by Sunrise · 29 Nov 2026 · Riddle #21 solution (neither: roosters don't lay eggs, only hens do) + Riddle #22
   "Person 1 overtakes the runner in second place: what place is Person 1 in now?" (answer: second).
   Mystery palette (night, amber, rain, stadium floodlights). Ordinary people with faces, named only Person 1/2/3. No salam. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1129_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";
const P1: Look = { beard: true, cap: null, top: "#e07a2f", topD: "#b85f1f", pants: "#2c3446", shawl: false, hair: "#2a1d14" };
const P2: Look = { beard: false, cap: null, hijab: "#8a3b4f", top: "#c0788a", topD: "#9b5a6b", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const P3: Look = { beard: false, cap: null, top: "#3f7d6b", topD: "#2f5f51", pants: "#22262e", shawl: false, hair: "#120c08", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };
const RA: Look = { beard: false, cap: null, top: "#3a6ea5", topD: "#2c5580", pants: "#1d2333", shawl: false, hair: "#1a120c", skin: ["#e3b58e", "#c99a72", "#a77850"] };
const RB: Look = { beard: false, cap: null, top: "#7d5ba6", topD: "#5f4580", pants: "#1d2333", shawl: false, hair: "#24170f", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };

/* a hen: cream body, small comb, origin = feet */
const Hen: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean; sit?: number }> = ({ x, y, s = 1, t, flip, sit = 0 }) => {
  const bob = Math.sin(t * 2.6) * 3, blink = blinkAt(t, 21);
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${flip ? -s : s},${s})`}>
      {sit < 0.5 && [-12, 12].map((lx, i) => <g key={i}><rect x={lx - 4} y={-50} width={8} height={48} fill="#e0a530" /><path d={`M ${lx - 14} 0 L ${lx} -5 L ${lx + 16} 0`} stroke="#e0a530" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
      <path d="M -60 -80 Q -95 -120 -80 -140 Q -60 -110 -40 -100 Z" fill="#d8c3a0" />
      <ellipse cx={0} cy={-90 + 30 * sit} rx={66} ry={50} fill="#f1e4c8" />
      <path d="M -30 -95 Q 0 -60 40 -88 Q 10 -50 -30 -70 Z" transform={`translate(0 ${30 * sit})`} fill="#d8c3a0" />
      <g transform={`translate(44 ${-138 + 30 * sit}) rotate(${Math.sin(t * 1.7) * 6})`}>
        <circle cx={0} cy={0} r={26} fill="#f1e4c8" />
        <path d="M -12 -22 q 5 -14 10 -2 q 5 -14 10 -2 Z" fill="#e5383b" />
        <path d="M 22 -6 L 40 0 L 22 6 Z" fill="#f2b632" />
        <path d="M 20 8 q 4 12 -3 14 q -5 -5 3 -14" fill="#e5383b" />
        <ellipse cx={8} cy={-4} rx={4} ry={5 * (1 - blink)} fill="#111" />
      </g>
    </g>
  );
};
const Farm: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="fm29" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0d1230" /><stop offset="100%" stopColor="#3a3350" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#fm29)" />
    <circle cx={860} cy={360} r={60} fill="#f3f0dc" opacity={0.8} />
    <path d="M 0 1180 Q 300 1110 600 1170 T 1080 1140 L 1080 1920 L 0 1920 Z" fill="#23402e" />
    <rect y={1440} width={W} height={480} fill="#1c3326" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={20 + i * 160} y={1330} width={14} height={110} fill="#6b4630" />)}
    <rect x={0} y={1355} width={W} height={10} fill="#6b4630" />
    <Glow id="fg29" cx={540} cy={1300} r={600} c={AMB} o={0.18} />
  </g>
);
const XMark: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -70 -70 L 70 70 M 70 -70 L -70 70" stroke="#e5383b" strokeWidth={26} strokeLinecap="round" /></g>
);

/* S0: recap: the rooster on the barn peak, an egg wobbling, "?" */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const eg = wt(0, "egg"), ro = wt(0, "roll");
  return (
    <g>
      <Barn t={t} storm={0.4} />
      <Rain t={t} n={35} o={0.25} />
      <Rooster x={PEAK.x + 110} y={PEAK.y - 4} s={0.7} t={t} crow={0} />
      {pop(t, eg - 0.1) > 0 && <Egg x={PEAK.x} y={PEAK.y - 4} r={Math.sin(t * 9) * 10} s={pop(t, eg - 0.1)} />}
      {pop(t, ro - 0.1) > 0 && <text x={PEAK.x} y={PEAK.y - 140 - 10 * Math.sin(t * 3)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150 * pop(t, ro - 0.1)} fill={AMB}>?</text>}
    </g>
  );
};
/* S1: "Neither!": rooster on the left gets a red X on "not"; the hen on the right sits on her nest and an egg pops out on "hens" */
const S_HenRooster: React.FC<{ t: number }> = ({ t }) => {
  const ne = wt(1, "neither"), no = wt(1, "not"), he = wt(1, "hens");
  const sit = k(t, he - 0.6, he - 0.2), egg = pop(t, he, 0.45);
  return (
    <g>
      <Farm t={t} />
      <Rooster x={290} y={1430} s={1.0} t={t} crow={t > ne && t < ne + 0.7 ? 0.8 : 0} />
      {pop(t, no - 0.1) > 0 && <g><XMark x={290} y={1050} s={pop(t, no - 0.1)} /><g transform={`translate(290 870) scale(${pop(t, no)})`}><rect x={-170} y={-50} width={340} height={90} rx={40} fill="#e5383b" /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#fff">NO EGGS</text></g></g>}
      <ellipse cx={780} cy={1430} rx={150} ry={36} fill="#c9a25a" /><ellipse cx={780} cy={1420} rx={120} ry={22} fill="#8a6a30" />
      <Hen x={780} y={1440} s={1.05} t={t} sit={sit} flip />
      {egg > 0 && <g><Egg x={890} y={1440 - 40 * Math.sin(Math.min(1, (t - he) * 2) * Math.PI) * (t - he < 0.5 ? 1 : 0)} s={1.2 * egg} /><Sparkles t={t} at={he + 0.1} cx={890} cy={1380} n={10} /></g>}
      {pop(t, he - 0.1) > 0 && <g transform={`translate(780 870) scale(${pop(t, he - 0.1)})`}><rect x={-210} y={-50} width={420} height={90} rx={40} fill="#2ec27e" /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#fff">ONLY HENS!</text></g>}
    </g>
  );
};
/* S2: back on the roof: the peak is empty, the rooster just crows; "NO EGG TO ROLL" */
const S_Empty: React.FC<{ t: number }> = ({ t }) => {
  const nr = wt(2, "no"), ne = wt(2, "neither");
  return (
    <g>
      <g transform="translate(540 760) scale(1.5) translate(-540 -760)"><Barn t={t} storm={0.2} /></g>
      <Rooster x={PEAK.x + 30} y={PEAK.y - 8} s={0.95} t={t} crow={k(t, nr, nr + 0.4) * (1 - k(t, ne, ne + 0.4))} />
      {[-1, 1].map((d) => <g key={d} opacity={0.35 + 0.15 * Math.sin(t * 4)}><path d={`M ${PEAK.x + d * 120} ${PEAK.y + 60} L ${PEAK.x + d * 380} ${PEAK.y + 190}`} stroke="#8a90a8" strokeWidth={12} strokeDasharray="20 22" strokeLinecap="round" /><XMark x={PEAK.x + d * 330} y={PEAK.y + 260} s={0.45} /></g>)}
      <Sparkles t={t} at={ne + 0.2} cx={540} cy={560} n={14} c="#2ec27e" />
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
      <path d="M 700 0 L 640 220 L 700 220 L 600 480" stroke="#fff8d0" strokeWidth={10} fill="none" opacity={flash} />
      <rect width={W} height={H} fill="#fff" opacity={flash * 0.35} />
      <g transform={`translate(540 900) scale(${p})`}>
        <text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd3e6" letterSpacing={10}>NEW MYSTERY</text>
        <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#22</text>
      </g>
    </g>
  );
};
/* night stadium: floodlights, stands, a red track with 3 lanes; `run` scrolls the lane marks; finish = x of the finish line */
export const Stadium: React.FC<{ t: number; run?: number; finish?: number }> = ({ t, run = 1, finish }) => (
  <g>
    <defs><linearGradient id="sd29" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0b1026" /><stop offset="100%" stopColor="#1f2140" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#sd29)" />
    {[180, 900].map((x, i) => <g key={i}><rect x={x - 8} y={300} width={16} height={700} fill="#2d2d38" /><rect x={x - 70} y={270} width={140} height={50} rx={8} fill="#3a3a48" />{[0, 1, 2].map((j) => <circle key={j} cx={x - 44 + j * 44} cy={295} r={14} fill="#fff6d8" />)}<Glow id={`fl29${i}`} cx={x} cy={300} r={420} c="#fff2c4" o={0.35} /></g>)}
    <rect x={0} y={880} width={W} height={260} fill="#191b33" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={20 + (i % 20) * 54} cy={920 + Math.floor(i / 20) * 70 + Math.sin(t * 5 + i) * 3} r={16} fill={["#e07a2f", "#7aa2ff", "#2ec27e", "#c0788a"][i % 4]} opacity={0.5} />)}
    <rect x={0} y={1140} width={W} height={20} fill="#ffffff" opacity={0.6} />
    <rect y={1160} width={W} height={560} fill="#9c3a2e" />
    {[1300, 1450].map((y) => <rect key={y} x={0} y={y} width={W} height={8} fill="#fff" opacity={0.75} />)}
    {[1230, 1380, 1540].map((y, i) => Array.from({ length: 6 }, (_, j) => <rect key={`${i}${j}`} x={(((j * 240 - t * 900 * run) % 1440) + 1440) % 1440 - 180} y={y} width={90} height={6} fill="#fff" opacity={0.25} />))}
    <rect y={1720} width={W} height={200} fill="#23402e" />
    {finish !== undefined && <g transform={`translate(${finish} 0)`}>{Array.from({ length: 18 }, (_, i) => <rect key={i} x={(i % 2) * 22} y={1160 + Math.floor(i / 2) * 62} width={22} height={62} fill={(Math.floor(i / 2) + i) % 2 ? "#111" : "#fff"} />)}<rect x={-6} y={780} width={10} height={940} fill="#ddd" /><rect x={-6} y={780} width={60} height={26} fill={AMB} /><text x={40} y={760} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#fff">FINISH</text></g>}
  </g>
);
export const Badge: React.FC<{ x: number; y: number; txt: string; c: string; s?: number }> = ({ x, y, txt, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={52} fill={c} stroke="#fff" strokeWidth={6} /><text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={txt.length > 2 ? 36 : 54} fill="#fff">{txt}</text></g>
);
/* a running figure (front-on rig): bobbing, arms pumping */
export const Runner: React.FC<{ uid: string; t: number; x: number; y: number; s: number; look: Look; seed: number; smile?: number }> = ({ uid, t, x, y, s, look, seed, smile = 0.5 }) => {
  const ph = t * 11 + seed, sw = Math.sin(ph) * 28;
  return <g transform={`translate(${x} ${y - Math.abs(Math.sin(ph)) * 16}) scale(${s})`}><Seeker uid={uid} t={t} look={look} blink={blinkAt(t, seed)} smile={smile} brow={0.4} gazeX={0.8} wide={0.2} tilt={6} lArm={[-35 + sw, 85]} rArm={[-35 - sw, 85]} /></g>;
};
/* S4: the race: leader far ahead (1ST), a runner in 2ND, Person 1 behind; on "overtakes" Person 1 passes the 2ND runner; the finish line slides in */
const S_Race: React.FC<{ t: number }> = ({ t }) => {
  const st = L(4).start, ov = wt(4, "overtakes"), fin = wt(4, "finish"), sec = wt(4, "second");
  const pass = k(t, ov - 0.2, ov + 1.3);
  const p1x = interp(pass, [0, 1], [230, 690]) + 20 * Math.sin(t * 1.3), r2x = interp(pass, [0, 1], [560, 470]) + 15 * Math.sin(t * 1.1 + 1);
  const finX = interp(k(t, fin - 0.3, L(4).end + 0.3), [0, 1], [1250, 960]);
  return (
    <g>
      <Stadium t={t} finish={finX} />
      <Rain t={t} n={30} o={0.2} />
      <Runner uid="ra29" t={t} x={880 + 10 * Math.sin(t)} y={1290} s={0.4} look={RA} seed={3} />
      <Badge x={880} y={860} txt="1ST" c="#d4a017" s={0.75} />
      <Runner uid="rb29" t={t} x={r2x} y={1440} s={0.46} look={RB} seed={7} smile={0.2} />
      <Badge x={r2x} y={960} txt="2ND" c="#7aa2ff" s={0.75} />
      <Runner uid="p129" t={t} x={p1x} y={1600} s={0.52} look={P1} seed={1} smile={0.3 + 0.6 * pass} />
      <Label x={p1x} y={1100} n={1} o={pop(t, st + 0.2)} />
      {pass > 0.7 && <Badge x={p1x} y={1010} txt="?" c={AMB} s={0.8 * pop(t, ov + 1.0)} />}
      {t > sec - 0.2 && t < sec + 1.2 && <circle cx={r2x} cy={960} r={70 + 20 * Math.sin(t * 12)} fill="none" stroke="#7aa2ff" strokeWidth={8} />}
      {pass > 0.2 && pass < 0.95 && Array.from({ length: 5 }, (_, i) => <rect key={i} x={p1x - 140 - i * 40} y={1300 + i * 40} width={90 - i * 12} height={6} rx={3} fill="#fff" opacity={0.5 - i * 0.08} />)}
    </g>
  );
};
/* S5: trackside: Person 2 shouts "1ST NOW!", Person 3 "NO WAY!" */
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const p2 = wt(5, "first"), p3 = wt(5, "way");
  return (
    <g>
      <Stadium t={t} run={0.15} />
      <Rain t={t} n={40} o={0.3} />
      <g transform="translate(300 1700) scale(0.85)"><Seeker uid="p2r29" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.9} brow={0.7} wide={0.3} gazeX={0.6} mouthOpen={t > wt(5, "shouts") - 0.2 && t < p2 + 0.5 ? 0.35 : 0} rArm={t > wt(5, "shouts") - 0.3 ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={300} y={850} n={2} o={0.9} />
      <g transform="translate(790 1700) scale(0.85)"><Seeker uid="p3r29" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.2} brow={-0.4} gazeX={-0.6} mouthOpen={t > p3 - 0.5 && t < p3 + 0.5 ? 0.3 : 0} rArm={t > p3 - 0.5 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={790} y={850} n={3} o={0.9} />
      {pop(t, wt(5, "shouts") + 0.2) > 0 && <g transform={`translate(300 600) scale(${pop(t, wt(5, "shouts") + 0.2)})`}><rect x={-210} y={-90} width={420} height={170} rx={50} fill="#fff" /><path d="M -20 80 L 10 140 L 40 80 Z" fill="#fff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#0b1026">1ST NOW!</text></g>}
      {pop(t, p3 - 0.3) > 0 && <g transform={`translate(780 600) scale(${pop(t, p3 - 0.3)})`}><rect x={-210} y={-90} width={420} height={170} rx={50} fill="#7aa2ff" /><path d="M -20 80 L 10 140 L 40 80 Z" fill="#7aa2ff" /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#fff">NO WAY!</text></g>}
    </g>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => {
  const a = vote ? L(7).start : L(6).start;
  const sun = vote ? k(t, a, a + 2.5) : 0;
  return (
    <g>
      <Night t={t} lamp={1 - sun} />
      <Rain t={t} n={40} o={0.25 * (1 - sun)} />
      <rect y={1200} width={W} height={720} fill="#ff9a3c" opacity={0.25 * sun} />
      <rect y={1000} width={W} height={920} fill="#ffcf6a" opacity={0.18 * sun} />
      {[{ x: 200, l: P1, n: 1 }, { x: 540, l: P2, n: 2 }, { x: 880, l: P3, n: 3 }].map((p, i) => (
        <g key={i}>
          <g transform={`translate(${p.x} 1640) scale(0.62)`}><Seeker uid={`q29${i}${vote ? "v" : ""}`} t={t} look={p.l} blink={blinkAt(t, 4 + i)} gazeY={-0.6} gazeX={(1 - i) * 0.4} brow={0.5} smile={0.3} rArm={i === 1 ? [-20 - 10 * Math.sin(t * 3), 120] : [-6, 8]} /></g>
          <Label x={p.x} y={1030} n={p.n} o={0.9} />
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
    <div style={{ color: AMB, fontSize: 74, fontWeight: 900, lineHeight: 1.1, marginTop: 10 }}>WHAT PLACE IS PERSON 1 IN NOW?</div>
    <div style={{ color: "#fff", fontSize: 40, fontWeight: 700, marginTop: 18 }}>Person 1 overtook the runner in 2nd place</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  if (t < a - 0.1) return null;
  const opts = ["First", "Second", "Third"];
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
      {sol ? "RIDDLE #21 · THE ANSWER" : `DAY 22 · 8:${String(40 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE STADIUM · RIDDLE #22`}</span>
  </div>;
};

export const RiddleAnim1129: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_HenRooster t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Empty t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Race t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Argue t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(6), b: RIDDLE1129_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1129_DUR - 0.6, RIDDLE1129_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.4} b={b(0)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={wt(1, "roosters")} b={b(1)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>ROOSTERS DON'T LAY EGGS</Card>
      <Card font={FONT} t={t} a={wt(2, "answer")} b={b(2)} top={260} bg="#2ec27e" size={50}>THE ANSWER: NEITHER</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={b(4)} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={42}>CLUE 1 · A BIG RACE</Card>
      <Card font={FONT} t={t} a={wt(4, "overtakes")} b={b(4)} top={370} bg="#0b1026" fg="#7aa2ff" border="4px solid #7aa2ff" size={40}>CLUE 2 · PASSES THE 2ND RUNNER</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.88)" size={58} top={1580} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1129riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
