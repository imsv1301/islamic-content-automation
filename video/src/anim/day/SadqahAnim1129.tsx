import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1129sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, Stars, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Rain, Hand, W, H, rn } from "./AnimKit";

/* One More Sadqah · 29 Nov 2026 · Short 22 "Har haal mein khair" Sahih Muslim 2999 (Hazrat Suhaib Radi Allahu Anhu):
   "How wonderful is the affair of the believer: all of it is good, and that is for none but the believer. If something
   pleasing befalls him he is grateful, and that is good for him; if hardship befalls him he is patient, and that is good
   for him." Warm cinematic palette. An ordinary man acts it out (good news / a loss); the Sahabi is never shown; when the
   Prophet ﷺ is mentioned: the REAL Green Dome (Pixabay 198164 aerial frame, d1114/dome_k). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1129_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: null, top: "#3d5a80", topD: "#2c4260", pants: "#1a1f36", shawl: false, hair: "#1a120c", skin: ["#e3b58e", "#c99a72", "#a77850"] };
const MAN2: Look = { beard: true, cap: "#f8f4eb", top: "#efe6d2", topD: "#cdbf9f", pants: "#d9cdb2", shawl: false, skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };

/* warm room (good news) or cold rainy street (hardship) */
const Warm: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <defs><linearGradient id={`wm${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a1d12" /><stop offset="100%" stopColor="#7a4420" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#wm${id})`} />
    <rect x={640} y={500} width={300} height={380} rx={20} fill="#ffcf7a" opacity={0.25} /><rect x={784} y={500} width={12} height={380} fill="#3a1d12" /><rect x={640} y={684} width={300} height={12} fill="#3a1d12" />
    <Glow id={`wg${id}`} cx={790} cy={690} r={600} c="#ffb547" o={0.35 * flick(t, 2)} />
    <rect y={1480} width={W} height={440} fill="#2a160c" />
  </g>
);
const Cold: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <defs><linearGradient id={`cd${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0a0f1e" /><stop offset="100%" stopColor="#23304a" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#cd${id})`} />
    {[[60, 700, 260, 780], [380, 600, 260, 880], [760, 680, 280, 800]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#141a2c" />)}
    <rect y={1480} width={W} height={440} fill="#1a2236" />
    <Rain t={t} n={80} o={0.4} />
  </g>
);
const Jar: React.FC<{ x: number; y: number; fill: number; s?: number }> = ({ x, y, fill, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-260} width={220} height={260} rx={40} fill="#ffffff" opacity={0.12} stroke="#fff" strokeWidth={6} />
    <rect x={-104} y={-4 - 250 * fill} width={208} height={250 * fill} rx={34} fill={GOLD} opacity={0.85} />
    <rect x={-80} y={-290} width={160} height={36} rx={12} fill="#b8893a" />
    <text y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#1d1420">KHAIR</text>
  </g>
);
const Coin: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label = "+" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={46} fill={GOLD} stroke="#b8893a" strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#1d1420">{label}</text></g>
);

