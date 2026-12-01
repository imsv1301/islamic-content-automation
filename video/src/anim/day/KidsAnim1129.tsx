import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1129kids-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";

/* Islam for Little Ones · 29 Nov 2026 "Help a hurt friend!" (Sahih al-Bukhari 6011, Hazrat Nu'man bin Bashir Radi Allahu
   Anhu: the believers in their mercy, love and kindness are like one body; when one part is unwell, the whole body shares
   the sleeplessness and fever). Cast: ordinary kids + Mum, with faces. When he ﷺ is mentioned: the REAL Green Dome photo
   only (Pixabay 112360 courtyard frame, d1113/dome_s). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1129_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";
const KID: Look = { kid: true, beard: false, cap: null, top: "#ff7a00", topD: "#d96400", pants: "#2b3a67", shawl: false, hair: "#24170f" };
const SIS: Look = { kid: true, beard: false, cap: null, hijab: "#ff5d8f", top: "#ffd23f", topD: "#e0b520", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const FR1: Look = { kid: true, beard: false, cap: null, top: "#3a86ff", topD: "#2a6ad6", pants: "#3d405b", shawl: false, hair: "#120c08", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };
const FR3: Look = { kid: true, beard: false, cap: null, top: "#2ec4b6", topD: "#21a396", pants: "#3d405b", shawl: false, hair: "#3a2414", skin: ["#e3b58e", "#c99a72", "#a77850"] };
const FR4: Look = { kid: true, beard: false, cap: null, hijab: "#7b61ff", top: "#c9bdff", topD: "#a99cf0", shawl: false, long: true, skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };
const MUM: Look = { beard: false, cap: null, hijab: "#2e7d5b", top: "#9fd8b9", topD: "#7fbf9c", shawl: false, long: true, skin: ["#e6bd98", "#cf9d76", "#ad7b55"] };

const BIRDS = Array.from({ length: 7 }, (_, i) => ({ y: 260 + i * 55, sp: 90 + i * 12, ph: i * 0.9, s: 0.7 + (i % 3) * 0.2 }));
const S_Dome: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${100 + i * 120} -40 L ${170 + i * 120} -40 L ${260 + i * 130} 1920 L ${40 + i * 110} 1920 Z`} fill="#fff6d0" opacity={0.05 + 0.04 * Math.sin(t * 1.5 + i)} />)}
    {BIRDS.map((b, i) => { const x = ((t - 3) * b.sp + i * 160) % 1300 - 100, flap = Math.sin(t * 9 + b.ph) * 12; return <path key={i} transform={`translate(${x} ${b.y + Math.sin(t + i) * 10}) scale(${b.s})`} d={`M -24 ${flap} Q -12 -6 0 0 Q 12 -6 24 ${flap}`} stroke="#3a3a3a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  </g>
);
/* a sunny park: sky, trees, grass from y=1250 */
export const Park: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="pk29" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8ecae6" /><stop offset="100%" stopColor="#e8f7ff" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#pk29)" />
    <circle cx={900} cy={300} r={80} fill="#ffd23f" /><circle cx={900} cy={300} r={110 + 6 * Math.sin(t * 2)} fill="#ffd23f" opacity={0.25} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={((t * 25 + i * 420) % 1400) - 150} cy={260 + i * 110} rx={110} ry={36} fill="#fff" opacity={0.95} />)}
    <path d="M 0 1000 Q 270 920 540 990 T 1080 960 L 1080 1300 L 0 1300 Z" fill="#a7d98b" />
    {[[120, 1010], [960, 990], [700, 980]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.2 + i) * 1.5})`}><rect x={-14} y={-20} width={28} height={140} fill="#8a5a3a" /><circle cy={-80} r={95} fill="#52b788" /><circle cx={-50} cy={-40} r={60} fill="#40a072" /><circle cx={50} cy={-50} r={60} fill="#5fc08f" /></g>)}
    <rect y={1250} width={W} height={670} fill="#8fd16a" />
    {Array.from({ length: 12 }, (_, i) => { const r = rn(i + 60); return <g key={i} transform={`translate(${r() * W} ${1600 + r() * 300})`}><circle r={10} fill={i % 2 ? "#ff8fab" : "#ffd23f"} /><circle r={4} fill="#fff" /></g>; })}
  </g>
);
const Burst: React.FC<{ x: number; y: number; s: number; txt: string; c?: string }> = ({ x, y, s, txt, c = "#e63946" }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 -40 L -110 -80 L -80 -50 L -40 -100 L -10 -60 L 40 -96 L 60 -52 L 120 -76 L 110 -26 L 160 0 L 112 30 L 130 76 L 70 56 L 30 96 L 0 56 L -50 90 L -66 46 L -140 60 L -110 10 Z" fill="#fff" stroke={c} strokeWidth={8} />
    <text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill={c}>{txt}</text>
  </g>
);
const Plaster: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-20} width={120} height={40} rx={20} fill="#f2c49b" stroke="#d29b6c" strokeWidth={3} />
    <rect x={-20} y={-14} width={40} height={28} rx={6} fill="#fbe3c8" />
    {[-44, -34, 34, 44].map((dx, i) => <circle key={i} cx={dx} cy={(i % 2) * 8 - 4} r={2.5} fill="#d29b6c" />)}
  </g>
);
/* the hurt friend lying/sitting on the grass: the rig rotated about the feet; up=0 lying (−78°) .. 1 standing */
const Fallen: React.FC<{ t: number; x: number; y: number; s: number; up: number; uid: string; sad: number; tear?: number; lArm?: [number, number]; rArm?: [number, number] }> = ({ t, x, y, s, up, uid, sad, tear = 0, lArm = [-6, 8], rArm = [-6, 8] }) => (
  <g transform={`translate(${x} ${y}) rotate(${-78 * (1 - up)}) scale(${s})`}>
    <Seeker uid={uid} t={t} look={FR1} blink={blinkAt(t, 9)} smile={0.6 - 1.4 * sad} brow={-0.2 + 0.9 * sad} closed={sad > 0.9 ? 0.3 : 0} tear={tear} gazeX={0.3} lArm={lArm} rArm={rArm} />
  </g>
);
/* knee position of a Fallen rig in scene coordinates */
const knee = (x: number, y: number, s: number, up: number) => { const a = (-78 * (1 - up) * Math.PI) / 180, px = -28, py = -230; return { x: x + s * (px * Math.cos(a) - py * Math.sin(a)), y: y + s * (px * Math.sin(a) + py * Math.cos(a)) }; };

/* L0: the friend runs across the park, trips on "fell" and lands on the grass; "OUCH!" on "ouch"; our kid gasps */
const S_Fall: React.FC<{ t: number }> = ({ t }) => {
  const ou = wt(0, "ouch"), fe = wt(0, "fell"), kn = wt(0, "knee");
  const run = k(t, 0, fe), fall = k(t, fe - 0.1, fe + 0.35);
  const fx = interp(run, [0, 1], [1000, 820]) - 60 * fall, fy = 1500;
  const kp = knee(fx, fy, 0.62, 1 - fall);
  return (
    <g>
      <Park t={t} />
      <g transform="translate(140 1720) scale(0.8)"><Seeker uid="k29a" t={t} look={KID} blink={blinkAt(t, 1)} smile={0.7 - 1.2 * fall} wide={0.8 * fall} brow={0.2 + 0.7 * fall} gazeX={0.8} mouthOpen={fall > 0.5 && t < kn + 0.6 ? 0.35 : 0} lArm={fall > 0.5 ? [-60, 60] : [-6, 8]} rArm={[-6, 8]} /></g>
      <g transform={`translate(0 ${fall < 1 ? -Math.abs(Math.sin(t * 11)) * 14 * (1 - fall) : 0})`}>
        <Fallen t={t} x={fx} y={fy} s={0.62} up={1 - fall} uid="f29a" sad={fall} tear={k(t, kn, kn + 1.2)} lArm={fall < 1 ? [-30 + 25 * Math.sin(t * 11), 70] : [10, 100]} rArm={fall < 1 ? [-30 - 25 * Math.sin(t * 11), 70] : [-6, 8]} />
      </g>
      <path d="M 720 1510 q 20 -40 40 0 q 20 -40 40 0" stroke="#5a8f3d" strokeWidth={8} fill="none" />
      {t > kn - 0.2 && <circle cx={kp.x} cy={kp.y} r={18 + 4 * Math.sin(t * 8)} fill="#e63946" opacity={0.75} />}
      <Burst x={700} y={860} s={pop(t, ou - 0.1) * (t < fe ? 1 : 1 - k(t, fe + 0.6, fe + 0.9))} txt="OUCH!" />
      {fall > 0.6 && <Burst x={720} y={860} s={pop(t, fe + 0.6)} txt="MY KNEE!" c="#3a86ff" />}
    </g>
  );
};
/* L2: five friends hold hands = one body; on "hurts" the friend at the end gets a red spot and a wave of "ouch" runs
   along the joined hands so everyone winces; on "whole" hearts rise from all of them */
const S_OneBody: React.FC<{ t: number }> = ({ t }) => {
  const be = wt(2, "believers"), on = wt(2, "one"), hu = wt(2, "hurts"), wh = wt(2, "whole");
  const looks = [KID, FR3, SIS, FR4, FR1];
  return (
    <g>
      <Park t={t} />
      {pop(t, on - 0.1) > 0 && <g transform={`translate(540 820) scale(${pop(t, on - 0.1)})`}><rect x={-260} y={-62} width={520} height={116} rx={56} fill="#7b61ff" /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#fff">ONE BODY!</text></g>}
      {looks.map((lk, i) => {
        const x = 120 + i * 210, ripple = k(t, hu + 0.15 + (4 - i) * 0.16, hu + 0.45 + (4 - i) * 0.16), wince = ripple * (1 - k(t, wh + 0.4, wh + 1.0));
        const hold = k(t, be - 0.3 + i * 0.08, be + 0.2 + i * 0.08);
        return <g key={i} transform={`translate(${x} ${1720 - wince * 10}) scale(0.6)`}><Seeker uid={`ob29${i}`} t={t} look={lk} blink={blinkAt(t, 20 + i)} smile={0.9 - 1.3 * wince} brow={0.1 + 0.8 * wince} gazeX={i === 4 ? 0 : 0.6} lArm={i > 0 ? [-6 + 40 * hold, 8 - 30 * hold] : [-6, 8]} rArm={i < 4 ? [-6 + 40 * hold, 8 - 30 * hold] : [-6, 8]} /></g>;
      })}
      {t > hu - 0.2 && <circle cx={960} cy={1600} r={14 + 3 * Math.sin(t * 9)} fill="#e63946" opacity={0.85 * (1 - k(t, wh + 0.6, wh + 1.2))} />}
      {[0, 1, 2, 3].map((i) => { const d = k(t, hu + 0.15 + (3.5 - i) * 0.16, hu + 0.55 + (3.5 - i) * 0.16); return d > 0 && d < 1 && <circle key={i} cx={225 + i * 210} cy={1500} r={30 + 50 * d} fill="none" stroke="#ff7a00" strokeWidth={8} opacity={1 - d} />; })}
      {Array.from({ length: 10 }, (_, i) => { const d = t - wh - (i % 5) * 0.12; return d > 0 && <Heart key={i} x={120 + (i % 5) * 210 + (i > 4 ? 30 : -20)} y={1180 - d * 240} s={0.55} o={Math.max(0, 1 - d / 1.6)} />; })}
    </g>
  );
};
/* L3: we all run to help: our kid runs in and holds out a hand; the sister runs in with a plaster that sticks on the knee */
const S_Help: React.FC<{ t: number }> = ({ t }) => {
  const ru = wt(3, "run"), ha = wt(3, "hand"), si = wt(3, "sister"), pl = wt(3, "plaster");
  const kin = k(t, ru - 0.4, ru + 0.5), sin = k(t, si - 0.6, si + 0.3), stick = k(t, pl - 0.1, pl + 0.4);
  const fx = 760, fy = 1500, up = 0.25 + 0.15 * k(t, ha, ha + 0.5);
  const kp = knee(fx, fy, 0.62, up);
  const kx = interp(kin, [0, 1], [-160, 170]), sx = interp(sin, [0, 1], [1260, 960]);
  return (
    <g>
      <Park t={t} />
      <Fallen t={t} x={fx} y={fy} s={0.62} up={up} uid="f29b" sad={0.7 - 0.4 * stick} lArm={t > ha ? [-60, 20] : [10, 100]} />
      <g transform={`translate(${kx} ${1720 - (kin > 0 && kin < 1 ? Math.abs(Math.sin(t * 11)) * 14 : 0)}) scale(0.8)`}><Seeker uid="k29b" t={t} look={KID} blink={blinkAt(t, 2)} smile={0.6} brow={0.5} gazeX={0.8} gazeY={0.4} rArm={t > ha - 0.3 ? [-75, -5] : [-30 + 25 * Math.sin(t * 11), 70]} lArm={[-30 - 25 * Math.sin(t * 11), 70]} /></g>
      <g transform={`translate(${sx} ${1720 - (sin > 0 && sin < 1 ? Math.abs(Math.sin(t * 11 + 1)) * 14 : 0)}) scale(0.72)`}><Seeker uid="s29b" t={t} look={SIS} blink={blinkAt(t, 3)} smile={0.7} brow={0.4} gazeX={-0.8} gazeY={0.4} lArm={t > pl - 0.4 ? [-60, 30] : [-40, 60]} rArm={[-6, 8]} /></g>
      {stick < 1 ? <Plaster x={interp(stick, [0, 1], [sx - 150, kp.x])} y={interp(stick, [0, 1], [1380, kp.y]) - 120 * Math.sin(stick * Math.PI)} r={360 * stick} s={1.2 - 0.3 * stick} /> : <Plaster x={kp.x} y={kp.y} s={0.9} r={-80 * (1 - up)} />}
      <Sparkles t={t} at={pl + 0.4} cx={kp.x} cy={kp.y} n={10} />
      {pop(t, ha - 0.1) > 0 && <g transform={`translate(300 820) scale(${pop(t, ha - 0.1)})`}><rect x={-200} y={-56} width={400} height={100} rx={46} fill="#ff7a00" /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#fff">MY HAND</text></g>}
      {pop(t, pl - 0.1) > 0 && <g transform={`translate(800 820) scale(${pop(t, pl - 0.1)})`}><rect x={-200} y={-56} width={400} height={100} rx={46} fill="#ff5d8f" /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#fff">A PLASTER</text></g>}
    </g>
  );
};
/* L4: Mum raises her hands in dua; little stars drift up; the kids sit/stay close; friend sits up more on "better" */
const S_Dua: React.FC<{ t: number }> = ({ t }) => {
  const du = wt(4, "dua"), st = wt(4, "stay"), be = wt(4, "better");
  const up = 0.4 + 0.25 * k(t, be - 0.3, be + 0.4);
  const fx = 700, fy = 1500, kp = knee(fx, fy, 0.62, up);
  return (
    <g>
      <Park t={t} />
      <rect width={W} height={H} fill="#ffb703" opacity={0.08} />
      <g transform="translate(150 1760) scale(0.9)"><Seeker uid="m29" t={t} look={MUM} blink={blinkAt(t, 4)} closed={t > du - 0.2 && t < be ? 0.8 : 0} smile={0.6} nod={t > du ? 6 : 0} lArm={t > du - 0.5 ? [-20, 140] : [-6, 8]} rArm={t > du - 0.5 ? [-20, 140] : [-6, 8]} /></g>
      <Fallen t={t} x={fx} y={fy} s={0.62} up={up} uid="f29c" sad={0.4 - 0.4 * k(t, be, be + 0.6)} />
      <Plaster x={kp.x} y={kp.y} s={0.85} r={-78 * (1 - up)} />
      <g transform={`translate(860 1750) scale(0.66)`}><Seeker uid="k29c" t={t} look={KID} blink={blinkAt(t, 5)} smile={0.5 + 0.5 * k(t, be, be + 0.5)} gazeX={-0.7} gazeY={0.3} lArm={t > st - 0.3 ? [-40, 60] : [-6, 8]} rArm={[-6, 8]} /></g>
      <g transform={`translate(1010 1760) scale(0.6)`}><Seeker uid="s29c" t={t} look={SIS} blink={blinkAt(t, 6)} smile={0.5 + 0.5 * k(t, be, be + 0.5)} gazeX={-0.8} gazeY={0.3} lArm={[-6, 8]} rArm={[-6, 8]} /></g>
      {Array.from({ length: 12 }, (_, i) => { const r = rn(i + 500), d = ((t - du) * 0.45 + r()) % 1; return t > du && <path key={i} transform={`translate(${150 + r() * 160} ${1120 - d * 520}) scale(${0.5 + r() * 0.5})`} d="M 0 -16 L 4 -4 L 16 0 L 4 4 L 0 16 L -4 4 L -16 0 L -4 -4 Z" fill="#ffd23f" opacity={(1 - d) * 0.9} />; })}
      {pop(t, du - 0.1) > 0 && <g transform={`translate(540 820) scale(${pop(t, du - 0.1)})`}><rect x={-230} y={-56} width={460} height={100} rx={46} fill="#2e7d5b" /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#fff">A DUA FOR HIM</text></g>}
      {pop(t, st - 0.1) > 0 && <g transform={`translate(780 980) scale(${pop(t, st - 0.1)})`}><rect x={-200} y={-50} width={400} height={90} rx={42} fill="#fff" stroke="#3a86ff" strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#3a86ff">WE STAY!</text></g>}
    </g>
  );
};
/* L5: the friend stands up with the plaster on, smiling; everyone jumps for joy; hearts */
const S_Happy: React.FC<{ t: number }> = ({ t }) => {
  const sm = wt(5, "smiling"), ha = wt(5, "happy");
  const rise = k(t, L(5).start - 0.2, sm);
  const fx = 560, fy = 1560, kp = knee(fx, fy, 0.66, rise);
  const jump = (i: number) => t > ha - 0.2 ? Math.abs(Math.sin(t * 6 + i)) * 40 : 0;
  return (
    <g>
      <Park t={t} />
      <g transform={`translate(200 ${1730 - jump(0)}) scale(0.7)`}><Seeker uid="k29d" t={t} look={KID} blink={blinkAt(t, 7)} smile={1} wide={0.3} gazeX={0.6} rArm={t > ha - 0.2 ? [-150, -20] : [-6, 8]} lArm={t > ha - 0.2 ? [-150, -20] : [-6, 8]} /></g>
      <g transform={`translate(0 ${-jump(1) * rise})`}><Fallen t={t} x={fx} y={fy} s={0.66} up={rise} uid="f29d" sad={0.3 - 0.3 * rise} lArm={t > ha - 0.2 ? [-150, -20] : [-6, 8]} rArm={t > ha - 0.2 ? [-150, -20] : [-6, 8]} /><Plaster x={kp.x} y={kp.y} s={0.8} r={-78 * (1 - rise)} /></g>
      <g transform={`translate(880 ${1730 - jump(2)}) scale(0.66)`}><Seeker uid="s29d" t={t} look={SIS} blink={blinkAt(t, 8)} smile={1} wide={0.3} gazeX={-0.6} rArm={t > ha - 0.2 ? [-150, -20] : [-6, 8]} lArm={t > ha - 0.2 ? [-150, -20] : [-6, 8]} /></g>
      {pop(t, sm - 0.1) > 0 && <g transform={`translate(540 800) scale(${pop(t, sm - 0.1)})`}><rect x={-300} y={-62} width={600} height={116} rx={56} fill="#ff7a00" /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill="#fff">SMILING AGAIN!</text></g>}
      {Array.from({ length: 12 }, (_, i) => { const d = t - ha - i * 0.12; return d > 0 && <Heart key={i} x={130 + (i % 6) * 165} y={1150 - d * 230} s={0.6} o={Math.max(0, 1 - d / 1.8)} c={i % 2 ? "#ff5a7a" : "#ffb703"} />; })}
      <Sparkles t={t} at={ha} cx={540} cy={1000} n={14} />
    </g>
  );
};
/* L6: goodbye: friends wave; Mum beside them */
const S_Bye: React.FC<{ t: number }> = ({ t }) => {
  const wave = Math.sin(t * 8) * 18, gr = wt(6, "grownup");
  return (
    <g>
      <defs><linearGradient id="bye29" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffe5b4" /><stop offset="100%" stopColor="#fff6e8" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bye29)" />
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 270); const y = ((1900 - (t * (50 + r() * 60) + r() * 1900)) % 1900 + 1900) % 1900; return <g key={i} transform={`translate(${r() * W} ${y}) rotate(${t * 40 + i * 30}) scale(${0.5 + r() * 0.5})`} opacity={0.7}><Heart x={0} y={0} s={0.5} o={1} /></g>; })}
      <rect y={1600} width={W} height={320} fill="#8fd16a" />
      <g transform="translate(170 1760) scale(0.95)"><Seeker uid="m29e" t={t} look={MUM} blink={blinkAt(t, 12)} smile={0.9} gazeX={0.6} lArm={t > gr - 0.4 ? [-40, 40] : [-6, 8]} rArm={[-6, 8]} /></g>
      <g transform="translate(500 1880) scale(1.0)"><Seeker uid="by29" t={t} look={KID} blink={blinkAt(t, 13)} smile={1} wide={0.3} rArm={[-150, -30 + wave]} lArm={[-6, 8]} tilt={3 * Math.sin(t * 2)} /></g>
      <g transform="translate(860 1880) scale(0.95)"><Seeker uid="bf29" t={t} look={FR1} blink={blinkAt(t, 14)} smile={1} rArm={[-150, -30 - wave]} lArm={[-6, 8]} /></g>
      <Plaster x={860 - 0.95 * 28} y={1880 - 0.95 * 230} s={0.8} />
      {pop(t, gr - 0.2) > 0 && <g transform={`translate(540 760) scale(${pop(t, gr - 0.2)})`}><rect x={-300} y={-70} width={600} height={130} rx={60} fill="#fff" stroke="#2e7d5b" strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#2e7d5b">Tell your grown-up!</text></g>}
    </g>
  );
};
export const KidsAnim1129: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Fall t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Dome t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_OneBody t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Help t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Dua t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Happy t={t} /> },
    { a: b(5), b: KIDS1129_DUR + 1, r: (t) => <S_Bye t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1129_DUR - 0.6, KIDS1129_DUR], [0, 1]));
  const domeA = b(0), domeB = b(1);
  const dip = Math.max(0, ...[b(0), b(1)].map((x) => 1 - Math.abs(t - x) / 0.18));
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1113/dome_s.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 40%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2e7d5b", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · HELP A FRIEND</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Sahih al-Bukhari 6011</Card>
      <Card font={FONT} t={t} a={L(2).start + 0.2} b={b(2)} top={300} bg="#7b61ff" size={44}>Believers = one body</Card>
      <Card font={FONT} t={t} a={L(3).start + 0.3} b={b(3)} top={300} bg="#ff7a00">1 · Run to help</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.2} b={b(4)} top={300} bg="#2e7d5b">2 · Make dua, stay close</Card>
      <Card font={FONT} t={t} a={L(5).start + 0.2} b={b(5)} top={300} bg="#ff5d8f">3 · Share the happiness</Card>
      <Card font={FONT} t={t} a={L(6).start} b={KIDS1129_DUR} top={300} bg="#ff7a00">Your turn! Help a friend</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.92)" size={62} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(2), b(3), b(4), b(5)].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1129kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
