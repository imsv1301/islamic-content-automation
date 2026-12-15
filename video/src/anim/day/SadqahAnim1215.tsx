import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1215sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";
import { NightBg, Crescent, Town, Txt, DomeLight, ArCard } from "./SadqahAnim1212";

/* One More Sadqah · 15 Dec 2026 (Rajab 1448, the Urs of Khwaja Gharib Nawaz Rahmatullahi Alaih is on 6 Rajab)
   Sahih al-Bukhari 6007 / Sahih Muslim 2982 (Hazrat Abu Huraira Radi Allahu Anhu): the one who strives for the widow
   and the poor is like the mujahid in the way of Allah. Ordinary modern people only; Khwaja Sahib is never drawn (real
   dargah photo). When the Prophet ﷺ is mentioned: REAL Green Dome photo (d1214/dome_m, Wikimedia CC0). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1215_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: "#f8f4eb", top: "#35607a", topD: "#284a5f", pants: "#1a1f36", shawl: false, skin: ["#e3b58e", "#c99a72", "#a77850"] };
const OLD: Look = { beard: true, beardC: "#d8d8d8", cap: "#f8f4eb", top: "#7a6a55", topD: "#5f5141", pants: "#4a4034", shawl: true, hair: "#cfcfcf", skin: ["#d9ab84", "#bd8f69", "#9a6f4c"] } as Look;
const WIDOW: Look = { beard: false, cap: null, hijab: "#6b6e85", top: "#8b8fa8", topD: "#6d718a", shawl: false, long: true, skin: ["#e0b48e", "#c6966f", "#a27553"] };

const Room: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <defs><linearGradient id={`rm${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1d1430" /><stop offset="100%" stopColor="#4a2c1a" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#rm${id})`} />
    <rect y={1520} width={W} height={400} fill="#2a1a10" />
    <g transform="translate(930 0)"><line x1={0} y1={0} x2={0} y2={330} stroke="#5a3b22" strokeWidth={5} /><path d="M -55 330 L 55 330 L 32 388 L -32 388 Z" fill="#8a5a2a" /><circle cy={400} r={18} fill="#ffe2a0" /><Glow id={`rl${id}`} cx={0} cy={405} r={600} c="#ffb547" o={0.4 + 0.04 * Math.sin(t * 9)} /></g>
  </g>
);
const Bag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -80 -70 Q -110 70 -70 80 L 70 80 Q 110 70 80 -70 Z" fill="#c9a46a" stroke="#8a6a3a" strokeWidth={8} /><path d="M -50 -70 Q -40 -130 0 -84 Q 40 -130 50 -70" stroke="#8a6a3a" strokeWidth={10} fill="none" /><text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#4a3020">RASHAN</text></g>
);
const Med: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-60} y={-70} width={120} height={150} rx={22} fill="#fff" stroke="#9aa7b8" strokeWidth={8} /><rect x={-40} y={-100} width={80} height={34} rx={8} fill="#2a9d8f" /><path d="M -12 -30 h 24 v 24 h 24 v 24 h -24 v 24 h -24 v -24 h -24 v -24 h 24 Z" fill="#2a9d8f" /></g>
);
const Bill: React.FC<{ x: number; y: number; s?: number; paid?: number; r?: number }> = ({ x, y, s = 1, paid = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-70} y={-95} width={140} height={190} rx={10} fill="#fbf3e2" stroke="#b9a582" strokeWidth={6} />{[-55, -25, 5, 35].map((yy) => <line key={yy} x1={-45} y1={yy} x2={45} y2={yy} stroke="#b9a582" strokeWidth={9} />)}{paid > 0 && <g transform={`scale(${paid}) rotate(-18)`}><rect x={-80} y={-34} width={160} height={68} rx={10} fill="none" stroke="#2ec27e" strokeWidth={10} /><text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#2ec27e">PAID</text></g>}</g>
);
const Door: React.FC<{ x: number; open: number }> = ({ x, open }) => (
  <g transform={`translate(${x} 1580)`}><rect x={-190} y={-760} width={380} height={760} rx={18} fill="#5a3a22" /><rect x={-165} y={-735} width={330} height={735} fill="#ffcf7a" opacity={0.3 + 0.65 * open} /><g transform={`translate(-165 0) scale(${1 - 0.85 * open} 1) translate(165 0)`}><rect x={-165} y={-735} width={330} height={735} fill="#35546b" /><circle cx={110} cy={-370} r={22} fill={GOLD} /></g></g>
);
const Street: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g><NightBg t={t} id={id} warm={1} /><rect x={60} y={700} width={440} height={880} fill="#3a2a24" /><rect x={120} y={800} width={120} height={150} rx={10} fill="#ffcf7a" opacity={0.55} /><rect x={580} y={720} width={440} height={860} fill="#4a3526" /><rect y={1570} width={W} height={350} fill="#24170f" /></g>
);
/* S0 hook: an ordinary man hears of a huge reward */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const ne = wt(0, "neki"), aj = wt(0, "ajr"), ra = wt(0, "raah"), ji = wt(0, "jihad");
  return (
    <g>
      <Room t={t} id="0" />
      <g transform="translate(540 1700) scale(0.85)"><Seeker uid="m15a" t={t} look={MAN} blink={blinkAt(t, 1)} brow={t > aj ? 1 : 0.4} wide={t > aj ? 0.5 : 0} smile={t > ji ? 0.9 : 0.3} gazeY={-0.7} rArm={t > ne && t < ra ? [20, 140] : [-6, 8]} lArm={[-6, 8]} tilt={4 * Math.sin(t * 2)} /></g>
      <Txt x={540} y={400} s={pop(t, 0.15)} txt="EK AISI NEKI..." w={620} />
      <Txt x={540} y={560} s={pop(t, aj - 0.2)} txt="JIS KA AJR" w={520} />
      <Txt x={540} y={720} s={pop(t, ra - 0.2)} txt="ALLAH KI RAAH MEIN" w={780} c="#8fe0b0" />
      <Sparkles t={t} at={aj} cx={540} cy={560} n={18} c={GOLD} />
    </g>
  );
};
/* S2: running errands for a widow and a poor man; then a path of light (the reward) */
const S_Effort: React.FC<{ t: number }> = ({ t }) => {
  const be = wt(2, "bewa"), mi = wt(2, "miskeen"), dd = wt(2, "daur"), al = wt(2, "allah"), tr = wt(2, "tarah");
  if (t < al - 0.2) {
    const run = k(t, dd - 0.4, al - 0.3);
    const x = interp(run, [0, 1], [410, 610]);
    return (
      <g>
        <Street t={t} id="15e" />
        <g transform="translate(850 1800) scale(0.66)"><Seeker uid="w15b" t={t} look={WIDOW} blink={blinkAt(t, 2)} smile={0.2 + 0.7 * run} gazeX={-0.8} rArm={[-6, 8]} lArm={[-6, 8]} /></g>
        <g transform="translate(150 1820) scale(0.6)"><Seeker uid="o15b" t={t} look={OLD} blink={blinkAt(t, 3)} smile={0.3 + 0.6 * run} gazeX={0.8} rArm={[-6, 8]} lArm={[-6, 8]} /></g>
        <g transform={`translate(${x} ${1860 - (run > 0 && run < 1 ? 22 * Math.abs(Math.sin(t * 9)) : 0)}) scale(0.68)`}><Seeker uid="m15b" t={t} look={MAN} blink={blinkAt(t, 4)} smile={1} gazeX={0.8} rArm={[-30, 100]} lArm={[-30, 100]} tilt={run < 1 ? 5 : 0} /></g>
        <Bag x={x} y={1480} s={0.9} />
        <Txt x={300} y={720} s={pop(t, be - 0.2)} txt="BEWA" w={340} />
        <Txt x={760} y={720} s={pop(t, mi - 0.2)} txt="MISKEEN" w={400} />
        <Txt x={540} y={870} s={pop(t, dd - 0.2)} txt="DAUR DHOOP" w={520} c="#8fe0b0" />
      </g>
    );
  }
  const walk = k(t, al - 0.2, L(2).end + 0.5);
  return (
    <g>
      <NightBg t={t} id="15p" warm={1} />
      <Crescent x={800} y={520} s={0.6} id="15p" />
      <path d="M 500 900 L 580 900 L 980 1920 L 100 1920 Z" fill={GOLD} opacity={0.28} />
      <Glow id="path15" cx={540} cy={900} r={520} c="#ffd88a" o={0.6} />
      <g transform={`translate(540 ${interp(walk, [0, 1], [1850, 1700])}) scale(${interp(walk, [0, 1], [0.68, 0.56])})`}><Seeker uid="m15c" t={t} look={MAN} back walk={t * 6} /></g>
      <Txt x={540} y={720} s={pop(t, al - 0.15)} txt="ALLAH KI RAAH" w={620} c="#8fe0b0" />
      <Txt x={540} y={870} s={pop(t, tr - 0.2)} txt="JAISA AJR" w={480} />
      <Sparkles t={t} at={tr} cx={540} cy={900} n={20} c={GOLD} />
    </g>
  );
};
/* S3: the narrator's words: like one who prays without tiring and fasts without a gap */
const S_Worship: React.FC<{ t: number }> = ({ t }) => {
  const na = wt(3, "namazi"), th = wt(3, "thakta"), ro = wt(3, "rozadaar"), ng = wt(3, "nagha");
  if (t < wt(3, "aur") - 0.15) {
    return (
      <g>
        <Room t={t} id="3p" />
        <rect x={350} y={640} width={380} height={560} rx={190} fill="#141c3a" stroke="#8a5a2a" strokeWidth={18} />
        <Crescent x={560} y={820} s={0.45} id="15w" />
        {/* a prayer mat and a man sitting in dua at night */}
        <path d="M 270 1540 L 810 1540 L 930 1880 L 150 1880 Z" fill="#245c4a" /><path d="M 310 1575 L 770 1575 L 865 1845 L 215 1845 Z" fill="none" stroke={GOLD} strokeWidth={7} />
        <g transform="translate(540 1800) scale(0.74)"><Seeker uid="m15p" t={t} look={MAN} blink={blinkAt(t, 5)} closed={0.7} smile={0.6} nod={4 * Math.sin(t * 1.5)} rArm={[-10, 120]} lArm={[-10, 120]} /></g>
        <Txt x={540} y={360} s={pop(t, na - 0.2)} txt="JAISE NAMAZI..." w={620} />
        <Txt x={540} y={520} s={pop(t, th - 0.2)} txt="JO THAKTA NAHIN" w={680} c="#8fe0b0" />
      </g>
    );
  }
  return (
    <g>
      <NightBg t={t} id="3r" warm={1} />
      <Txt x={540} y={360} s={pop(t, ro - 0.3)} txt="JAISE ROZADAAR..." w={680} />
      <Txt x={540} y={520} s={pop(t, ng - 0.2)} txt="JO NAGHA NAHIN KARTA" w={820} c="#8fe0b0" />
      {Array.from({ length: 12 }, (_, i) => { const on = k(t, ro - 0.2 + i * 0.16, ro + i * 0.16); const x = 190 + (i % 4) * 233, y = 800 + Math.floor(i / 4) * 230; return <g key={i} transform={`translate(${x} ${y}) scale(${pop(t, wt(3, "aur") + i * 0.05)})`}><rect x={-95} y={-95} width={190} height={190} rx={30} fill={on > 0.5 ? "#2e5b45" : "#fbf3e2"} stroke={GOLD} strokeWidth={6} /><circle cx={0} cy={0} r={46} fill={on > 0.5 ? "#ffd88a" : "#e8dcc4"} />{on > 0.5 && <path d="M -26 2 L -6 22 L 30 -20" stroke="#2e5b45" strokeWidth={14} fill="none" strokeLinecap="round" />}</g>; })}
      <rect y={1580} width={W} height={340} fill="#24170f" />
    </g>
  );
};
/* S4b: the langar deg (objects and ordinary people) */
const S_Deg: React.FC<{ t: number }> = ({ t }) => {
  const gn = wt(4, "yaani"), me = wt(4, "meharbani");
  return (
    <g>
      <NightBg t={t} id="15g" warm={1} />
      <rect y={1540} width={W} height={380} fill="#3a2416" />
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${470 + i * 70} 1590) scale(${1 + 0.25 * Math.sin(t * 12 + i * 2)})`} d="M 0 -120 C 50 -50 40 0 0 0 C -40 0 -50 -50 0 -120 Z" fill={i === 1 ? "#ffd23f" : "#ff7a3d"} />)}
      <path d="M 270 1090 Q 250 1500 540 1500 Q 830 1500 810 1090 Z" fill="#8a6420" stroke="#5d4310" strokeWidth={14} />
      <ellipse cx={540} cy={1090} rx={300} ry={56} fill="#b88a2e" stroke="#5d4310" strokeWidth={12} />
      <ellipse cx={540} cy={1090} rx={250} ry={38} fill="#f6e3b0" />
      {[-90, 0, 90].map((dx, i) => <path key={dx} d={`M ${540 + dx} 1030 q ${30 * Math.sin(t * 3 + i)} -60 0 -120 q ${-30 * Math.sin(t * 3 + i)} -60 0 -120`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.35} />)}
      <g transform="translate(150 1870) scale(0.55)"><Seeker uid="m15g" t={t} look={MAN} blink={blinkAt(t, 8)} smile={1} gazeX={0.8} rArm={[-40 + 14 * Math.sin(t * 5), 90]} lArm={[-6, 8]} /></g>
      <g transform="translate(930 1870) scale(0.55)"><Seeker uid="o15g" t={t} look={OLD} blink={blinkAt(t, 9)} smile={1} gazeX={-0.8} lArm={[-20, 130]} rArm={[-20, 130]} /></g>
      <Txt x={540} y={520} s={pop(t, gn - 0.3)} txt="GHAREEB NAWAZ" w={680} />
      <Txt x={540} y={680} s={pop(t, me - 0.3)} txt="GHAREEBON PAR MEHARBAN" w={880} c="#8fe0b0" />
      <Sparkles t={t} at={me} cx={540} cy={900} n={16} c={GOLD} />
    </g>
  );
};
/* S5: take one job on: ration, medicine, a bill */
const S_Task: React.FC<{ t: number }> = ({ t }) => {
  const km = wt(5, "kaam"), rs = wt(5, "rashan"), dw = wt(5, "dawa"), bl = wt(5, "bill");
  return (
    <g>
      <Room t={t} id="5" />
      <g transform="translate(540 1860) scale(0.66)"><Seeker uid="m15t" t={t} look={MAN} blink={blinkAt(t, 10)} smile={1} gazeY={-0.6} brow={0.4} rArm={t > rs - 0.3 ? [-60, 60 + 8 * Math.sin(t * 7)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Txt x={540} y={420} s={pop(t, km - 0.2)} txt="EK KAAM APNE ZIMME" w={780} />
      <g transform={`translate(220 800) scale(${pop(t, rs - 0.15)})`}><circle r={150} fill="rgba(251,243,226,0.14)" stroke={GOLD} strokeWidth={6} /><Bag x={0} y={14} /></g>
      <g transform={`translate(540 800) scale(${pop(t, dw - 0.15)})`}><circle r={150} fill="rgba(251,243,226,0.14)" stroke={GOLD} strokeWidth={6} /><Med x={0} y={10} /></g>
      <g transform={`translate(860 800) scale(${pop(t, bl - 0.15)})`}><circle r={150} fill="rgba(251,243,226,0.14)" stroke={GOLD} strokeWidth={6} /><Bill x={0} y={0} s={0.9} paid={pop(t, bl + 0.35)} /></g>
      <Sparkles t={t} at={bl + 0.35} cx={860} cy={800} n={12} c="#2ec27e" />
    </g>
  );
};
/* S6: help quietly, so their dignity stays safe */
const S_Quiet: React.FC<{ t: number }> = ({ t }) => {
  const kh = wt(6, "khamoshi"), iz = wt(6, "izzat"), sl = wt(6, "salamat");
  const put = k(t, L(6).start, kh + 0.3), leave = k(t, kh + 0.4, iz + 0.4), open = k(t, iz + 0.1, iz + 0.8);
  return (
    <g>
      <Street t={t} id="15q" />
      <Door x={720} open={open} />
      {open > 0.4 && <g transform="translate(730 1600) scale(0.6)"><Seeker uid="w15q" t={t} look={WIDOW} blink={blinkAt(t, 11)} smile={1} gazeY={0.8} gazeX={-0.3} rArm={[-20, 140]} lArm={[-6, 8]} /></g>}
      <g transform={`translate(${interp(leave, [0, 1], [interp(put, [0, 1], [150, 470]), 130])} ${1860 - (put < 1 || (leave > 0 && leave < 1) ? 10 * Math.abs(Math.sin(t * 6)) : 0)}) scale(0.66)`}><Seeker uid="m15q" t={t} look={MAN} blink={blinkAt(t, 12)} smile={0.8} gazeX={leave > 0 ? 0.5 : 0.8} rArm={[-30, 100]} lArm={t < kh + 0.3 ? [-30, 100] : [-6, 8]} /></g>
      <Bag x={interp(put, [0, 1], [260, 650])} y={interp(k(t, kh, kh + 0.4), [0, 1], [1480, 1660])} s={0.95} />
      <Txt x={540} y={420} s={pop(t, kh - 0.2)} txt="KHAMOSHI SE" w={560} />
      <Txt x={540} y={580} s={pop(t, iz - 0.2)} txt="IZZAT SALAMAT" w={640} c="#8fe0b0" />
      <Sparkles t={t} at={sl} cx={720} cy={1100} n={14} c={GOLD} />
    </g>
  );
};
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start, kl = wt(7, "madad"), cm = wt(7, "video"), bh = wt(7, "bhejein");
  const txt = "Yeh video bhejein...";
  return (
    <g>
      <NightBg t={t} id="15z" />
      <Crescent x={540} y={520} s={0.6} id="15z" />
      <g transform={`translate(540 1000) scale(${pop(t, a + 0.15)})`}>
        <rect x={-430} y={-200} width={860} height={360} rx={44} fill="#fbf3e2" stroke={GOLD} strokeWidth={8} />
        <text y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#4a3020">KISE MADAD KI ZAROORAT HAI?</text>
        <rect x={-340} y={-60} width={680} height={130} rx={60} fill="#fff" stroke="#c9b48a" strokeWidth={5} />
        <text x={-300} y={22} fontFamily={FONT} fontWeight={700} fontSize={48} fill="#2a1a10">{txt.slice(0, Math.floor(k(t, kl, cm + 0.8) * txt.length))}{Math.sin(t * 8) > 0 ? "|" : ""}</text>
      </g>
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, bh - 0.8 + i * 0.25, bh - 0.5 + i * 0.25); const x = 140 + i * 200, y = 1500 - (i % 2) * 90; return <g key={i} transform={`translate(${x} ${y})`}><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on} /><Glow id={`sl15${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      {Array.from({ length: 6 }, (_, i) => { const r = rn(i + 613), d = ((t * 0.4 + r()) % 1); return <Heart key={i} x={200 + r() * 680} y={1550 - d * 500} s={0.5 + r() * 0.4} o={0.5 * (1 - d)} c={GOLD} />; })}
    </g>
  );
};
export const SadqahAnim1215: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const deg = wt(4, "yaani") - 0.45;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode; photo?: string; pos?: string }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hook t={t} /> },
    { a: b(0), b: b(1), r: (t) => <DomeLight t={t} />, photo: "d1214/dome_m.jpg" },
    { a: b(1), b: b(2), r: (t) => <S_Effort t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Worship t={t} /> },
    { a: b(3), b: deg, r: () => null, photo: "d1215/ajmer_night.jpg" },
    { a: deg, b: b(4), r: (t) => <S_Deg t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Task t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Quiet t={t} /> },
    { a: b(6), b: SADQAH1215_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1215_DUR - 0.7, SADQAH1215_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.16), 1 - Math.abs(t - deg) / 0.16);
  const push = 1 + 0.035 * ((t % 7) / 7);
  const cur = SHOTS.find((s) => t >= s.a && t < s.b);
  return (
    <AbsoluteFill style={{ background: "#140d1c" }}>
      {cur?.photo && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile(cur.photo)} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.03 + 0.12 * k(t, cur.a, cur.b)})`, filter: "saturate(1.05) sepia(0.12)" }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i} transform={`translate(540 960) scale(${s.photo ? 1 : push}) translate(-540 -960)`}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "rgba(20,12,24,0.85)", color: GOLD, border: `3px solid ${GOLD}`, borderRadius: 40, padding: "10px 26px", fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: "0.1em" }}>ONE MORE SADQAH · HADITH</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={38}>Abu Huraira (Radi Allahu Anhu)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.7} b={b(1)} top={420} bg={GOLD} fg="#1d1420" size={40}>Sahih al-Bukhari 6007 · Muslim 2982</Card>
      <ArCard t={t} a={L(2).start + 0.15} b={b(2) - 0.15} top={220} fs={44} ar="السَّاعِي عَلَى الأَرْمَلَةِ وَالْمِسْكِينِ كَالْمُجَاهِدِ فِي سَبِيلِ اللَّهِ" ro={"\"Bewa aur miskeen ke liye daur dhoop karne wala, Allah ki raah mein jihad karne wale ki tarah hai.\""} ref_="SAHIH AL-BUKHARI 6007" />
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={deg - 0.1} top={260} bg={GOLD} fg="#1d1420" size={48}>6 Rajab · Urs Mubarak</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.8} b={deg - 0.1} top={1330} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={38}>Khwaja Gharib Nawaz (Rahmatullahi Alaih)<br />Ajmer Sharif</Card>
      <Card font={FONT} t={t} a={L(7).start + 0.3} b={SADQAH1215_DUR} top={260} bg={GOLD} fg="#1d1420" size={44}>Kisi apne ko bhejein</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.88)" size={52} top={1640} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1215sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
