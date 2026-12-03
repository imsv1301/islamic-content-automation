import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1203sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, Stars, k, flick, PETAL } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";

/* One More Sadqah · 3 Dec 2026 (Thursday, Shab-e-Jumu'ah tonight) · Short 26 "Jumu'ah ki tayyari: hafte bhar ke gunaah
   maaf" Sahih al-Bukhari 883 (Hazrat Salman Farsi Radi Allahu Anhu: whoever bathes on Friday, purifies himself as much as
   he can, oils his hair or uses the scent of his house, then goes out and does not separate two people, prays what is
   written for him, and is silent while the Imam speaks, is forgiven what is between that Friday and the other).
   NEVER drawn: the Prophet ﷺ, the Sahabi. Ordinary modern people only (the bath is shown with a bucket and water only).
   When the Prophet ﷺ is mentioned: the REAL Green Dome photo (Pixabay 198164, frame d1114/dome_k). Generic local masjid
   (no green dome). Warm cinematic palette. No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1203_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: "#f8f4eb", top: "#f3efe6", topD: "#d8d2c4", pants: "#e8e2d4", shawl: false, skin: ["#e3b58e", "#c99a72", "#a77850"] };
const handR = (a: [number, number]) => { const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180; return { x: 136 - 195 * Math.sin(A) - 176 * Math.sin(E), y: -645 + 195 * Math.cos(A) + 176 * Math.cos(E) }; };
const DAYS = ["JUMU'AH", "SAT", "SUN", "MON", "TUE", "WED", "THU", "JUMU'AH"];

const Txt: React.FC<{ x: number; y: number; s: number; txt: string; c?: string; fs?: number; w?: number }> = ({ x, y, s, txt, c = GOLD, fs = 54, w = 640 }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-70} width={w} height={130} rx={50} fill="rgba(20,12,24,0.9)" stroke={c} strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={c}>{txt}</text></g>
);
const NightBg: React.FC<{ t: number; id: string; warm?: number }> = ({ t, id, warm = 0 }) => (
  <g>
    <defs><linearGradient id={`nb${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#140d1c" /><stop offset="100%" stopColor={warm ? "#5a3418" : "#3a2416"} /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#nb${id})`} />
    <Stars t={t} o={0.7} />
  </g>
);
/* a week strip: 8 tiles from Jumu'ah to Jumu'ah, each with a dark stain that washes away as `clean` goes 0 -> 1 */
const Week: React.FC<{ t: number; y: number; clean: number; s?: number }> = ({ t, y, clean, s = 1 }) => (
  <g transform={`translate(540 ${y}) scale(${s})`}>
    {DAYS.map((d, i) => { const x = -490 + i * 140, gone = k(clean * 9, i, i + 1.6), fri = i === 0 || i === 7; return (
      <g key={i} transform={`translate(${x} 0)`}>
        <rect x={-62} y={-90} width={124} height={180} rx={16} fill={fri ? "#2e5b45" : "#fbf3e2"} stroke={GOLD} strokeWidth={fri ? 5 : 2} />
        <text y={-50} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fri ? 20 : 26} fill={fri ? "#fff" : "#5a3b22"}>{d}</text>
        {!fri && <g opacity={1 - gone}>{[0, 1, 2].map((j) => { const r = rn(i * 7 + j); return <ellipse key={j} cx={-20 + r() * 40} cy={10 + r() * 50} rx={18 + r() * 14} ry={12 + r() * 10} fill="#2b2230" opacity={0.85} />; })}</g>}
        {!fri && gone > 0 && <circle cy={30} r={30 * gone} fill={GOLD} opacity={0.35 * gone * (0.8 + 0.2 * Math.sin(t * 6 + i))} />}
      </g>); })}
  </g>
);
/* S0 hook: a checklist ticks itself (GHUSL, KHUSHBOO, MASJID, KHAMOSHI) above the week strip; on "maaf" the stains wash away */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const ta = wt(0, "tayyariyan"), gu = wt(0, "gunaah"), ma = wt(0, "maaf");
  const items = ["GHUSL", "KHUSHBOO", "MASJID", "KHAMOSHI"];
  return (
    <g>
      <NightBg t={t} id="0" />
      <g transform={`translate(540 760) scale(${pop(t, L(0).start + 0.1)})`}>
        <rect x={-300} y={-260} width={600} height={520} rx={30} fill="#fbf3e2" />
        <rect x={-300} y={-260} width={600} height={90} rx={30} fill="#2e5b45" /><rect x={-300} y={-200} width={600} height={30} fill="#2e5b45" />
        <text y={-200} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#fff" letterSpacing={4}>JUMU'AH KI TAYYARI</text>
        {items.map((it, i) => { const on = k(t, ta + 0.1 + i * 0.25, ta + 0.3 + i * 0.25); return <g key={i} transform={`translate(-230 ${-110 + i * 95})`}>
          <rect x={-26} y={-26} width={52} height={52} rx={10} fill="#fff" stroke="#2e5b45" strokeWidth={5} />
          {on > 0 && <path d="M -16 0 L -4 14 L 20 -16" stroke="#2e7d5b" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={60} strokeDashoffset={60 * (1 - on)} />}
          <text x={50} y={16} fontFamily={FONT} fontWeight={800} fontSize={46} fill="#3a2416">{it}</text></g>; })}
      </g>
      <Week t={t} y={1340} clean={k(t, ma - 0.3, ma + 1.2)} s={0.86} />
      {pop(t, gu - 0.1) > 0 && t < ma - 0.2 && <text x={540} y={1170} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70 * pop(t, gu - 0.1)} fill="#ff8a8a">GUNAAH?</text>}
      {pop(t, ma - 0.2) > 0 && <text x={540} y={1170} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96 * pop(t, ma - 0.2)} fill={GOLD} stroke="#140d1c" strokeWidth={8} paintOrder="stroke">MAAF!</text>}
      <Sparkles t={t} at={ma + 0.4} cx={540} cy={1340} n={16} c={GOLD} />
    </g>
  );
};
const DomeLight: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#2a1408" opacity={0.14} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${80 + i * 130} -40 L ${150 + i * 130} -40 L ${250 + i * 140} 1920 L ${30 + i * 120} 1920 Z`} fill="#ffe8b0" opacity={0.04 + 0.03 * Math.sin(t * 1.3 + i)} />)}
  </g>
);
/* S2: ghusl shown with objects only: a tiled bath corner, a bucket fills from the tap, the lota pours, steam; then
   "paaki": a fresh white kurta on a hanger shines */