/* S0: split: left warm room, the man smiles with hands up (SHUKR); right rainy street, the same man, hand on heart (SABR); on "raaz" a gold key turns in the middle */
const S_Split: React.FC<{ t: number }> = ({ t }) => {
  const sh = wt(0, "shukr"), sa = wt(0, "sabr"), rz = wt(0, "raaz");
  const l = k(t, 0, 0.5), r = k(t, sa - 0.8, sa - 0.2);
  return (
    <g>
      <svg x={0} y={0} width={540} height={H} viewBox={`270 0 540 ${H}`}><Warm t={t} id="s0" /><g transform="translate(540 1720) scale(0.85)"><Seeker uid="sp29a" t={t} look={MAN} blink={blinkAt(t, 1)} smile={0.9} brow={0.4} gazeY={-0.4} lArm={t > sh - 0.3 ? [-20, 140] : [-6, 8]} rArm={t > sh - 0.3 ? [-20, 140] : [-6, 8]} /></g></svg>
      <svg x={540} y={0} width={540} height={H} viewBox={`270 0 540 ${H}`} opacity={0.3 + 0.7 * r}><Cold t={t} id="s0" /><g transform="translate(540 1720) scale(0.85)"><Seeker uid="sp29b" t={t} look={MAN} blink={blinkAt(t, 2)} smile={0.1} brow={0.3} closed={t > sa ? 0.8 : 0} nod={t > sa ? 8 : 0} rArm={t > sa - 0.3 ? [40, 115] : [-6, 8]} lArm={[-6, 8]} /></g></svg>
      <rect x={536} y={0} width={8} height={H} fill={GOLD} opacity={0.8} />
      {pop(t, sh - 0.1) > 0 && <g transform={`translate(270 780) scale(${pop(t, sh - 0.1) * l})`}><text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill={GOLD}>SHUKR</text></g>}
      {pop(t, sa - 0.1) > 0 && <g transform={`translate(810 780) scale(${pop(t, sa - 0.1)})`}><text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill="#9cc3ff">SABR</text></g>}
      {pop(t, rz - 0.2) > 0 && <g transform={`translate(540 1100) scale(${pop(t, rz - 0.2) * 1.2})`}>
        <circle r={110} fill="#1d1420" stroke={GOLD} strokeWidth={8} />
        <g transform={`rotate(${90 * k(t, rz + 0.2, rz + 0.8)})`}><circle cx={-30} r={34} fill="none" stroke={GOLD} strokeWidth={14} /><rect x={0} y={-8} width={70} height={16} fill={GOLD} /><rect x={50} y={8} width={12} height={22} fill={GOLD} /></g>
      </g>}
      <Sparkles t={t} at={rz + 0.8} cx={540} cy={1100} n={14} />
    </g>
  );
};
const S_Dome: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#2a1408" opacity={0.18} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${80 + i * 130} -40 L ${150 + i * 130} -40 L ${250 + i * 140} 1920 L ${30 + i * 120} 1920 Z`} fill="#ffe8b0" opacity={0.04 + 0.03 * Math.sin(t * 1.3 + i)} />)}
  </g>
);
/* S2: a road forks into a sunny path and a rainy path; both bend back to the same glowing gate (KHAIR); a traveller walks toward it */
const S_Paths: React.FC<{ t: number }> = ({ t }) => {
  const aj = wt(2, "ajeeb"), kh = wt(2, "khair"), so = wt(2, "sirf");
  const gate = pop(t, kh - 0.2, 0.5), w = k(t, L(2).start, L(2).end + 0.3);
  return (
    <g>
      <rect width={W} height={H} fill="#120b1a" />
      <Stars t={t} o={0.7} />
      <rect x={0} y={0} width={540} height={1200} fill="#ffb547" opacity={0.07} />
      <rect x={540} y={0} width={540} height={1200} fill="#4a6fa5" opacity={0.08} />
      <path d="M 540 1900 L 540 1500 Q 200 1300 330 1000 Q 400 820 540 700" stroke="#c9934a" strokeWidth={70} fill="none" opacity={0.85} />
      <path d="M 540 1500 Q 880 1300 750 1000 Q 680 820 540 700" stroke="#5b7bb0" strokeWidth={70} fill="none" opacity={0.85} />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={240 + (i % 3) * 60} cy={900 + Math.floor(i / 3) * 140} r={10 + 3 * Math.sin(t * 3 + i)} fill="#ffd166" opacity={0.7} />)}
      <g opacity={0.6}>{Array.from({ length: 24 }, (_, i) => { const r = rn(i + 80), x = 640 + r() * 360, y = ((r() * 900 + t * 1400) % 900) + 700; return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 30} stroke="#bcd3ff" strokeWidth={3} />; })}</g>
      <g transform={`translate(540 640) scale(${gate})`}>
        <Glow id="gt29" cx={0} cy={0} r={360} c="#ffd27a" o={0.7} />
        <path d="M -130 120 L -130 -40 Q -130 -170 0 -200 Q 130 -170 130 -40 L 130 120 Z" fill="#ffe8b0" opacity={0.9} />
        <text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#1d1420">KHAIR</text>
      </g>
      <g transform={`translate(540 ${interp(w, [0, 1], [1900, 1620])}) scale(${interp(w, [0, 1], [0.55, 0.42])})`}><Seeker uid="pt29" t={t} look={MAN} back walk={t * 7} lArm={[8 * Math.sin(t * 7), 10]} rArm={[-8 * Math.sin(t * 7), 10]} /></g>
      {pop(t, aj - 0.1) > 0 && t < kh + 0.3 && <g transform={`translate(540 380) scale(${pop(t, aj - 0.1)})`}><text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill={GOLD}>AJEEB!</text></g>}
      {pop(t, so - 0.1) > 0 && <g transform={`translate(540 380) scale(${pop(t, so - 0.1)})`}><rect x={-330} y={-70} width={660} height={110} rx={50} fill="#1d1420" stroke={GOLD} strokeWidth={5} /><text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill={GOLD}>SIRF MOMIN KE LIYE</text></g>}
    </g>
  );
};
/* S3: good news: a letter arrives on his phone, he lights up, raises his hands (ALHAMDULILLAH); a gold coin drops into the KHAIR jar */
const S_Good: React.FC<{ t: number }> = ({ t }) => {
  const ks = wt(3, "khushi"), sh = wt(3, "shukr"), kh = wt(3, "khair");
  const joy = k(t, ks, ks + 0.5), coin = k(t, kh - 0.3, kh + 0.4);
  return (
    <g>
      <Warm t={t} id="s3" />
      <g transform="translate(400 1720) scale(0.9)"><Seeker uid="g29" t={t} look={MAN} blink={blinkAt(t, 3)} smile={0.2 + 0.8 * joy} wide={0.5 * joy * (1 - k(t, sh, sh + 0.4))} brow={0.2 + 0.6 * joy} closed={t > sh ? 0.6 : 0} gazeX={0.3} gazeY={t > sh ? -0.5 : 0.4} lArm={t > sh - 0.3 ? [-20, 140] : [-6, 8]} rArm={t > sh - 0.3 ? [-20, 140] : [-50, 110]} /></g>
      {t < sh - 0.3 && <g transform={`translate(${400 - 0.9 * 70} ${1720 - 0.9 * 560}) rotate(-8)`}><rect x={-46} y={-80} width={92} height={160} rx={14} fill="#222" stroke="#666" strokeWidth={4} /><rect x={-38} y={-68} width={76} height={130} rx={8} fill="#e9f5ff" /><text y={-20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#2e7d5b">OFFER</text><text y={4} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#2e7d5b">LETTER</text><path d="M -14 26 L -4 38 L 16 14" stroke="#2e7d5b" strokeWidth={6} fill="none" /></g>}
      {pop(t, sh - 0.1) > 0 && <g transform={`translate(540 740) scale(${pop(t, sh - 0.1)})`}><text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={76} fill={GOLD}>ALHAMDULILLAH</text></g>}
      <Jar x={860} y={1600} fill={0.3 * coin} s={0.9} />
      {coin > 0 && coin < 1 && <Coin x={860} y={interp(coin, [0, 1], [900, 1430])} s={0.9} />}
      <Sparkles t={t} at={kh + 0.4} cx={860} cy={1420} n={10} />
    </g>
  );
};
/* S4: hardship: rain, his shop's sign cracks (NUQSAAN), he puts his hand on his heart, eyes closed, calm; another coin drops into the same jar */
const S_Hard: React.FC<{ t: number }> = ({ t }) => {
  const tk = wt(4, "takleef"), sb = wt(4, "sabr"), kh = wt(4, "khair");
  const crack = k(t, tk - 0.1, tk + 0.3), calm = k(t, sb - 0.2, sb + 0.6), coin = k(t, kh - 0.3, kh + 0.4);
  return (
    <g>
      <Cold t={t} id="s4" />
      <g transform="translate(330 770)">
        <rect x={-230} y={-80} width={460} height={150} rx={14} fill="#2c3a55" stroke="#8aa0c8" strokeWidth={6} />
        <text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#cfd8ea">DUKAAN</text>
        {crack > 0 && <path d={`M -40 -80 L -10 -20 L -50 20 L 0 70`} stroke="#0a0f1e" strokeWidth={10 * crack} fill="none" />}
        {crack > 0 && <g transform={`translate(440 0) scale(${pop(t, tk)})`}><rect x={-170} y={-46} width={340} height={84} rx={40} fill="#e5383b" /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#fff">NUQSAAN</text></g>}
      </g>
      <g transform="translate(400 1720) scale(0.9)"><Seeker uid="h29" t={t} look={MAN} blink={blinkAt(t, 4)} smile={-0.5 + 0.8 * calm} brow={0.6 - 0.4 * calm} closed={0.8 * calm} nod={8 * calm} gazeY={0.3} rArm={t > sb - 0.3 ? [40, 115] : [-6, 8]} lArm={[-6, 8]} /></g>
      {pop(t, sb - 0.1) > 0 && <g transform={`translate(790 1120) scale(${pop(t, sb - 0.1)})`}><text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill="#9cc3ff">SABR</text></g>}
      <Jar x={860} y={1600} fill={0.3 + 0.35 * coin} s={0.9} />
      {coin > 0 && coin < 1 && <Coin x={860} y={interp(coin, [0, 1], [900, 1380])} s={0.9} />}
      <Sparkles t={t} at={kh + 0.4} cx={860} cy={1380} n={10} />
    </g>
  );
};
/* S5: two everyday moments side by side: NAUKRI MILI -> ALHAMDULILLAH (left, warm), NUQSAAN HUA -> SABR (right, cold); both arrows land on KHAIR */
const S_Daily: React.FC<{ t: number }> = ({ t }) => {
  const nk = wt(5, "naukri"), al = wt(5, "alhamdulillah"), nq = wt(5, "nuqsaan"), sb = wt(5, "sabr"), kh = wt(5, "khair");
  return (
    <g>
      <svg x={0} y={0} width={540} height={H} viewBox={`270 0 540 ${H}`}><Warm t={t} id="s5" /><g transform="translate(540 1720) scale(0.8)"><Seeker uid="d29a" t={t} look={MAN2} blink={blinkAt(t, 5)} smile={t > nk ? 1 : 0.4} gazeY={t > al ? -0.5 : 0} lArm={t > al - 0.3 ? [-20, 140] : [-6, 8]} rArm={t > al - 0.3 ? [-20, 140] : [-6, 8]} /></g></svg>
      <svg x={540} y={0} width={540} height={H} viewBox={`270 0 540 ${H}`}><Cold t={t} id="s5" /><g transform="translate(540 1720) scale(0.8)"><Seeker uid="d29b" t={t} look={MAN} blink={blinkAt(t, 6)} smile={t > sb ? 0.4 : -0.4} closed={t > sb ? 0.8 : 0} rArm={t > sb - 0.3 ? [40, 115] : [-6, 8]} lArm={[-6, 8]} /></g></svg>
      <rect x={536} y={0} width={8} height={H} fill={GOLD} opacity={0.8} />
      {[{ a: nk, x: 270, txt: "NAUKRI MILI", c: "#2e7d5b" }, { a: al, x: 270, y: 560, txt: "ALHAMDULILLAH", c: "#b8893a" }, { a: nq, x: 810, txt: "NUQSAAN HUA", c: "#e5383b" }, { a: sb, x: 810, y: 560, txt: "SABR", c: "#3d5a80" }].map((c, i) => pop(t, c.a - 0.1) > 0 && <g key={i} transform={`translate(${c.x} ${c.y ?? 420}) scale(${pop(t, c.a - 0.1)})`}><rect x={-235} y={-50} width={470} height={90} rx={40} fill={c.c} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={c.txt.length > 11 ? 38 : 44} fill="#fff">{c.txt}</text></g>)}
      {pop(t, kh - 0.2) > 0 && <g><path d="M 270 620 Q 300 820 470 880" stroke={GOLD} strokeWidth={10} fill="none" strokeDasharray={`${400 * k(t, kh - 0.2, kh + 0.3)} 400`} /><path d="M 810 620 Q 780 820 610 880" stroke={GOLD} strokeWidth={10} fill="none" strokeDasharray={`${400 * k(t, kh - 0.2, kh + 0.3)} 400`} />
        <g transform={`translate(540 940) scale(${pop(t, kh + 0.1)})`}><Glow id="kh29" cx={0} cy={0} r={240} c="#ffd27a" o={0.6} /><rect x={-150} y={-56} width={300} height={100} rx={46} fill={GOLD} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#1d1420">KHAIR</text></g></g>}
    </g>
  );
};
/* S6: hands raised in dua; the comment box types the dua */
const S_Dua: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, txt = "Ya Allah, hamein shukr aur sabr karne wala bana de!", n = Math.floor(interp(t, [a + 0.8, L(6).end], [0, txt.length]));
  const up = k(t, a - 0.2, a + 0.5);
  return (
    <g>
      <rect width={W} height={H} fill="#140d1c" />
      <Stars t={t} o={0.8} />
      <Glow id="du29" cx={540} cy={1500} r={700} c="#ffb547" o={0.25} />
      <g transform={`translate(0 ${80 * (1 - up)})`}>
        <Hand x={390} y={1720} s={1.6} r={-12} skin="#c99a72" curl={0.15} />
        <Hand x={690} y={1720} s={1.6} r={12} skin="#c99a72" flip curl={0.15} />
      </g>
      <g transform={`translate(540 800) scale(${pop(t, a + 0.3, 0.4)})`}>
        <rect x={-450} y={-170} width={900} height={360} rx={50} fill="#1d1420" stroke={GOLD} strokeWidth={6} />
        <text x={-390} y={-80} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#cbb98f">Comment</text>
        <rect x={-390} y={-40} width={780} height={180} rx={30} fill="#2c2030" />
        <text x={-360} y={40} fontFamily={FONT} fontWeight={800} fontSize={42} fill="#fff">{txt.slice(0, Math.min(n, 24))}</text>
        <text x={-360} y={100} fontFamily={FONT} fontWeight={800} fontSize={42} fill="#fff">{n > 24 ? txt.slice(24, n) : ""}<tspan fill={GOLD} opacity={Math.sin(t * 10) > 0 ? 1 : 0}>|</tspan></text>
      </g>
    </g>
  );
};
/* S7: share = another sadqah: lamps light one after another, an arrow-share icon pops */
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  return (
    <g>
      <defs><linearGradient id="sh29" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#120b1a" /><stop offset="100%" stopColor="#2f1d14" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sh29)" />
      <Stars t={t} />
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, a + 0.3 + i * 0.45, a + 0.6 + i * 0.45); const x = 140 + i * 200, y = 1250 - (i % 2) * 140; return <g key={i} transform={`translate(${x} ${y})`}><line x1={0} y1={-500} x2={0} y2={-90} stroke="#5a3b22" strokeWidth={4} /><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i)} /><Glow id={`sl29${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      <g transform={`translate(540 760) scale(${1.5 * pop(t, a + 0.2)})`}><circle r={110} fill={GOLD} /><path d="M -40 30 Q -30 -40 30 -40 L 30 -70 L 80 -20 L 30 30 L 30 0 Q -20 -5 -40 30 Z" fill="#1d1420" /></g>
    </g>
  );
};

const HadithCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start - 0.2, b = (L(4).end + L(5).start) / 2;
  if (t < a || t > b + 0.2) return null;
  const p = pop(t, a, 0.5), o = interp(t, [b - 0.2, b + 0.2], [1, 0]);
  return <div style={{ position: "absolute", left: 50, right: 50, top: 230, opacity: o * p, transform: `translateY(${(1 - p) * 40}px)`, background: "rgba(20,12,24,0.9)", border: `4px solid ${GOLD}`, borderRadius: 36, padding: "22px 24px 18px", textAlign: "center" }}>
    <div style={{ fontFamily: "Amiri", fontSize: 46, color: GOLD, direction: "rtl", lineHeight: 1.55 }}>إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ<br />وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ</div>
    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 31, color: "#fff", marginTop: 8, lineHeight: 1.3 }}>"Agar use khushi mile to shukr karta hai, aur yeh us ke liye khair hai; agar takleef pahunche to sabr karta hai, aur yeh bhi us ke liye khair hai."</div>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#cbb98f", marginTop: 10, letterSpacing: "0.08em" }}>SAHIH MUSLIM 2999</div>
  </div>;
};

export const SadqahAnim1129: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Split t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Dome t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Paths t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Good t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Hard t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Daily t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Dua t={t} /> },
    { a: b(6), b: SADQAH1129_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1129_DUR - 0.7, SADQAH1129_DUR], [0, 1]));
  const domeA = b(0), domeB = b(1);
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.16));
  const push = 1 + 0.04 * ((t % 6) / 6);
  return (
    <AbsoluteFill style={{ background: "#140d1c" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1114/dome_k.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.03 + 0.12 * k(t, domeA, domeB)})`, filter: "saturate(1.05) sepia(0.12)" }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i} transform={`translate(540 960) scale(${i === 1 ? 1 : push}) translate(-540 -960)`}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "rgba(20,12,24,0.85)", color: GOLD, border: `3px solid ${GOLD}`, borderRadius: 40, padding: "10px 26px", fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: "0.1em" }}>ONE MORE SADQAH · HADITH</span>
      </div>
      <Card font={FONT} t={t} a={L(0).start + 0.2} b={b(0)} top={260} bg="rgba(20,12,24,0.9)" fg={GOLD} border={`4px solid ${GOLD}`} size={46}>Khushi ho ya mushkil?</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.2} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={40}>Hazrat Suhaib (Radi Allahu Anhu)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.6} b={b(1)} top={370} bg={GOLD} fg="#1d1420" size={44}>Sahih Muslim 2999</Card>
      <HadithCard t={t} />
      <Card font={FONT} t={t} a={L(7).start + 0.3} b={SADQAH1129_DUR} top={1000} bg={GOLD} fg="#1d1420" size={48}>Aage bhejein = ek aur sadqah</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.85)" size={54} top={1600} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1129sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
