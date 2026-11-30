import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1130kids-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";

/* Islam for Little Ones · 30 Nov 2026 "Clean teeth for prayer: the miswak!" (Sahih al-Bukhari 887, Hazrat Abu Huraira
   Radi Allahu Anhu: "Were it not that it would be hard on my Ummah, I would have ordered them to use the siwak with every
   prayer"). Cast: ordinary kids + Mum, with faces. When he ﷺ is mentioned: the REAL Green Dome photo only (Pixabay 112360
   courtyard frame, d1110/dome_b1). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1130_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";
const KID: Look = { kid: true, beard: false, cap: "#ffffff", top: "#2ec4b6", topD: "#21a396", pants: "#2b3a67", shawl: false, hair: "#24170f" };
const SIS: Look = { kid: true, beard: false, cap: null, hijab: "#ff5d8f", top: "#ffd23f", topD: "#e0b520", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const MUM: Look = { beard: false, cap: null, hijab: "#2e7d5b", top: "#9fd8b9", topD: "#7fbf9c", shawl: false, long: true, skin: ["#e6bd98", "#cf9d76", "#ad7b55"] };

/* right hand of a kid rig in scene coords: rig at (x,y) scale s, rArm = [shoulder, elbow] */
const kidHandR = (x: number, y: number, s: number, a: [number, number]) => {
  const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180;
  const hx = 136 - 195 * Math.sin(A) - 176 * Math.sin(E), hy = -645 + 195 * Math.cos(A) + 176 * Math.cos(E);
  return { x: x + s * 1.04 * hx, y: y + s * 0.78 * hy };
};
/* a miswak stick: brown twig with a frayed cream brush end (origin = middle) */
const Miswak: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-9} width={140} height={18} rx={9} fill="#9c6b3c" />
    <rect x={-70} y={-9} width={140} height={6} rx={3} fill="#b9854f" />
    {[-6, -2, 2, 6].map((dy, i) => <line key={i} x1={70} y1={dy} x2={90 + (i % 2) * 6} y2={dy * 1.6} stroke="#f3e3c3" strokeWidth={4} strokeLinecap="round" />)}
    {[-40, -5, 30].map((dx, i) => <rect key={i} x={dx} y={-9} width={4} height={18} fill="#7a5230" opacity={0.6} />)}
  </g>
);
/* bright bathroom: tiles, a plain mirror (no reflection drawn), a sink */
const Bath: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#dff4ff" />
    {Array.from({ length: 9 * 14 }, (_, i) => <rect key={i} x={(i % 9) * 120 + 2} y={Math.floor(i / 9) * 120 + 2} width={116} height={116} fill="#cdeefc" opacity={(i + Math.floor(i / 9)) % 2 ? 0.9 : 0.5} />)}
    <rect x={300} y={360} width={480} height={420} rx={40} fill="#bfe3f2" stroke="#ffffff" strokeWidth={16} />
    <path d="M 360 420 L 460 420 L 380 520 Z" fill="#fff" opacity={0.6} />
    <rect y={1300} width={W} height={620} fill="#9ad1e8" />
    <rect x={680} y={1060} width={340} height={70} rx={24} fill="#ffffff" />
    <rect x={800} y={1130} width={100} height={240} fill="#eaf6fb" />
    <rect x={830} y={1000} width={20} height={70} rx={8} fill="#b0bec5" /><rect x={830} y={1000} width={60} height={16} rx={8} fill="#b0bec5" />
    {[0, 1, 2].map((i) => <circle key={i} cx={150 + i * 60} cy={((1300 - t * 60 * (1 + i * 0.3) - i * 200) % 900) + 400} r={14 + i * 4} fill="#fff" opacity={0.55} stroke="#9ad1e8" strokeWidth={3} />)}
  </g>
);
/* cosy prayer corner: warm wall, window with morning sky, a prayer mat on the floor */
const PrayerRoom: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="pr30" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff1d6" /><stop offset="100%" stopColor="#ffe0b0" /></linearGradient>
      <linearGradient id="sk30" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7cc6f0" /><stop offset="100%" stopColor="#ffd59e" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#pr30)" />
    <rect x={640} y={380} width={320} height={420} rx={160} fill="url(#sk30)" stroke="#e0a860" strokeWidth={14} />
    <circle cx={800} cy={720} r={50 + 4 * Math.sin(t * 2)} fill="#ffd23f" />
    <rect y={1350} width={W} height={570} fill="#e9b97a" />
    <path d="M 260 1880 L 820 1880 L 760 1420 L 320 1420 Z" fill="#2e7d5b" />
    <path d="M 300 1850 L 780 1850 L 728 1450 L 352 1450 Z" fill="none" stroke="#ffd23f" strokeWidth={8} />
    <path d="M 470 1500 Q 540 1440 610 1500 L 610 1540 L 470 1540 Z" fill="#ffd23f" opacity={0.85} />
  </g>
);
const Bubble: React.FC<{ x: number; y: number; s: number; txt: string; c?: string; w?: number }> = ({ x, y, s, txt, c = "#ff7a00", w = 460 }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-62} width={w} height={116} rx={56} fill={c} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill="#fff">{txt}</text></g>
);
const Grin: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => o <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M -40 -6 Q 0 40 40 -6 Z" fill="#ffffff" stroke="#7a3b2a" strokeWidth={5} /><line x1={-14} y1={-4} x2={-12} y2={14} stroke="#d6dde3" strokeWidth={3} /><line x1={14} y1={-4} x2={12} y2={14} stroke="#d6dde3" strokeWidth={3} /></g>
);