const S_Ghusl: React.FC<{ t: number }> = ({ t }) => {
  const gh = wt(2, "ghusl"), pa = wt(2, "paaki");
  const pour = k(t, gh - 0.3, gh + 0.4), shine = k(t, pa - 0.2, pa + 0.4);
  return (
    <g>
      <rect width={W} height={H} fill="#22323a" />
      {Array.from({ length: 9 }, (_, r) => Array.from({ length: 7 }, (_, c) => <rect key={`${r}${c}`} x={c * 160 + (r % 2) * 80 - 80} y={r * 170} width={150} height={160} rx={8} fill="#2c4550" />))}
      <rect y={1480} width={W} height={440} fill="#1a262c" />
      {/* tap + bucket */}
      <rect x={180} y={900} width={150} height={30} rx={10} fill="#b8c4c8" /><rect x={300} y={900} width={30} height={90} rx={8} fill="#b8c4c8" />
      {t > L(2).start && <rect x={308} y={990} width={14} height={300} fill="#9fd3ff" opacity={0.7 + 0.2 * Math.sin(t * 30)} />}
      <g transform="translate(315 1480)"><path d="M -120 0 L 120 0 L 150 -230 L -150 -230 Z" fill="#3a86c8" /><ellipse cy={-230} rx={150} ry={26} fill="#2a6ea8" /><ellipse cy={-226} rx={130} ry={20} fill="#9fd3ff" opacity={0.4 + 0.5 * pour} /></g>
      {/* lota pouring */}
      <g transform={`translate(700 ${interp(pour, [0, 1], [1300, 1000])}) rotate(${interp(pour, [0, 1], [0, 55])})`}><ellipse cx={0} cy={0} rx={70} ry={80} fill="#c8a06a" /><rect x={-30} y={-110} width={60} height={40} rx={10} fill="#b08a55" /><path d="M 60 -20 Q 120 -50 130 -100" stroke="#b08a55" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
      {pour > 0.6 && Array.from({ length: 14 }, (_, i) => { const d = ((t * 1.6 + i / 14) % 1); return <circle key={i} cx={860 + 20 * Math.sin(i)} cy={860 + d * 600} r={8 - d * 4} fill="#9fd3ff" opacity={0.8 * (1 - d)} />; })}
      {Array.from({ length: 6 }, (_, i) => { const d = ((t * 0.3 + i / 6) % 1); return <ellipse key={i} cx={300 + i * 90 + 30 * Math.sin(t + i)} cy={1250 - d * 700} rx={60} ry={30} fill="#fff" opacity={0.12 * (1 - d)} />; })}
      {/* clean white kurta on a hanger */}
      <g transform={`translate(540 520) scale(${pop(t, pa - 0.3)})`}>
        <Glow id="kur03" cx={0} cy={140} r={320} c="#fff6d0" o={0.5 * shine} />
        <path d="M -20 -10 Q 0 -50 20 -10" stroke="#b8c4c8" strokeWidth={8} fill="none" /><path d="M -130 20 L 130 20" stroke="#b8c4c8" strokeWidth={8} />
        <path d="M -110 20 L -200 120 L -160 160 L -100 110 L -100 320 L 100 320 L 100 110 L 160 160 L 200 120 L 110 20 Q 0 70 -110 20 Z" fill="#f8f4eb" stroke="#d8d2c4" strokeWidth={4} />
        <line x1={0} y1={45} x2={0} y2={160} stroke="#d8d2c4" strokeWidth={4} />
      </g>
      <Txt x={540} y={1650 - 1650 + 260 + 600} s={pop(t, gh - 0.2) * (t < pa - 0.3 ? 1 : 0)} txt="GHUSL" w={360} />
      <Txt x={540} y={960} s={t >= pa - 0.3 ? pop(t, pa - 0.3) : 0} txt="PAAKI" w={360} c="#fff" />
      <Sparkles t={t} at={pa} cx={540} cy={640} n={14} c="#fff6d0" />
    </g>
  );
};
/* S3: the man in fresh white oils his hair, the attar bottle puffs scent swirls; on "masjid" he walks out toward a lit local masjid */
const S_Oil: React.FC<{ t: number }> = ({ t }) => {
  const te = wt(3, "tel"), kh = wt(3, "khushboo"), ms = wt(3, "masjid");
  if (t < ms - 0.4) {
    const ra: [number, number] = t > te - 0.2 && t < kh - 0.3 ? [-150, -60 + 15 * Math.sin(t * 10)] : t >= kh - 0.3 ? [-45, 40] : [-6, 8];
    const h = handR(ra), mx = 420, my = 1820, s = 0.95;
    return (
      <g>
        <NightBg t={t} id="3" warm={1} />
        <rect x={640} y={520} width={340} height={480} rx={20} fill="#2a1a14" stroke={GOLD} strokeWidth={6} /><rect x={660} y={540} width={300} height={440} rx={14} fill="#3d2b3a" />
        <Glow id="lp03" cx={300} cy={420} r={600} c="#ffb547" o={0.35} />
        <rect y={1500} width={W} height={420} fill="#2a1a10" />
        <g transform={`translate(${mx} ${my}) scale(${s})`}><Seeker uid="m03a" t={t} look={MAN} blink={blinkAt(t, 2)} smile={0.6} closed={t > kh && t < kh + 0.8 ? 0.6 : 0} gazeX={0.4} rArm={ra} lArm={[-6, 8]} /></g>
        {/* oil bottle on the shelf, then attar in the hand */}
        <g transform="translate(780 1120)"><rect x={-26} y={-90} width={52} height={90} rx={12} fill="#c9a227" opacity={0.85} /><rect x={-12} y={-112} width={24} height={24} rx={4} fill="#8a6420" /><text y={-38} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#3a2416">TEL</text></g>
        {t >= kh - 0.3 && <g transform={`translate(${mx + s * h.x} ${my + s * h.y - 30})`}><path d="M -22 30 L 22 30 L 30 -20 Q 0 -40 -30 -20 Z" fill="#8a3b6b" /><rect x={-8} y={-58} width={16} height={22} rx={4} fill={GOLD} /></g>}
        {t > kh && Array.from({ length: 7 }, (_, i) => { const d = ((t - kh) * 0.6 + i / 7) % 1; const x0 = mx + s * h.x, y0 = my + s * h.y - 90; return <path key={i} d={`M ${x0 + 40 * d} ${y0 - d * 420} q 30 -30 0 -60 q -30 -30 0 -60`} stroke="#e8b8ff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6 * (1 - d)} transform={`translate(${60 * Math.sin(i * 1.7) * d} 0)`} />; })}
        <Txt x={540} y={700} s={pop(t, te - 0.2) * (t < kh - 0.3 ? 1 : 0)} txt="TEL" w={260} />
        <Txt x={540} y={700} s={t >= kh - 0.3 ? pop(t, kh - 0.3) : 0} txt="GHAR KI KHUSHBOO" w={620} c="#e8b8ff" />
      </g>
    );
  }
  const w = k(t, ms - 0.4, L(3).end + 0.4);
  return (
    <g>
      <defs><linearGradient id="dy03" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f7c98b" /><stop offset="100%" stopColor="#fff1d6" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#dy03)" />
      <circle cx={860} cy={360} r={80} fill="#fff4c2" />
      {/* a generic local masjid (no green dome) */}
      <g transform="translate(540 1300)"><rect x={-300} y={-300} width={600} height={300} fill="#f0e2c4" /><path d="M -170 -300 Q 0 -560 170 -300 Z" fill="#e4d2ae" /><rect x={-390} y={-620} width={60} height={620} fill="#efe0c2" /><path d="M -400 -620 L -360 -700 L -320 -620 Z" fill="#c9a86a" /><rect x={330} y={-620} width={60} height={620} fill="#efe0c2" /><path d="M 320 -620 L 360 -700 L 400 -620 Z" fill="#c9a86a" /><path d="M -60 0 L -60 -150 Q 0 -220 60 -150 L 60 0 Z" fill="#7a5a3a" />{[-200, 200].map((x) => <path key={x} d={`M ${x - 40} -110 L ${x - 40} -200 Q ${x} -250 ${x + 40} -200 L ${x + 40} -110 Z`} fill="#8fb3c4" />)}</g>
      <rect y={1300} width={W} height={620} fill="#d9b98a" />
      <path d="M 460 1300 L 620 1300 L 900 1920 L 180 1920 Z" fill="#e9cf9f" />
      <g transform={`translate(${interp(w, [0, 1], [700, 560])} ${interp(w, [0, 1], [1880, 1520])}) scale(${interp(w, [0, 1], [0.8, 0.42])})`}><Seeker uid="m03b" t={t} look={MAN} back walk={t * 6} /></g>
      <Txt x={540} y={620} s={pop(t, ms - 0.3)} txt="MASJID KI TARAF" w={560} />
    </g>
  );
};
/* seated worshipper seen from behind (simple shapes, ordinary people) */
const Sitter: React.FC<{ x: number; y: number; s?: number; c?: string; cap?: string }> = ({ x, y, s = 1, c = "#f3efe6", cap = "#ffffff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={-20} rx={95} ry={40} fill={c} opacity={0.9} />
    <path d="M -80 -20 Q -90 -170 -40 -200 L 40 -200 Q 90 -170 80 -20 Z" fill={c} />
    <circle cy={-245} r={52} fill="#3a2416" /><path d="M -52 -250 Q 0 -310 52 -250 Z" fill={cap} />
  </g>
);
/* S4: inside the masjid: a row of seated people with no space between two of them; the dotted path that pushes between
   them gets a red X, the path around them a green tick; then he stands and raises his hands for namaz */
const S_Row: React.FC<{ t: number }> = ({ t }) => {
  const be = wt(4, "beech"), na = wt(4, "namaz");
  const cols = ["#f3efe6", "#d8e2dc", "#ece4d8", "#e1d7ea", "#f3efe6"];
  return (
    <g>
      <rect width={W} height={H} fill="#3a2a1c" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${120 + i * 260} 1100 L ${120 + i * 260} 500 Q ${200 + i * 260} 380 ${280 + i * 260} 500 L ${280 + i * 260} 1100 Z`} fill="#4c3626" stroke="#6b4c34" strokeWidth={6} />)}
      <Glow id="ms03" cx={540} cy={420} r={700} c="#ffcf7a" o={0.25} />
      <rect y={1150} width={W} height={770} fill="#7a2e2e" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} y={1180 + i * 120} width={W} height={10} fill="#a84a3a" opacity={0.5} />)}
      {t < na - 0.3 ? <>
        {[160, 330, 500, 670].map((x, i) => <Sitter key={i} x={x} y={1500} s={0.9} c={cols[i]} />)}
        <path d="M 415 1800 L 415 1350" stroke="#e5383b" strokeWidth={10} strokeDasharray="24 18" opacity={pop(t, be - 0.3)} />
        {pop(t, be) > 0 && <g transform={`translate(415 1330) scale(${pop(t, be)})`}><circle r={60} fill="#e5383b" /><path d="M -26 -26 L 26 26 M 26 -26 L -26 26" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g>}
        <path d="M 600 1820 Q 900 1800 880 1500" stroke="#2ec27e" strokeWidth={10} strokeDasharray="24 18" fill="none" opacity={pop(t, be + 0.5)} />
        {pop(t, be + 0.6) > 0 && <Sitter x={860} y={1500} s={0.9 * Math.min(1, pop(t, be + 0.6))} c="#f8f4eb" />}
        <Txt x={540} y={760} s={pop(t, be - 0.3)} txt="DO LOGON KE BEECH NAHIN" w={760} fs={48} />
      </> : <>
        {[160, 330, 500].map((x, i) => <Sitter key={i} x={x} y={1560} s={0.8} c={cols[i]} />)}
        <g transform="translate(760 1800) scale(0.9)"><Seeker uid="m03c" t={t} look={MAN} blink={blinkAt(t, 4)} closed={0.5} smile={0.3} rArm={k(t, na - 0.2, na + 0.3) > 0.5 ? [-25, 150] : [-6, 8]} lArm={k(t, na - 0.2, na + 0.3) > 0.5 ? [-25, 150] : [-6, 8]} /></g>
        <Txt x={540} y={760} s={pop(t, na - 0.2)} txt="JITNI LIKHI HO, NAMAZ" w={700} fs={48} />
      </>}
    </g>
  );
};
/* S5: the khutba: an empty minbar with a microphone and sound waves; rows of listeners from behind; a phone flips to silent */
const S_Khutba: React.FC<{ t: number }> = ({ t }) => {
  const im = wt(5, "imam"), kh = wt(5, "khamosh");
  return (
    <g>
      <rect width={W} height={H} fill="#3a2a1c" />
      <Glow id="kb03" cx={540} cy={600} r={600} c="#ffcf7a" o={0.3} />
      <g transform="translate(540 1150)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-160 + i * 50} y={-60 - i * 90} width={320 - i * 50} height={60 + i * 90} fill={["#6b4c34", "#7a5a3a", "#6b4c34", "#7a5a3a"][i]} />)}<rect x={-10} y={-470} width={20} height={150} fill="#222" /><ellipse cx={0} cy={-480} rx={22} ry={30} fill="#333" /></g>
      {t > im - 0.2 && [0, 1, 2].map((i) => { const d = ((t - im) * 0.8 + i / 3) % 1; return <path key={i} d={`M ${560 + 40 + d * 200} ${640 - 60 - d * 60} Q ${600 + 80 + d * 220} 680 ${560 + 40 + d * 200} ${760 + d * 60}`} stroke={GOLD} strokeWidth={8} fill="none" opacity={0.7 * (1 - d)} />; })}
      <rect y={1150} width={W} height={770} fill="#7a2e2e" />
      {[[130, 300, 470, 640, 810, 980], [215, 385, 555, 725, 895]].map((row, r) => row.map((x, i) => <Sitter key={`${r}${i}`} x={x - (r ? 0 : 30)} y={r ? 1560 : 1380} s={r ? 0.9 : 0.72} c={["#f3efe6", "#d8e2dc", "#ece4d8", "#e1d7ea"][(i + r) % 4]} />))}
      {/* phone silent */}
      <g transform={`translate(880 760) scale(${pop(t, kh - 0.4)}) rotate(${-8 + 4 * Math.sin(t * 3)})`}><rect x={-70} y={-120} width={140} height={240} rx={22} fill="#1d1420" stroke={GOLD} strokeWidth={5} /><path d="M -30 -20 L -10 -20 L 14 -44 L 14 44 L -10 20 L -30 20 Z" fill="#fff" /><line x1={-40} y1={50} x2={40} y2={-50} stroke="#e5383b" strokeWidth={10} strokeLinecap="round" opacity={k(t, kh - 0.2, kh + 0.1)} /></g>
      <Txt x={360} y={760} s={pop(t, kh - 0.2)} txt="KHAMOSHI" w={420} />
      <Txt x={540} y={1000 - 400} s={t < kh - 0.2 ? pop(t, im) : 0} txt="KHUTBA" w={340} c="#fff" />
    </g>
  );
};
/* S6: the week strip again: the stains between this Jumu'ah and the last wash away into gold; petals fall */
const S_Forgiven: React.FC<{ t: number }> = ({ t }) => {
  const gu = wt(6, "gunaah"), ba = wt(6, "bakhsh");
  return (
    <g>
      <NightBg t={t} id="6" warm={1} />
      <Glow id="fg03" cx={540} cy={1000} r={800} c="#ffcf7a" o={0.25 * k(t, ba, ba + 1)} />
      <Week t={t} y={1000} clean={k(t, ba - 0.2, ba + 1.6)} s={0.86} />
      {pop(t, gu - 0.2) > 0 && <path d={`M 50 830 Q 540 ${760 - 20 * Math.sin(t * 2)} 1030 830`} stroke={GOLD} strokeWidth={6} fill="none" opacity={pop(t, gu - 0.2)} />}
      <Txt x={540} y={700} s={pop(t, gu - 0.3)} txt="JUMU'AH SE JUMU'AH TAK" w={720} fs={48} />
      {pop(t, ba) > 0 && <text x={540} y={1330} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110 * pop(t, ba)} fill={GOLD} stroke="#140d1c" strokeWidth={8} paintOrder="stroke">BAKHSH DIYE!</text>}
      {t > ba && Array.from({ length: 20 }, (_, i) => { const r = rn(i + 222), d = ((t - ba) * (0.25 + r() * 0.2) + r() * 0.4) % 1; return <path key={i} transform={`translate(${r() * W + 60 * Math.sin(t + i)} ${-50 + d * 2000}) rotate(${t * 80 + i * 40}) scale(${0.8 + r() * 0.6})`} d={PETAL} fill={i % 3 ? "#e63950" : "#ff8fa3"} opacity={0.85} />; })}
    </g>
  );
};
/* S7: Thursday night: the calendar flips THU -> JUMU'AH; the man lays out the white kurta, attar and prayer mat */
const S_Tonight: React.FC<{ t: number }> = ({ t }) => {
  const ju = wt(7, "jumeraat"), ka = wt(7, "kal"), ta = wt(7, "tayyari");
  const flip = k(t, ka - 0.1, ka + 0.4);
  return (
    <g>
      <NightBg t={t} id="7" warm={1} />
      <rect x={120} y={420} width={300} height={360} rx={20} fill="#0b1026" stroke="#4a3020" strokeWidth={12} />
      <circle cx={330} cy={520} r={44} fill="#f4efd6" /><circle cx={350} cy={505} r={40} fill="#0b1026" />
      <Glow id="tn03" cx={700} cy={900} r={700} c="#ffb547" o={0.35 * flick(t, 3)} />
      <rect y={1500} width={W} height={420} fill="#2a1a10" />
      {/* calendar */}
      <g transform={`translate(760 620) scale(${pop(t, L(7).start)})`}>
        <rect x={-150} y={-160} width={300} height={320} rx={20} fill="#fbf3e2" /><rect x={-150} y={-160} width={300} height={80} rx={20} fill="#2e5b45" />
        <g transform={`scale(1 ${Math.abs(Math.cos(flip * Math.PI))})`}><text y={60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={flip < 0.5 ? 92 : 60} fill={flip < 0.5 ? "#5a3b22" : "#2e5b45"}>{flip < 0.5 ? "THU" : "JUMU'AH"}</text></g>
        <text y={-105} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#fff">{flip < 0.5 ? "AAJ" : "KAL"}</text>
      </g>
      {/* prayer mat, kurta folded, attar */}
      <g transform={`translate(640 1560) scale(${pop(t, ta - 0.4)})`}><path d="M -220 0 L 220 0 L 180 -90 L -180 -90 Z" fill="#2e5b45" /><path d="M -40 -90 Q 0 -150 40 -90 Z" fill="#f2c46b" /></g>
      <g transform={`translate(860 1480) scale(${pop(t, ta - 0.1)})`}><rect x={-60} y={-40} width={120} height={40} rx={8} fill="#f8f4eb" /><path d="M -14 -40 L -10 -80 L 10 -80 L 14 -40 Z" fill="#8a3b6b" /></g>
      <g transform="translate(300 1830) scale(0.9)"><Seeker uid="m03d" t={t} look={MAN} blink={blinkAt(t, 6)} smile={0.8} gazeX={0.6} rArm={t > ta - 0.4 ? [-50, 30] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Txt x={540} y={1000 - 120} s={pop(t, ta - 0.2)} txt="TAYYARI ABHI SE" w={560} />
      <Txt x={540} y={1000 - 120} s={t < ta - 0.2 ? pop(t, ju - 0.1) : 0} txt="AAJ JUMERAAT" w={520} c="#fff" />
    </g>
  );
};
/* S8: share = another sadqah: lamps light one after another, a share icon pops */
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(8).start;
  return (
    <g>
      <defs><linearGradient id="sh03" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#120b1a" /><stop offset="100%" stopColor="#2f1d14" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sh03)" />
      <Stars t={t} />
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, a + 0.3 + i * 0.45, a + 0.6 + i * 0.45); const x = 140 + i * 200, y = 1250 - (i % 2) * 140; return <g key={i} transform={`translate(${x} ${y})`}><line x1={0} y1={-500} x2={0} y2={-90} stroke="#5a3b22" strokeWidth={4} /><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i)} /><Glow id={`sl03${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      <g transform={`translate(540 760) scale(${1.5 * pop(t, a + 0.2)})`}><circle r={110} fill={GOLD} /><path d="M -40 30 Q -30 -40 30 -40 L 30 -70 L 80 -20 L 30 30 L 30 0 Q -20 -5 -40 30 Z" fill="#1d1420" /></g>
      {Array.from({ length: 6 }, (_, i) => { const r = rn(i + 600), d = ((t * 0.4 + r()) % 1); return <Heart key={i} x={200 + r() * 680} y={1500 - d * 600} s={0.5 + r() * 0.4} o={0.5 * (1 - d)} c={GOLD} />; })}
    </g>
  );
};

const HadithCard: React.FC<{ t: number; a: number; b: number; ar: string; ro: string }> = ({ t, a, b, ar, ro }) => {
  if (t < a || t > b + 0.2) return null;
  const p = pop(t, a, 0.5), o = interp(t, [b - 0.2, b + 0.2], [1, 0]);
  return <div style={{ position: "absolute", left: 50, right: 50, top: 230, opacity: o * p, transform: `translateY(${(1 - p) * 40}px)`, background: "rgba(20,12,24,0.9)", border: `4px solid ${GOLD}`, borderRadius: 36, padding: "20px 24px 16px", textAlign: "center" }}>
    <div style={{ fontFamily: "Amiri", fontSize: 50, color: GOLD, direction: "rtl", lineHeight: 1.5 }}>{ar}</div>
    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: "#fff", marginTop: 6, lineHeight: 1.3 }}>{ro}</div>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: "#cbb98f", marginTop: 8, letterSpacing: "0.08em" }}>SAHIH AL-BUKHARI 883</div>
  </div>;
};

export const SadqahAnim1203: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode; photo?: string }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hook t={t} /> },
    { a: b(0), b: b(1), r: (t) => <DomeLight t={t} />, photo: "d1114/dome_k.jpg" },
    { a: b(1), b: b(2), r: (t) => <S_Ghusl t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Oil t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Row t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Khutba t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Forgiven t={t} /> },
    { a: b(6), b: b(7), r: (t) => <S_Tonight t={t} /> },
    { a: b(7), b: SADQAH1203_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1203_DUR - 0.7, SADQAH1203_DUR], [0, 1]));
  const ms = wt(3, "masjid") - 0.4, na = wt(4, "namaz") - 0.3;
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => 1 - Math.abs(t - b(i)) / 0.16), ...[ms, na].map((x) => 1 - Math.abs(t - x) / 0.14));
  const push = 1 + 0.04 * ((t % 6) / 6);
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
      <Card font={FONT} t={t} a={L(0).start + 0.2} b={b(0)} top={260} bg="rgba(20,12,24,0.9)" fg={GOLD} border={`4px solid ${GOLD}`} size={46}>Kal Jumu'ah hai!</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.2} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={40}>Hazrat Salman Farsi (Radi Allahu Anhu)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.6} b={b(1)} top={420} bg={GOLD} fg="#1d1420" size={44}>Sahih al-Bukhari 883</Card>
      <HadithCard t={t} a={L(2).start + 0.3} b={L(3).end} ar="لَا يَغْتَسِلُ رَجُلٌ يَوْمَ الْجُمُعَةِ" ro={'"Jo Jumu\'ah ke din ghusl kare..."'} />
      <HadithCard t={t} a={L(6).start + 0.2} b={L(6).end + 0.3} ar="إِلَّا غُفِرَ لَهُ مَا بَيْنَهُ وَبَيْنَ الْجُمُعَةِ الْأُخْرَى" ro={'"...us ke aur doosre Jumu\'ah ke darmiyan ke gunaah bakhsh diye jaate hain."'} />
      <Card font={FONT} t={t} a={L(8).start + 0.3} b={SADQAH1203_DUR} top={1000} bg={GOLD} fg="#1d1420" size={48}>Aage bhejein = ek aur sadqah</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.85)" size={54} top={1600} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1203sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
