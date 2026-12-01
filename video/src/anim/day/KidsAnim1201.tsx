import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1201kids-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";
import { Park } from "./KidsAnim1129";

/* Islam for Little Ones · 1 Dec 2026 "Drink in three sips!" (Sahih Muslim 2028b, Hazrat Anas bin Malik Radi Allahu Anhu:
   he ﷺ used to breathe three times while drinking (outside the vessel) and said: it quenches thirst better, is healthier
   and more wholesome). Cast: ordinary kids + Mum, with faces. When he ﷺ is mentioned: the REAL Green Dome photo only
   (Pixabay 112361 frame d1109/dome_n1). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1201_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";
const KID: Look = { kid: true, beard: false, cap: "#ffffff", top: "#ff7a00", topD: "#d96500", pants: "#2b3a67", shawl: false, hair: "#24170f" };
const SIS: Look = { kid: true, beard: false, cap: null, hijab: "#7b61ff", top: "#ffd23f", topD: "#e0b520", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const MUM: Look = { beard: false, cap: null, hijab: "#3a86ff", top: "#bde0fe", topD: "#9cc7ef", shawl: false, long: true, skin: ["#e6bd98", "#cf9d76", "#ad7b55"] };

/* right hand of a kid rig in scene coords: rig at (x,y) scale s, rArm = [shoulder, elbow] */
const kidHandR = (x: number, y: number, s: number, a: [number, number]) => {
  const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180;
  const hx = 136 - 195 * Math.sin(A) - 176 * Math.sin(E), hy = -645 + 195 * Math.cos(A) + 176 * Math.cos(E);
  return { x: x + s * 1.04 * hx, y: y + s * 0.78 * hy };
};
const mix = (a: [number, number], b: [number, number], p: number): [number, number] => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
const AT_MOUTH: [number, number] = [84, 126], AWAY: [number, number] = [40, 100], DOWN: [number, number] = [-6, 8];

/* a clear glass of water; lv = water level 0..1 */
const Cup: React.FC<{ x: number; y: number; s?: number; lv?: number; r?: number }> = ({ x, y, s = 1, lv = 0.8, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -50 -70 L 50 -70 L 40 70 L -40 70 Z" fill="#e8f7ff" opacity={0.55} stroke="#9ad1e8" strokeWidth={6} />
    {lv > 0 && <path d={`M ${-40 - 10 * (1 - lv)} ${70 - 140 * lv} L ${40 + 10 * (1 - lv)} ${70 - 140 * lv} L 40 70 L -40 70 Z`} fill="#4cc9f0" opacity={0.85} />}
    <rect x={-30} y={-58} width={10} height={90} rx={5} fill="#fff" opacity={0.7} />
  </g>
);
const Bubble: React.FC<{ x: number; y: number; s: number; txt: string; c?: string; w?: number }> = ({ x, y, s, txt, c = "#ff7a00", w = 460 }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-62} width={w} height={116} rx={56} fill={c} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill="#fff">{txt}</text></g>
);
const Ball: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle r={60} fill="#fff" stroke="#2b2d42" strokeWidth={5} /><path d="M 0 -22 L 21 -7 L 13 18 L -13 18 L -21 -7 Z" fill="#2b2d42" />{[0, 72, 144, 216, 288].map((a) => <line key={a} x1={0} y1={-22} x2={0} y2={-58} stroke="#2b2d42" strokeWidth={4} transform={`rotate(${a})`} />)}</g>
);
/* breath puff: three little curls drifting sideways, away from the cup */
const Puff: React.FC<{ x: number; y: number; d: number }> = ({ x, y, d }) => d <= 0 || d >= 1 ? null : (
  <g opacity={1 - d}>{[0, 1, 2].map((i) => <circle key={i} cx={x - 40 - d * 160 - i * 34} cy={y - i * 16 - d * 30} r={14 + i * 6 + d * 10} fill="#ffffff" stroke="#9ad1e8" strokeWidth={3} />)}</g>
);
/* where the cup is in a 3-sip cycle: sips = start times; returns 0 (away) .. 1 (at mouth) and the breath phase */
const sipState = (t: number, sips: number[], dur = 0.55) => {
  let m = 0, br = -1;
  sips.forEach((s) => {
    const r = Math.min(0.25, dur), bl = Math.min(0.9, dur * 4);
    m = Math.max(m, k(t, s - r, s) * (1 - k(t, s + dur, s + dur + r)));
    if (t > s + dur && t < s + dur + bl) br = (t - s - dur) / bl;
  });
  return { m, br };
};
/* kitchen: warm wall, window, table */
const Kitchen: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#fff1d6" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={i * 220} width={W} height={110} fill="#ffe7bf" opacity={0.6} />)}
    <rect x={120} y={360} width={360} height={420} rx={30} fill="#9ad8ff" stroke="#e0a860" strokeWidth={14} />
    <line x1={300} y1={360} x2={300} y2={780} stroke="#e0a860" strokeWidth={10} /><line x1={120} y1={570} x2={480} y2={570} stroke="#e0a860" strokeWidth={10} />
    <circle cx={400} cy={460} r={36 + 3 * Math.sin(t * 2)} fill="#ffd23f" />
    <rect y={1500} width={W} height={420} fill="#e9b97a" />
  </g>
);
const Chair: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-150} y={-560} width={30} height={560} rx={12} fill="#a0522d" /><rect x={-150} y={-560} width={260} height={40} rx={16} fill="#b5653a" /><rect x={-160} y={-250} width={320} height={40} rx={14} fill="#b5653a" /><rect x={130} y={-250} width={26} height={250} rx={10} fill="#a0522d" /></g>
);
const Table: React.FC = () => (
  <g><rect x={-20} y={1360} width={W + 40} height={50} rx={18} fill="#c47a45" /><rect x={-20} y={1410} width={W + 40} height={520} fill="#b06a38" /><rect x={-20} y={1410} width={W + 40} height={14} fill="#8a5230" /></g>
);