/* L0: the kid at the bathroom mirror flashes a big grin; teeth sparkle on "sparkle" and again on "clean" */
const S_Grin: React.FC<{ t: number }> = ({ t }) => {
  const sp = wt(0, "sparkle"), lo = wt(0, "look"), cl = wt(0, "clean");
  const kx = 420, ky = 1820, ks = 1.0, grin = k(t, sp - 0.3, sp + 0.2);
  const mouth = { x: kx, y: ky + ks * (-640 + 1.3 * 26) };
  return (
    <g>
      <Bath t={t} />
      <g transform={`translate(${kx} ${ky}) scale(${ks})`}><Seeker uid="k30a" t={t} look={KID} blink={blinkAt(t, 1)} smile={0.6 + 0.4 * grin} wide={0.3 * grin} brow={0.5} gazeX={0.2} tilt={4 * Math.sin(t * 2)} lArm={t > lo - 0.2 ? [-60, 40] : [-6, 8]} rArm={[-6, 8]} /></g>

      <Sparkles t={t} at={sp} cx={mouth.x + 40} cy={mouth.y - 10} n={12} c="#ffffff" />
      <Sparkles t={t} at={cl} cx={mouth.x - 30} cy={mouth.y} n={12} c="#ffd23f" />
      {[0, 1, 2].map((i) => { const o = t > sp + 0.2 ? 0.5 + 0.5 * Math.sin(t * 8 + i * 2) : 0; return <path key={i} transform={`translate(${mouth.x - 80 + i * 80} ${mouth.y - 60 - 20 * i}) scale(${0.8 + 0.3 * o})`} d="M 0 -20 L 6 -6 L 20 0 L 6 6 L 0 20 L -6 6 L -20 0 L -6 -6 Z" fill="#fff" opacity={o} />; })}
      <Bubble x={720} y={820} s={pop(t, sp - 0.1)} txt="SPARKLE!" c="#3a86ff" />
      <Bubble x={720} y={960} s={pop(t, cl - 0.1)} txt="SO CLEAN!" c="#2ec4b6" />
    </g>
  );
};
const BIRDS = Array.from({ length: 7 }, (_, i) => ({ y: 260 + i * 55, sp: 90 + i * 12, ph: i * 0.9, s: 0.7 + (i % 3) * 0.2 }));
const S_Dome: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${100 + i * 120} -40 L ${170 + i * 120} -40 L ${260 + i * 130} 1920 L ${40 + i * 110} 1920 Z`} fill="#fff6d0" opacity={0.05 + 0.04 * Math.sin(t * 1.5 + i)} />)}
    {BIRDS.map((b, i) => { const x = ((t - 3) * b.sp + i * 160) % 1300 - 100, flap = Math.sin(t * 9 + b.ph) * 12; return <path key={i} transform={`translate(${x} ${b.y + Math.sin(t + i) * 10}) scale(${b.s})`} d={`M -24 ${flap} Q -12 -6 0 0 Q 12 -6 24 ${flap}`} stroke="#3a3a3a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  </g>
);
/* the five daily prayers as a row of little sky cards; a miswak pops on "miswak" and hops onto each card on "every prayer" */
const PRAYERS = [{ n: "FAJR", c: "#7b61ff", sun: 0.1 }, { n: "ZUHR", c: "#3a86ff", sun: 1 }, { n: "ASR", c: "#ffb703", sun: 0.7 }, { n: "MAGHRIB", c: "#ff5d8f", sun: 0.15 }, { n: "ISHA", c: "#2b2d6e", sun: -1 }];
const S_Prayers: React.FC<{ t: number }> = ({ t }) => {
  const hd = wt(2, "hard"), mi = wt(2, "miswak"), ev = wt(2, "every"), pr = wt(2, "prayer");
  return (
    <g>
      <rect width={W} height={H} fill="#fff6e8" />
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 70); return <circle key={i} cx={r() * W} cy={((r() * H - t * 40) % H + H) % H} r={6 + r() * 8} fill="#ffd23f" opacity={0.25} />; })}
      {pop(t, hd - 0.2) > 0 && t < mi && <g transform={`translate(540 760) scale(${pop(t, hd - 0.2)})`}><Heart x={0} y={0} s={2.4} o={0.9} c="#ff5a7a" /><text y={150} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#ff5a7a">So kind and easy!</text></g>}
      {t > mi - 0.2 && <g transform={`translate(540 ${interp(k(t, ev - 0.4, ev), [0, 1], [760, 880])}) scale(${2.6 * pop(t, mi - 0.2) * (1 - 0.55 * k(t, ev - 0.4, ev))})`}><Miswak x={0} y={0} r={-12 + 6 * Math.sin(t * 4)} /></g>}
      {t > mi - 0.2 && <Bubble x={540} y={600} s={pop(t, mi - 0.1)} txt="MISWAK!" c="#9c6b3c" />}
      {PRAYERS.map((p, i) => {
        const a = ev - 0.2 + i * 0.22, s = 0.85 + 0.15 * pop(t, a), x = 130 + i * 205, y = 1250, on = t > a ? 1 : 0.35;
        return <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={on}>
          <rect x={-92} y={-130} width={184} height={250} rx={36} fill={p.c} />
          {p.sun > 0 ? <circle cx={0} cy={-40 + 40 * (1 - p.sun)} r={34} fill="#ffd23f" /> : <path d="M 10 -80 A 40 40 0 1 0 30 -10 A 30 30 0 1 1 10 -80 Z" fill="#fff6c8" />}
          <text y={80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={p.n.length > 5 ? 30 : 38} fill="#fff">{p.n}</text>
          {t > pr && <g transform={`translate(0 -150) scale(${0.55 * pop(t, pr + i * 0.12)})`}><Miswak x={0} y={0} r={-20} /></g>}
        </g>;
      })}
      <Sparkles t={t} at={pr + 0.6} cx={540} cy={1150} n={14} />
    </g>
  );
};
/* L3: a green arak-style tree; a little stick drops off on "stick", flies to the kid's hand; on "cleans" the teeth sparkle */
const S_Tree: React.FC<{ t: number }> = ({ t }) => {
  const tr = wt(3, "tree"), st = wt(3, "stick"), cl = wt(3, "cleans"), te = wt(3, "teeth");
  const fall = k(t, st - 0.1, st + 0.7), kx = 760, ky = 1760, ks = 0.85;
  const ra: [number, number] = t > st + 0.4 ? [-60, 20] : [-6, 8];
  const hand = kidHandR(kx, ky, ks, ra);
  const sx = interp(fall, [0, 1], [330, hand.x]), sy = interp(fall, [0, 1], [700, hand.y]) - 200 * Math.sin(fall * Math.PI);
  const mouth = { x: kx, y: ky + ks * (-640 + 1.3 * 26) };
  return (
    <g>
      <rect width={W} height={H} fill="#bde6ff" />
      <circle cx={880} cy={300} r={80} fill="#ffd23f" />
      <rect y={1300} width={W} height={620} fill="#f2d49b" />
      <g transform={`translate(300 1320) rotate(${Math.sin(t * 1.4) * 1.5})`}>
        <path d="M -30 0 Q -20 -300 0 -420 Q 20 -300 30 0 Z" fill="#8a5a3a" />
        <path d="M 0 -380 Q 100 -480 160 -560" stroke="#8a5a3a" strokeWidth={22} fill="none" />
        <path d="M 0 -380 Q -100 -470 -150 -540" stroke="#8a5a3a" strokeWidth={22} fill="none" />
        {[[-170, -600, 120], [0, -680, 150], [170, -610, 120], [-70, -520, 100], [90, -520, 100]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + 4 * Math.sin(t * 2 + i)} r={r} fill={["#52b788", "#40a072", "#5fc08f"][i % 3]} />)}
      </g>
      {pop(t, tr - 0.1) > 0 && <Bubble x={300} y={520} s={pop(t, tr - 0.1)} txt="A TREE!" c="#2e7d5b" w={360} />}
      <g transform={`translate(${kx} ${ky}) scale(${ks})`}><Seeker uid="k30b" t={t} look={KID} blink={blinkAt(t, 2)} smile={0.6 + 0.4 * k(t, cl, cl + 0.4)} wide={0.5 * fall * (1 - k(t, cl, cl + 0.4))} brow={0.6} gazeX={-0.7} gazeY={-0.5 + 0.8 * fall} rArm={ra} lArm={[-6, 8]} /></g>
      {fall > 0 && <Miswak x={sx} y={sy} r={fall < 1 ? 540 * fall : -70} s={0.9} />}
      {fall <= 0 && <Miswak x={330} y={700} r={-30} s={0.9} />}

      <Sparkles t={t} at={te} cx={mouth.x} cy={mouth.y} n={12} c="#ffffff" />
      {pop(t, st - 0.1) > 0 && <Bubble x={760} y={700} s={pop(t, st - 0.1)} txt="A LITTLE STICK" c="#9c6b3c" w={520} />}
    </g>
  );
};
/* L4: brushing: the kid holds the miswak to his teeth; on each "brush" a scrub stroke + bubbles; "up and down" moves vertically, "round and round" circles */
const S_Brush: React.FC<{ t: number }> = ({ t }) => {
  const be = wt(4, "before"), b1 = wt(4, "brush", 0), up = wt(4, "up"), ro = wt(4, "round");
  const kx = 540, ky = 1800, ks = 1.0;
  const brushing = t > b1 - 0.3;
  const mode = t > ro - 0.1 ? 2 : t > up - 0.1 ? 1 : 0;
  const w = t * 9;
  const da = brushing ? (mode === 0 ? 4 * Math.sin(w) : mode === 1 ? 6 * Math.sin(w * 0.7) : 4 * Math.cos(w * 0.6)) : 0;
  const de = brushing ? (mode === 0 ? 0 : mode === 1 ? 8 * Math.sin(w * 0.7) : 6 * Math.sin(w * 0.6)) : 0;
  const ra: [number, number] = brushing ? [84 + da, 126 + de] : [-6, 8];
  const hand = kidHandR(kx, ky, ks, ra);
  return (
    <g>
      <PrayerRoom t={t} />
      <g transform={`translate(${kx} ${ky}) scale(${ks})`}><Seeker uid="k30c" t={t} look={KID} blink={blinkAt(t, 3)} smile={0.7} closed={brushing ? 0.4 : 0} brow={0.4} gazeX={0.3} rArm={ra} lArm={[-6, 8]} /></g>
      {brushing ? <Miswak x={hand.x - 30} y={ky + ks * (-640 + 1.3 * 40) + da * 3 + de * 2} r={-4 + da * 2} s={0.75} /> : <Miswak x={kidHandR(kx, ky, ks, [-6, 8]).x + 10} y={kidHandR(kx, ky, ks, [-6, 8]).y} r={80} s={0.75} />}
      {brushing && Array.from({ length: 8 }, (_, i) => { const r = rn(i + 30), d = ((t - b1) * 0.8 + r()) % 1; return <circle key={i} cx={hand.x - 60 + r() * 120} cy={hand.y - 30 - d * 260} r={8 + r() * 12} fill="#fff" stroke="#9ad1e8" strokeWidth={3} opacity={1 - d} />; })}
      {[0, 1, 2].map((i) => <Bubble key={i} x={230 + i * 310} y={700 + (i % 2) * 90} s={pop(t, wt(4, "brush", i) - 0.1)} txt="BRUSH!" c={["#3a86ff", "#2ec4b6", "#7b61ff"][i]} w={280} />)}
      {pop(t, be - 0.1) > 0 && t < b1 && <Bubble x={540} y={560} s={pop(t, be - 0.1)} txt="BEFORE I PRAY" c="#2e7d5b" w={520} />}
      {mode === 1 && <g transform={`translate(${kx + 260} 1000)`} opacity={pop(t, up - 0.1)}><path d="M 0 -90 L 0 90" stroke="#ff7a00" strokeWidth={14} strokeLinecap="round" /><path d="M -30 -60 L 0 -100 L 30 -60 M -30 60 L 0 100 L 30 60" stroke="#ff7a00" strokeWidth={14} fill="none" strokeLinecap="round" /></g>}
      {mode === 2 && <g transform={`translate(${kx + 260} 1000) rotate(${t * 220})`} opacity={pop(t, ro - 0.1)}><path d="M 0 -80 A 80 80 0 1 1 -70 40" stroke="#ff5d8f" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M -96 22 L -70 40 L -52 12" stroke="#ff5d8f" strokeWidth={14} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};
/* L5: ready: the kid stands on the prayer mat, fresh breath swirls, big smile; sister joins; on "pray" both raise hands for takbeer */
const S_Ready: React.FC<{ t: number }> = ({ t }) => {
  const fr = wt(5, "fresh"), br = wt(5, "bright"), pr = wt(5, "pray");
  const tk = t > pr - 0.2;
  const arm: [number, number] = tk ? [-110, -125] : [-6, 8];
  return (
    <g>
      <PrayerRoom t={t} />
      <g transform="translate(450 1720) scale(0.78)"><Seeker uid="k30d" t={t} look={KID} blink={blinkAt(t, 4)} smile={1} wide={0.2} closed={tk ? 0.5 : 0} gazeX={0.2} rArm={arm} lArm={arm} /></g>
      <g transform={`translate(${interp(k(t, br - 0.6, br + 0.2), [0, 1], [1200, 660])} 1740) scale(0.7)`}><Seeker uid="s30d" t={t} look={SIS} blink={blinkAt(t, 5)} smile={0.9} closed={tk ? 0.5 : 0} gazeX={-0.4} rArm={arm} lArm={arm} /></g>
      {t > fr - 0.2 && [0, 1, 2].map((i) => { const d = ((t - fr) * 0.6 + i / 3) % 1; return <path key={i} d={`M ${430 + 60 * Math.sin(d * 6 + i)} ${1200 - d * 360} q 30 -30 0 -60 q -30 -30 0 -60`} stroke="#7fd1ff" strokeWidth={8} fill="none" opacity={(1 - d) * 0.9} strokeLinecap="round" />; })}
      <Bubble x={300} y={620} s={pop(t, fr - 0.1)} txt="FRESH!" c="#3a86ff" w={300} />
      <Bubble x={780} y={620} s={pop(t, br - 0.1)} txt="BRIGHT!" c="#ffb703" w={320} />
      <Bubble x={540} y={760} s={pop(t, pr - 0.1)} txt="READY TO PRAY!" c="#2e7d5b" w={600} />
      <Sparkles t={t} at={br} cx={450} cy={1250} n={14} />
    </g>
  );
};
/* L6: goodbye: Mum and the kids wave, kid shows his miswak */
const S_Bye: React.FC<{ t: number }> = ({ t }) => {
  const wave = Math.sin(t * 8) * 18, gr = wt(6, "grownup");
  const kx = 520, ky = 1880, ks = 1.0, ra: [number, number] = [-150, -30 + wave];
  const h = kidHandR(kx, ky, ks, ra);
  return (
    <g>
      <defs><linearGradient id="bye30" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffe5b4" /><stop offset="100%" stopColor="#fff6e8" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#bye30)" />
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 370); const y = ((1900 - (t * (50 + r() * 60) + r() * 1900)) % 1900 + 1900) % 1900; return <g key={i} transform={`translate(${r() * W} ${y}) rotate(${t * 40 + i * 30}) scale(${0.5 + r() * 0.5})`} opacity={0.7}><Heart x={0} y={0} s={0.5} o={1} /></g>; })}
      <rect y={1600} width={W} height={320} fill="#e9b97a" />
      <g transform="translate(170 1760) scale(0.95)"><Seeker uid="m30e" t={t} look={MUM} blink={blinkAt(t, 12)} smile={0.9} gazeX={0.6} lArm={t > gr - 0.4 ? [-40, 40] : [-6, 8]} rArm={[-6, 8]} /></g>
      <g transform={`translate(${kx} ${ky}) scale(${ks})`}><Seeker uid="by30" t={t} look={KID} blink={blinkAt(t, 13)} smile={1} wide={0.3} rArm={ra} lArm={[-6, 8]} tilt={3 * Math.sin(t * 2)} /></g>
      <Miswak x={h.x} y={h.y - 20} r={-80 + wave * 0.5} s={0.7} />
      <g transform="translate(870 1880) scale(0.92)"><Seeker uid="bs30" t={t} look={SIS} blink={blinkAt(t, 14)} smile={1} rArm={[-150, -30 - wave]} lArm={[-6, 8]} /></g>
      {pop(t, gr - 0.2) > 0 && <g transform={`translate(540 760) scale(${pop(t, gr - 0.2)})`}><rect x={-300} y={-70} width={600} height={130} rx={60} fill="#fff" stroke="#2e7d5b" strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#2e7d5b">Tell your grown-up!</text></g>}
    </g>
  );
};
export const KidsAnim1130: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Grin t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Dome t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Prayers t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Tree t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Brush t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Ready t={t} /> },
    { a: b(5), b: KIDS1130_DUR + 1, r: (t) => <S_Bye t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1130_DUR - 0.6, KIDS1130_DUR], [0, 1]));
  const domeA = b(0), domeB = b(1);
  const dip = Math.max(0, ...[b(0), b(1)].map((x) => 1 - Math.abs(t - x) / 0.18));
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1110/dome_b1.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 40%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2e7d5b", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · THE MISWAK</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Sahih al-Bukhari 887</Card>
      <Card font={FONT} t={t} a={L(2).start + 0.2} b={b(2)} top={300} bg="#9c6b3c" size={44}>Miswak for every prayer</Card>
      <Card font={FONT} t={t} a={L(3).start + 0.3} b={b(3)} top={300} bg="#2e7d5b">1 · A stick from a tree</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.2} b={b(4)} top={300} bg="#3a86ff">2 · Brush before you pray</Card>
      <Card font={FONT} t={t} a={L(5).start + 0.2} b={b(5)} top={300} bg="#ffb703">3 · Fresh and ready!</Card>
      <Card font={FONT} t={t} a={L(6).start} b={KIDS1130_DUR} top={300} bg="#ff7a00">Your turn! Clean teeth, then pray</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.92)" size={62} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(2), b(3), b(4), b(5)].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1130kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
