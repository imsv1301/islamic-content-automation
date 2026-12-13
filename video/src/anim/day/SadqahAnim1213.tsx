import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1213sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";
import { NightBg, Crescent, Town, Txt, DomeLight, ArCard } from "./SadqahAnim1212";

/* One More Sadqah · 13 Dec 2026 (start of Rajab 1448) · "Do ne'matein: sehat aur faarigh waqt" Sahih al-Bukhari 6412
   (Hazrat Ibn Abbas Radi Allahu Anhuma). Ordinary modern people only. When the Prophet ﷺ is mentioned: REAL Green Dome
   photo (d1114/dome_k). Warm cinematic palette. No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1213_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: "#f8f4eb", top: "#35607a", topD: "#284a5f", pants: "#1a1f36", shawl: false, skin: ["#e3b58e", "#c99a72", "#a77850"] };
const OLD: Look = { beard: true, beardC: "#d8d8d8", cap: "#f8f4eb", top: "#7a6a55", topD: "#5f5141", pants: "#4a4034", shawl: true, hair: "#cfcfcf", skin: ["#d9ab84", "#bd8f69", "#9a6f4c"] } as Look;

const Room: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <defs><linearGradient id={`rm${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1d1430" /><stop offset="100%" stopColor="#4a2c1a" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#rm${id})`} />
    <rect y={1520} width={W} height={400} fill="#2a1a10" />
    <g transform="translate(930 0)"><line x1={0} y1={0} x2={0} y2={330} stroke="#5a3b22" strokeWidth={5} /><path d="M -55 330 L 55 330 L 32 388 L -32 388 Z" fill="#8a5a2a" /><circle cy={400} r={18} fill="#ffe2a0" opacity={flick(t, 2)} /><Glow id={`rl${id}`} cx={0} cy={405} r={600} c="#ffb547" o={0.4} /></g>
  </g>
);
const HeartIcon: React.FC<{ s: number; t: number }> = ({ s, t }) => (<g transform={`scale(${s * (1 + 0.07 * Math.max(0, Math.sin(t * 6)))})`}><path d="M 0 66 C -130 -22 -88 -130 0 -66 C 88 -130 130 -22 0 66 Z" fill="#e2566a" /></g>);
/* hourglass: p = fraction of sand fallen; origin = centre */
const Glass: React.FC<{ s: number; p: number; t: number }> = ({ s, p, t }) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-132} width={160} height={24} rx={10} fill="#8a5a2a" /><rect x={-80} y={108} width={160} height={24} rx={10} fill="#8a5a2a" />
    <path d="M -64 -108 L 64 -108 L 8 0 L 64 108 L -64 108 L -8 0 Z" fill="#eaf4ff" opacity={0.35} stroke="#eaf4ff" strokeWidth={5} />
    <path d={`M ${-52 * (1 - p)} ${-90 * (1 - p)} L ${52 * (1 - p)} ${-90 * (1 - p)} L 0 -4 Z`} fill={GOLD} />
    <path d={`M -58 104 L 58 104 L 0 ${104 - 90 * p} Z`} fill={GOLD} />
    {p < 1 && <line x1={0} y1={0} x2={0} y2={100 - 90 * p} stroke={GOLD} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-t * 80} />}
  </g>
);
const NCard: React.FC<{ x: number; y: number; s: number; label: string; children: React.ReactNode; lit: number }> = ({ x, y, s, label, children, lit }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-270} width={460} height={500} rx={44} fill="rgba(20,12,24,0.92)" stroke={GOLD} strokeWidth={4 + 6 * lit} />
    <g transform="translate(0 -60)">{children}</g>
    <text y={185} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={label.length > 8 ? 44 : 60} fill={GOLD}>{label}</text>
  </g>
);
/* S0 hook: two glowing gifts over an ordinary man busy with his phone, days (calendar sheets) flying away */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const ne = wt(0, "ne'matein"), pa = wt(0, "paas"), za = wt(0, "zaaya");
  return (
    <g>
      <Room t={t} id="0" />
      <NCard x={285} y={720} s={pop(t, 0.1)} label="?" lit={k(t, ne, ne + 0.4)}><HeartIcon s={1.2} t={t} /></NCard>
      <NCard x={795} y={720} s={pop(t, 0.3)} label="?" lit={k(t, pa, pa + 0.4)}><Glass s={1.1} p={k(t, 0.3, L(0).end)} t={t} /></NCard>
      <g transform="translate(540 1900) scale(0.8)"><Seeker uid="m13a" t={t} look={MAN} blink={blinkAt(t, 1)} smile={0.3} gazeY={0.8} nod={10} rArm={[-10, 120]} lArm={[-10, 100]} /></g>
      <g transform={`translate(540 ${1900 - 0.8 * 500})`}><rect x={-34} y={-58} width={68} height={112} rx={12} fill="#10131f" /><rect x={-27} y={-49} width={54} height={90} rx={6} fill="#8fd0ff" opacity={0.6 + 0.3 * Math.sin(t * 9)} /></g>
      {t > za - 0.4 && Array.from({ length: 10 }, (_, i) => { const r = rn(i + 7), d = ((t - za + 0.4) * 0.55 + r()) % 1; return <g key={i} transform={`translate(${540 + (i % 2 ? 1 : -1) * (210 + r() * 170 + d * 160)} ${1420 - d * 420}) rotate(${d * 200 - 60 + i * 30})`} opacity={1 - d}><rect x={-34} y={-42} width={68} height={84} rx={8} fill="#fbf3e2" /><rect x={-34} y={-42} width={68} height={22} fill="#c0504a" /></g>; })}
    </g>
  );
};
/* S2: the two blessings named, each lights up on its word; question marks of the people who miss them */
const S_Two: React.FC<{ t: number }> = ({ t }) => {
  const dh = wt(2, "dhoke"), se = wt(2, "sehat"), wq = wt(2, "faarigh");
  return (
    <g>
      <NightBg t={t} id="13b" warm={1} />
      <NCard x={285} y={1000} s={pop(t, L(2).start + 0.1)} label={t > se - 0.2 ? "SEHAT" : "?"} lit={k(t, se - 0.2, se + 0.2)}><HeartIcon s={1.3 * (1 + 0.15 * pop(t, se))} t={t} /></NCard>
      <NCard x={795} y={1000} s={pop(t, L(2).start + 0.35)} label={t > wq - 0.2 ? "FAARIGH WAQT" : "?"} lit={k(t, wq - 0.2, wq + 0.2)}><Glass s={1.2} p={k(t, L(2).start, L(2).end)} t={t} /></NCard>
      <Txt x={540} y={1340} s={pop(t, dh - 0.2)} txt="LOG DHOKE MEIN" w={640} c="#ff9a8a" />
      <Sparkles t={t} at={se} cx={285} cy={1000} n={12} c={GOLD} />
      <Sparkles t={t} at={wq} cx={795} cy={1000} n={12} c={GOLD} />
    </g>
  );
};
/* S3: today strong and free; tomorrow old and tired, or buried in work */
const S_Kal: React.FC<{ t: number }> = ({ t }) => {
  const ch = wt(3, "chalta"), th = wt(3, "thak"), wq = wt(3, "waqt"), ms = wt(3, "masroofiyat");
  const phase = t < wt(3, "kal") - 0.15 ? 0 : t < wt(3, "aaj", 1) - 0.15 ? 1 : t < wt(3, "kal", 1) - 0.15 ? 2 : 3;
  return (
    <g>
      {phase === 1 ? <NightBg t={t} id="13k" /> : <Room t={t} id="3" />}
      {(phase === 0 || phase === 2) && <g transform={`translate(${phase === 0 ? interp(t, [L(3).start, th], [360, 620]) : 540} 1880)`}><g transform={`translate(0 ${phase === 0 ? -14 * Math.abs(Math.sin(t * 7)) : 0})`}><Seeker uid="m13c" t={t} look={MAN} blink={blinkAt(t, 2)} smile={1} brow={0.4} rArm={phase === 0 ? [-20 + 30 * Math.sin(t * 7), 30] : [-20, 140]} lArm={phase === 0 ? [-20 - 30 * Math.sin(t * 7), 30] : [-6, 8]} /></g></g>}
      {phase === 1 && <g>
        <rect x={360} y={1420} width={360} height={60} rx={20} fill="#6e452c" /><rect x={360} y={1180} width={50} height={440} rx={16} fill="#6e452c" /><rect x={680} y={1460} width={30} height={160} fill="#6e452c" />
        <g transform="translate(540 1880)"><Seeker uid="o13c" t={t} look={OLD} blink={blinkAt(t, 3)} closed={k(t, th, th + 0.8) * 0.8} smile={0.1} brow={-0.3} nod={18 * k(t, th - 0.3, th + 0.6)} tilt={8} rArm={[-6, 8]} lArm={[-10, 40]} /></g>
        <path d="M 300 1270 Q 270 1260 268 1300 L 262 1600" stroke="#8a5a2a" strokeWidth={20} fill="none" strokeLinecap="round" />
      </g>}
      {phase === 3 && <g>
        <g transform="translate(540 1880)"><Seeker uid="m13d" t={t} look={MAN} blink={blinkAt(t, 4)} wide={0.6} brow={0.8} smile={0} mouthOpen={0.15} gazeX={Math.sin(t * 6)} rArm={[-30, 150]} lArm={[-30, 150]} /></g>
        {Array.from({ length: 8 }, (_, i) => { const p = pop(t, ms - 0.4 + i * 0.1); const x = i % 2 ? 860 : 220, y = 1480 - Math.floor(i / 2) * 170; return p <= 0 ? null : <g key={i} transform={`translate(${x + 8 * Math.sin(t * 5 + i)} ${y}) scale(${p})`}><rect x={-90} y={-60} width={180} height={120} rx={14} fill="#d9b36a" stroke="#8a6420" strokeWidth={6} /><path d="M -60 -20 H 60 M -60 10 H 40 M -60 40 H 50" stroke="#6e5420" strokeWidth={8} /></g>; })}
      </g>}
      <Txt x={540} y={620} s={phase === 0 ? pop(t, ch - 0.3) : 0} txt="AAJ: TAAQAT" w={520} c="#8fe0b0" />
      <Txt x={540} y={620} s={phase === 1 ? pop(t, wt(3, "kal") - 0.1) : 0} txt="KAL: THAKAN?" w={560} c="#ff9a8a" />
      <Txt x={540} y={620} s={phase === 2 ? pop(t, wq - 0.3) : 0} txt="AAJ: FURSAT" w={520} c="#8fe0b0" />
      <Txt x={540} y={620} s={phase === 3 ? pop(t, ms - 0.4) : 0} txt="KAL: MASROOFIYAT?" w={720} c="#ff9a8a" />
    </g>
  );
};
/* S4: Rajab's crescent; Rajab -> Sha'ban -> Ramazan on a lamp-lit road */
const S_Rajab: React.FC<{ t: number }> = ({ t }) => {
  const rj = wt(4, "rajab"), rm = wt(4, "ramazan"), ty = wt(4, "tayyari");
  const go = k(t, ty - 0.2, L(4).end + 0.3);
  return (
    <g>
      <NightBg t={t} id="13r" />
      <Crescent x={780} y={640} s={0.9} id="13r" />
      <Town t={t} y={1340} />
      <rect y={1540} width={W} height={380} fill="#24170f" />
      {[{ x: 200, l: "RAJAB", at: rj }, { x: 540, l: "SHA'BAN", at: rm - 0.4 }, { x: 880, l: "RAMAZAN", at: rm }].map((m, i) => <g key={i} transform={`translate(${m.x} 1000) scale(${pop(t, m.at - 0.15)})`}><rect x={-160} y={-70} width={320} height={140} rx={30} fill={i === 0 || go > i / 2.2 ? "#2e5b45" : "#fbf3e2"} stroke={GOLD} strokeWidth={6} /><text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill={i === 0 || go > i / 2.2 ? "#fff" : "#4a3020"}>{m.l}</text></g>)}
      <g transform={`translate(${interp(go, [0, 1], [240, 760])} ${1610 - 8 * Math.abs(Math.sin(t * 6))}) scale(0.5)`}><Seeker uid="m13r" t={t} look={MAN} blink={blinkAt(t, 5)} smile={0.9} gazeX={0.8} rArm={[-20 + 25 * Math.sin(t * 6), 30]} lArm={[-20 - 25 * Math.sin(t * 6), 30]} /></g>
      <Txt x={540} y={820} s={pop(t, ty - 0.2)} txt="TAYYARI ABHI SE" w={680} />
    </g>
  );
};
/* S5: sehat: a nafl fast (closed meal waiting for sunset), then two rak'at */
const S_Sehat: React.FC<{ t: number }> = ({ t }) => {
  const rz = wt(5, "roza"), nm = wt(5, "namaz"), ya = wt(5, "ya"), rk = wt(5, "rakat");
  if (t < ya - 0.15) {
    const sun = k(t, L(5).start, ya);
    return (
      <g>
        <NightBg t={t} id="13s" warm={1} />
        <circle cx={540} cy={interp(sun, [0, 1], [760, 1180])} r={150} fill="#ffb05a" opacity={0.95} />
        <rect y={1250} width={W} height={670} fill="#2a1a10" />
        <rect x={180} y={1330} width={720} height={50} rx={16} fill="#8a5a2a" />
        <g transform="translate(400 1320)"><ellipse rx={130} ry={24} fill="#fbf3e2" />{[-60, -10, 40].map((x, i) => <ellipse key={i} cx={x + 8} cy={-24 - (i % 2) * 8} rx={38} ry={22} fill="#6e3b1f" />)}</g>
        <g transform="translate(700 1250)"><path d="M -50 -70 L 50 -70 L 38 70 L -38 70 Z" fill="#eaf7ff" opacity={0.7} stroke="#8ecae6" strokeWidth={7} /><path d="M -43 -30 L 43 -30 L 34 62 L -34 62 Z" fill="#5ec8f2" /></g>
        <Txt x={540} y={620} s={pop(t, rz - 0.3)} txt="EK NAFL ROZA" w={600} />
      </g>
    );
  }
  return (
    <g>
      <Room t={t} id="5" />
      <path d="M 370 1560 L 710 1560 L 790 1870 L 290 1870 Z" fill="#2e5b45" stroke={GOLD} strokeWidth={8} />
      <path d="M 450 1610 Q 540 1560 630 1610 L 660 1800 L 420 1800 Z" fill="none" stroke={GOLD} strokeWidth={6} />
      <g transform="translate(540 1810)"><Seeker uid="m13n" t={t} look={MAN} blink={blinkAt(t, 6)} closed={0.5} smile={0.4} nod={8} gazeY={0.8} rArm={[12, 46]} lArm={[12, 46]} /></g>
      <Txt x={540} y={620} s={pop(t, rk - 0.3)} txt="DO RAK'AT NAFL" w={660} />
      <Sparkles t={t} at={nm} cx={540} cy={470} n={12} c={GOLD} />
    </g>
  );
};
/* S6: fursat: a page of the Quran, or an elder's work (carrying his bags) */
const S_Fursat: React.FC<{ t: number }> = ({ t }) => {
  const qr = wt(6, "quran"), ya = wt(6, "ya"), bz = wt(6, "buzurg"), km = wt(6, "kaam");
  if (t < ya - 0.15) {
    const turn = k(t, qr + 0.3, qr + 1.0);
    return (
      <g>
        <NightBg t={t} id="13q" warm={1} />
        <Glow id="qr13" cx={540} cy={1180} r={720} c="#ffd88a" o={0.45} />
        <rect y={1560} width={W} height={360} fill="#7a2e2e" />
        <g transform={`translate(540 1330) scale(${1.15 * pop(t, L(6).start + 0.2)})`}>
          <path d="M -250 40 L 190 260 M 250 40 L -190 260" stroke="#8a5a2a" strokeWidth={40} strokeLinecap="round" />
          <path d="M -330 -110 Q -170 -170 0 -100 L 0 90 Q -170 20 -330 80 Z" fill="#fffaf0" stroke="#2e5b45" strokeWidth={14} />
          <path d="M 330 -110 Q 170 -170 0 -100 L 0 90 Q 170 20 330 80 Z" fill="#fffaf0" stroke="#2e5b45" strokeWidth={14} />
          {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M -290 ${-75 + i * 36} Q -170 ${-115 + i * 36} -35 ${-60 + i * 36}`} stroke={GOLD} strokeWidth={7} fill="none" /><path d={`M 290 ${-75 + i * 36} Q 170 ${-115 + i * 36} 35 ${-60 + i * 36}`} stroke={GOLD} strokeWidth={7} fill="none" /></g>)}
          {turn > 0 && turn < 1 && <path d={`M 0 -100 Q ${170 * Math.cos(turn * Math.PI)} ${-170 - 60 * Math.sin(turn * Math.PI)} ${330 * Math.cos(turn * Math.PI)} -110 L ${330 * Math.cos(turn * Math.PI)} 80 Q ${170 * Math.cos(turn * Math.PI)} 20 0 90 Z`} fill="#fff6e2" stroke="#2e5b45" strokeWidth={8} />}
        </g>
        <Txt x={540} y={720} s={pop(t, qr - 0.2)} txt="EK SAFHA QURAN" w={660} />
      </g>
    );
  }
  const walk = k(t, ya, L(6).end + 0.3);
  return (
    <g>
      <NightBg t={t} id="13h" warm={1} />
      <Town t={t} y={1300} />
      <rect y={1540} width={W} height={380} fill="#24170f" />
      <g transform={`translate(${interp(walk, [0, 1], [240, 320])} 1850) scale(0.85)`}><Seeker uid="o13h" t={t} look={OLD} blink={blinkAt(t, 7)} smile={0.3 + 0.7 * walk} tilt={6} gazeX={0.8} rArm={[-6, 8]} lArm={[-20, 50]} /></g>
      <g transform={`translate(${interp(walk, [0, 1], [760, 800])} ${1850 - 8 * Math.abs(Math.sin(t * 6))}) scale(0.88)`}><Seeker uid="m13h" t={t} look={MAN} blink={blinkAt(t, 8)} smile={0.9} gazeX={-0.8} rArm={[14, 8]} lArm={[14, 8]} /></g>
      {[-1, 1].map((d) => <g key={d} transform={`translate(${interp(walk, [0, 1], [760, 800]) + d * 165} ${1525 - 8 * Math.abs(Math.sin(t * 6))})`}><path d="M -26 -10 Q 0 -52 26 -10" stroke="#8a5a2a" strokeWidth={10} fill="none" /><path d="M -58 -10 L 58 -10 L 48 100 L -48 100 Z" fill="#c9a15a" stroke="#8a6420" strokeWidth={6} /></g>)}
      <Txt x={540} y={720} s={pop(t, bz - 0.2)} txt="BUZURG KA KAAM" w={680} />
      <Sparkles t={t} at={km} cx={540} cy={950} n={14} c={GOLD} />
    </g>
  );
};
/* S7: the question to the viewer: phone comment box, then share lamps */
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start, cm = wt(7, "comment"), bh = wt(7, "bhejein"), nk = wt(7, "neki");
  const txt = "Aaj main...";
  return (
    <g>
      <NightBg t={t} id="13z" />
      <Crescent x={540} y={520} s={0.6} id="13z" />
      <g transform={`translate(540 1000) scale(${pop(t, a + 0.2)})`}>
        <rect x={-380} y={-200} width={760} height={360} rx={44} fill="#fbf3e2" stroke={GOLD} strokeWidth={8} />
        <text y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#4a3020">AAJ KI NEKI?</text>
        <rect x={-320} y={-60} width={640} height={130} rx={60} fill="#fff" stroke="#c9b48a" strokeWidth={5} />
        <text x={-270} y={22} fontFamily={FONT} fontWeight={700} fontSize={52} fill="#2a1a10">{txt.slice(0, Math.floor(k(t, nk, cm + 0.8) * txt.length))}{Math.sin(t * 8) > 0 ? "|" : ""}</text>
      </g>
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, bh - 0.8 + i * 0.3, bh - 0.5 + i * 0.3); const x = 140 + i * 200, y = 1500 - (i % 2) * 90; return <g key={i} transform={`translate(${x} ${y})`}><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i)} /><Glow id={`sl13${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      {Array.from({ length: 6 }, (_, i) => { const r = rn(i + 613), d = ((t * 0.4 + r()) % 1); return <Heart key={i} x={200 + r() * 680} y={1550 - d * 500} s={0.5 + r() * 0.4} o={0.5 * (1 - d)} c={GOLD} />; })}
    </g>
  );
};
export const SadqahAnim1213: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode; photo?: string }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hook t={t} /> },
    { a: b(0), b: b(1), r: (t) => <DomeLight t={t} />, photo: "d1114/dome_k.jpg" },
    { a: b(1), b: b(2), r: (t) => <S_Two t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Kal t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Rajab t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Sehat t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Fursat t={t} /> },
    { a: b(6), b: SADQAH1213_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1213_DUR - 0.7, SADQAH1213_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.16), 1 - Math.abs(t - (wt(5, "ya") - 0.15)) / 0.14, 1 - Math.abs(t - (wt(6, "ya") - 0.15)) / 0.14);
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
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={40}>Hazrat Ibn Abbas (Radi Allahu Anhuma)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.7} b={b(1)} top={420} bg={GOLD} fg="#1d1420" size={44}>Sahih al-Bukhari 6412</Card>
      <ArCard t={t} a={L(2).start + 0.2} b={b(2) - 0.2} top={250} fs={48} ar="نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ الصِّحَّةُ وَالْفَرَاغُ" ro={"\"Do ne'matein hain jin mein bahut se log khasaare mein hain: sehat aur faraaghat.\""} ref_="SAHIH AL-BUKHARI 6412" />
      <Card font={FONT} t={t} a={L(7).start + 0.3} b={SADQAH1213_DUR} top={1220} bg={GOLD} fg="#1d1420" size={44}>Comment karein · kisi apne ko bhejein</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.88)" size={52} top={1640} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1213sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