/* L0: the kid runs in from football, sweaty and panting; ball bounces; THIRSTY! */
const S_Thirsty: React.FC<{ t: number }> = ({ t }) => {
  const fo = wt(0, "football"), th = wt(0, "thirsty");
  const run = k(t, 0.1, fo + 0.4), kx = interp(run, [0, 1], [-200, 470]), ky = 1800, ks = 0.95;
  const pant = Math.sin(t * 14);
  return (
    <g>
      <Park t={t} />
      <Ball x={interp(k(t, 0, fo + 0.6), [0, 1], [-100, 860])} y={1700 - Math.abs(Math.sin(t * 6)) * 220} r={t * 300} s={0.9} />
      <g transform={`translate(${kx} ${ky}) scale(${ks})`}><Seeker uid="k01a" t={t} look={KID} blink={blinkAt(t, 1)} smile={0.2} mouthOpen={t > th - 0.4 ? 0.35 + 0.15 * pant : 0.15} brow={0.6} wide={0.2} gazeX={0.4} tilt={run < 1 ? 6 : 3 * pant} walk={run < 1 ? t * 3 : 0} rArm={t > th - 0.3 ? [-30, 90] : [-20, 30]} lArm={t > th - 0.3 ? [40, 60] : [-20, 30]} /></g>
      {run > 0.7 && [0, 1, 2].map((i) => { const d = ((t * 1.2 + i / 3) % 1); return <path key={i} transform={`translate(${kx - 120 + i * 120} ${ky - 880 * ks + d * 160})`} d="M 0 -18 Q 12 0 0 12 Q -12 0 0 -18 Z" fill="#4cc9f0" opacity={1 - d} />; })}
      <Bubble x={720} y={760} s={pop(t, fo - 0.1)} txt="FOOTBALL!" c="#2e7d5b" w={420} />
      <Bubble x={540} y={600} s={pop(t, th - 0.1)} txt="SOOO THIRSTY!" c="#e63946" w={560} />
    </g>
  );
};
const BIRDS = Array.from({ length: 6 }, (_, i) => ({ y: 220 + i * 60, sp: 80 + i * 14, ph: i * 0.9, s: 0.7 + (i % 3) * 0.2 }));
const S_Dome: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${100 + i * 120} -40 L ${170 + i * 120} -40 L ${260 + i * 130} 1920 L ${40 + i * 110} 1920 Z`} fill="#fff6d0" opacity={0.05 + 0.04 * Math.sin(t * 1.5 + i)} />)}
    {BIRDS.map((b, i) => { const x = ((t - 3) * b.sp + i * 170) % 1300 - 100, flap = Math.sin(t * 9 + b.ph) * 12; return <path key={i} transform={`translate(${x} ${b.y + Math.sin(t + i) * 10}) scale(${b.s})`} d={`M -24 ${flap} Q -12 -6 0 0 Q 12 -6 24 ${flap}`} stroke="#3a3a3a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  </g>
);
/* L2: the teaching: a big glass in the middle; three numbered sips (1,2,3) with a breath puff away from the cup between each */
const S_Three: React.FC<{ t: number }> = ({ t }) => {
  const th = wt(2, "three"), br = wt(2, "breath"), aw = wt(2, "away"), ea = wt(2, "each");
  const span = [L(2).start + 0.6, br, ea - 0.2];
  const lv = 0.9 - 0.25 * span.filter((s) => t > s + 0.4).length;
  return (
    <g>
      <rect width={W} height={H} fill="#e8f7ff" />
      {Array.from({ length: 16 }, (_, i) => { const r = rn(i + 120); return <circle key={i} cx={r() * W} cy={((r() * H - t * 50) % H + H) % H} r={8 + r() * 10} fill="#4cc9f0" opacity={0.18} />; })}
      <Cup x={540} y={1000} s={2.6} lv={lv} r={3 * Math.sin(t * 2)} />
      {span.map((s, i) => { const on = t > s; return <g key={i} transform={`translate(${260 + i * 280} 1420) scale(${on ? 0.9 + 0.2 * pop(t, s) : 0.8})`} opacity={on ? 1 : 0.35}>
        <circle r={90} fill={["#3a86ff", "#2ec4b6", "#7b61ff"][i]} /><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={100} fill="#fff">{i + 1}</text>
        {on && <Sparkles t={t} at={s} cx={0} cy={0} n={8} />}</g>; })}
      {span.map((s, i) => <Puff key={i} x={430} y={720} d={(t - s - 0.5) / 1.0} />)}
      <Bubble x={540} y={560} s={pop(t, th - 0.1) * (t < aw ? 1 : 0)} txt="THREE SIPS" c="#3a86ff" w={440} />
      {t >= aw - 0.1 && <Bubble x={540} y={560} s={pop(t, aw - 0.1)} txt="BREATHE AWAY FROM THE CUP" c="#2ec4b6" w={860} />}
      {t > aw && <g transform="translate(330 760)" opacity={pop(t, aw)}><path d={`M 60 0 L ${-40 - 20 * Math.sin(t * 6)} 0`} stroke="#2ec4b6" strokeWidth={14} strokeLinecap="round" /><path d={`M ${-10 - 20 * Math.sin(t * 6)} -30 L ${-50 - 20 * Math.sin(t * 6)} 0 L ${-10 - 20 * Math.sin(t * 6)} 30`} stroke="#2ec4b6" strokeWidth={14} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};
/* L3: the three blessings pop as badges: water drop on "thirst", heart on "healthier", big smile on "good" */
const S_Good: React.FC<{ t: number }> = ({ t }) => {
  const q = wt(3, "thirst"), he = wt(3, "healthier"), go = wt(3, "good");
  const items = [{ a: q, txt: "LESS THIRSTY", c: "#3a86ff", icon: 0 }, { a: he, txt: "HEALTHIER", c: "#2e7d5b", icon: 1 }, { a: go, txt: "FEELS GOOD", c: "#ff7a00", icon: 2 }];
  return (
    <g>
      <rect width={W} height={H} fill="#fff6e8" />
      {Array.from({ length: 12 }, (_, i) => { const r = rn(i + 210); return <g key={i} transform={`translate(${r() * W} ${((r() * H - t * 45) % H + H) % H}) scale(${0.4 + r() * 0.3})`} opacity={0.25}><Heart x={0} y={0} s={1} o={1} c="#ffb703" /></g>; })}
      {items.map((it, i) => { const p = pop(t, it.a - 0.15); if (p <= 0) return null; const y = 640 + i * 300, bob = 6 * Math.sin(t * 3 + i);
        return <g key={i} transform={`translate(540 ${y + bob}) scale(${p})`}>
          <rect x={-400} y={-115} width={800} height={230} rx={115} fill="#fff" stroke={it.c} strokeWidth={10} />
          <g transform="translate(-270 0)">
            {it.icon === 0 && <path d="M 0 -80 Q 60 0 0 70 Q -60 0 0 -80 Z" fill="#4cc9f0" />}
            {it.icon === 1 && <Heart x={0} y={10} s={1.6 + 0.15 * Math.sin(t * 8)} o={1} c="#e63946" />}
            {it.icon === 2 && <g><circle r={75} fill="#ffd23f" /><circle cx={-25} cy={-18} r={9} fill="#2b2d42" /><circle cx={25} cy={-18} r={9} fill="#2b2d42" /><path d="M -38 15 Q 0 55 38 15" stroke="#2b2d42" strokeWidth={9} fill="none" strokeLinecap="round" /></g>}
          </g>
          <text x={80} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill={it.c}>{it.txt}</text>
          <Sparkles t={t} at={it.a} cx={-270} cy={0} n={8} c={it.c} />
        </g>; })}
    </g>
  );
};
/* L4: the kid SITS at the kitchen table, says Bismillah, then sip one / two / three with breaths away from the cup; Mum smiles */
const S_Drink: React.FC<{ t: number }> = ({ t }) => {
  const si = wt(4, "sit"), bi = wt(4, "bismillah"), s1 = wt(4, "first"), s2 = wt(4, "second"), s3 = wt(4, "third");
  const sit = k(t, si - 0.3, si + 0.4);
  const kx = 500, ky = interp(sit, [0, 1], [1680, 1750]), ks = 0.95;
  const { m, br } = sipState(t, [s1, s2, s3], 0.12);
  const holding = t > bi + 0.2;
  const ra: [number, number] = holding ? mix(AWAY, AT_MOUTH, m) : DOWN;
  const h = kidHandR(kx, ky, ks, ra);
  const n = [s1, s2, s3].filter((s) => t > s + 0.3).length;
  return (
    <g>
      <Kitchen t={t} />
      <Chair x={kx} y={1500} />
      <g transform="translate(900 1760) scale(0.82)"><Seeker uid="m01d" t={t} look={MUM} blink={blinkAt(t, 9)} smile={0.8 + 0.2 * (n / 3)} gazeX={-0.7} gazeY={0.2} lArm={n >= 3 ? [-150, -30 + 18 * Math.sin(t * 8)] : [-6, 8]} rArm={[-6, 8]} /></g>
      <g transform={`translate(${kx} ${ky}) scale(${ks})`}><Seeker uid="k01d" t={t} look={KID} blink={blinkAt(t, 3)} smile={0.6} closed={m > 0.8 ? 0.6 : 0} brow={0.4} gazeX={0.3} mouthOpen={t > bi - 0.1 && t < bi + 0.6 ? 0.25 : 0} rArm={ra} lArm={DOWN} /></g>
      <Table />
      {!holding ? <Cup x={kx + 170} y={1300} s={0.9} lv={0.9} /> : <Cup x={h.x - 10} y={h.y - 30} s={0.75} lv={0.9 - 0.25 * n} r={-25 * m} />}
      <Puff x={kx - 60} y={ky - 640 * ks} d={br} />
      {[s1, s2, s3].map((s, i) => <g key={i} transform={`translate(${400 + i * 140} 860) scale(${0.6 + 0.4 * pop(t, s)})`} opacity={t > s ? 1 : 0.3}><circle r={56} fill={["#3a86ff", "#2ec4b6", "#7b61ff"][i]} /><text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill="#fff">{i + 1}</text></g>)}
      <Bubble x={540} y={620} s={pop(t, si - 0.1) * (t < bi - 0.1 ? 1 : 0)} txt="SIT DOWN" c="#2e7d5b" w={380} />
      {t >= bi - 0.1 && <Bubble x={540} y={620} s={pop(t, bi - 0.1)} txt="BISMILLAH" c="#2e7d5b" w={420} />}
    </g>
  );
};
/* L5: Alhamdulillah: the kid hops up happy, empty glass, sparkles; sister claps */
const S_Better: React.FC<{ t: number }> = ({ t }) => {
  const al = wt(5, "alhamdulillah"), be = wt(5, "better");
  const hop = Math.max(0, Math.sin((t - al) * 7)) * 60 * (t > al ? 1 : 0);
  return (
    <g>
      <Kitchen t={t} />
      <g transform={`translate(430 ${1830 - hop}) scale(0.95)`}><Seeker uid="k01e" t={t} look={KID} blink={blinkAt(t, 4)} smile={1} wide={0.2} gazeX={0.2} rArm={[-150, -40 + 15 * Math.sin(t * 8)]} lArm={t > be - 0.2 ? [-150, -40 - 15 * Math.sin(t * 8)] : [-6, 8]} /></g>
      <g transform="translate(870 1860) scale(0.72)"><Seeker uid="s01e" t={t} look={SIS} blink={blinkAt(t, 5)} smile={0.9} gazeX={-0.6} rArm={[-40, 120 + 20 * Math.sin(t * 12)]} lArm={[-40, 120 - 20 * Math.sin(t * 12)]} /></g>
      <rect x={600} y={1560} width={150} height={24} rx={8} fill="#b5653a" /><rect x={612} y={1584} width={18} height={180} fill="#a0522d" /><rect x={720} y={1584} width={18} height={180} fill="#a0522d" />
      <Cup x={675} y={1490} s={0.8} lv={0} />
      <Bubble x={540} y={620} s={pop(t, al - 0.1)} txt="ALHAMDULILLAH!" c="#2e7d5b" w={620} />
      <Bubble x={540} y={780} s={pop(t, be - 0.1)} txt="SO MUCH BETTER!" c="#ff7a00" w={620} />
      <Sparkles t={t} at={al + 0.2} cx={430} cy={1000} n={14} />
      <Sparkles t={t} at={be} cx={540} cy={780} n={12} c="#ff7a00" />
    </g>
  );
};
/* L6: goodbye: the kid holds up a glass, Mum and sister wave */
const S_Bye: React.FC<{ t: number }> = ({ t }) => {
  const wave = Math.sin(t * 8) * 18, gr = wt(6, "grownup");
  const kx = 540, ky = 1880, ks = 1.0, ra: [number, number] = [-150, -30 + wave];
  const h = kidHandR(kx, ky, ks, [-60, 40]);
  return (
    <g>
      <defs><linearGradient id="bye01" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#bde0fe" /><stop offset="100%" stopColor="#fff6e8" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bye01)" />
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 470); const y = ((1900 - (t * (50 + r() * 60) + r() * 1900)) % 1900 + 1900) % 1900; return <path key={i} transform={`translate(${r() * W} ${y}) scale(${0.6 + r() * 0.6})`} d="M 0 -30 Q 22 0 0 20 Q -22 0 0 -30 Z" fill="#4cc9f0" opacity={0.5} />; })}
      <rect y={1600} width={W} height={320} fill="#e9b97a" />
      <g transform="translate(170 1760) scale(0.95)"><Seeker uid="m01f" t={t} look={MUM} blink={blinkAt(t, 12)} smile={0.9} gazeX={0.6} lArm={[-150, -30 - wave]} rArm={[-6, 8]} /></g>
      <g transform={`translate(${kx} ${ky}) scale(${ks})`}><Seeker uid="k01f" t={t} look={KID} blink={blinkAt(t, 13)} smile={1} wide={0.3} rArm={[-60, 40]} lArm={[-6, 8]} tilt={3 * Math.sin(t * 2)} /></g>
      <Cup x={h.x} y={h.y - 40} s={0.8} lv={0.7} r={4 * Math.sin(t * 3)} />
      <g transform="translate(900 1880) scale(0.9)"><Seeker uid="s01f" t={t} look={SIS} blink={blinkAt(t, 14)} smile={1} rArm={ra} lArm={[-6, 8]} /></g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${380 + i * 160} 620) scale(${pop(t, L(6).start + 0.3 + i * 0.25)})`}><circle r={60} fill={["#3a86ff", "#2ec4b6", "#7b61ff"][i]} /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill="#fff">{i + 1}</text></g>)}
      {pop(t, gr - 0.2) > 0 && <g transform={`translate(540 800) scale(${pop(t, gr - 0.2)})`}><rect x={-320} y={-70} width={640} height={130} rx={60} fill="#fff" stroke="#2e7d5b" strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#2e7d5b">Show your grown-up!</text></g>}
    </g>
  );
};
export const KidsAnim1201: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Thirsty t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Dome t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Three t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Good t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Drink t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Better t={t} /> },
    { a: b(5), b: KIDS1201_DUR + 1, r: (t) => <S_Bye t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1201_DUR - 0.6, KIDS1201_DUR], [0, 1]));
  const domeA = b(0), domeB = b(1);
  const dip = Math.max(0, ...[b(0), b(1)].map((x) => 1 - Math.abs(t - x) / 0.18));
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1109/dome_n1.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "30% 60%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2e7d5b", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · 3 SIPS</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Sahih Muslim 2028</Card>
      <Card font={FONT} t={t} a={L(2).start + 0.2} b={b(2)} top={300} bg="#3a86ff" size={44}>1 · Three little sips</Card>
      <Card font={FONT} t={t} a={L(3).start + 0.2} b={b(3)} top={300} bg="#2ec4b6" size={44}>2 · It is good for you</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.2} b={b(4)} top={300} bg="#7b61ff" size={44}>3 · Sit, Bismillah, sip!</Card>
      <Card font={FONT} t={t} a={L(5).start + 0.2} b={b(5)} top={300} bg="#ffb703" size={44}>4 · Alhamdulillah!</Card>
      <Card font={FONT} t={t} a={L(6).start} b={KIDS1201_DUR} top={300} bg="#ff7a00">Your turn! Three sips</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.92)" size={62} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(2), b(3), b(4), b(5)].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1201kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
