import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1201sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, Stars, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Hand, Rain, Heart, W, H, rn } from "./AnimKit";

/* One More Sadqah · 1 Dec 2026 · Short 24 "Rahm karo, rahm kiya jayega" Jami' at-Tirmidhi 1924 (Hazrat Abdullah bin Amr
   Radi Allahu Anhuma; Imam Tirmidhi: Hasan Sahih): "The merciful are shown mercy by Ar-Rahman. Be merciful to those on the
   earth, and the One above the heavens will be merciful to you." Warm cinematic palette; ordinary people act it out.
   Nothing is drawn for Allah's mercy: only warm light and rain turning to gold. When the Prophet ﷺ is mentioned: the REAL
   Green Dome (Pixabay 198164 aerial, frame d1110/dome_a1). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1201_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: "#f8f4eb", top: "#2f5d73", topD: "#244859", pants: "#1a1f36", shawl: false, skin: ["#e3b58e", "#c99a72", "#a77850"] };
const OLD: Look = { beard: true, cap: "#e8e2d4", top: "#8a7a62", topD: "#6e604b", pants: "#4a4034", shawl: true, hair: "#d8d2c8", beardC: "#ece8e0", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };
const YOUNG: Look = { beard: false, cap: null, top: "#a0442c", topD: "#7f3522", pants: "#22262e", shawl: false, hair: "#120c08", skin: ["#d9a77f", "#bd8a63", "#9a6a45"] };

/* a small sitting cat; drink = 0..1 head down to the bowl */
const Cat: React.FC<{ x: number; y: number; s?: number; drink?: number; t: number }> = ({ x, y, s = 1, drink = 0, t }) => {
  const hy = -150 + 50 * drink, tail = Math.sin(t * 3) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M 60 -20 Q ${130 + tail} -60 ${110 + tail} -150`} stroke="#c47a3a" strokeWidth={18} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-70} rx={80} ry={72} fill="#d8893f" />
      <ellipse cx={-30} cy={-8} rx={26} ry={12} fill="#c47a3a" /><ellipse cx={30} cy={-8} rx={26} ry={12} fill="#c47a3a" />
      <g transform={`translate(${-40 - 10 * drink} ${hy}) rotate(${-20 * drink})`}>
        <circle r={56} fill="#e0954a" />
        <path d="M -46 -30 L -40 -82 L -10 -50 Z M 46 -30 L 40 -82 L 10 -50 Z" fill="#e0954a" />
        <path d="M -38 -40 L -36 -68 L -18 -48 Z M 38 -40 L 36 -68 L 18 -48 Z" fill="#f7c4a6" />
        {drink > 0.5 ? <><path d="M -28 -6 Q -18 2 -8 -6" stroke="#2b1a10" strokeWidth={5} fill="none" /><path d="M 8 -6 Q 18 2 28 -6" stroke="#2b1a10" strokeWidth={5} fill="none" /></>
          : <><ellipse cx={-18} cy={-8} rx={8} ry={11} fill="#2b1a10" /><ellipse cx={18} cy={-8} rx={8} ry={11} fill="#2b1a10" /></>}
        <path d="M -6 10 L 6 10 L 0 18 Z" fill="#b5523b" />
        {[-1, 1].map((d) => <g key={d}>{[0, 1].map((j) => <line key={j} x1={d * 14} y1={16 + j * 6} x2={d * 56} y2={10 + j * 14} stroke="#fff" strokeWidth={3} />)}</g>)}
      </g>
    </g>
  );
};
const Bowl: React.FC<{ x: number; y: number; lv: number }> = ({ x, y, lv }) => (
  <g transform={`translate(${x} ${y})`}><path d="M -70 -30 L 70 -30 Q 60 20 0 20 Q -60 20 -70 -30 Z" fill="#c9cfd8" stroke="#8a93a3" strokeWidth={4} />{lv > 0 && <ellipse cx={0} cy={-30} rx={64 * lv} ry={10} fill="#6ec6ff" />}</g>
);
const Street: React.FC<{ t: number; id: string; rain?: number; gold?: number }> = ({ t, id, rain = 0, gold = 0 }) => (
  <g>
    <defs><linearGradient id={`st${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#140d1c" /><stop offset="100%" stopColor="#4a2a18" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#st${id})`} />
    <Stars t={t} o={0.4 * (1 - rain)} />
    {[[0, 720, 300, 800], [320, 640, 260, 880], [800, 700, 280, 820]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill="#2a1a14" />{[0, 1].map((j) => <rect key={j} x={x + 40 + j * (w / 2)} y={y + 90} width={60} height={80} rx={30} fill="#ffcf7a" opacity={0.35 * flick(t, i * 2 + j)} />)}</g>)}
    <rect y={1480} width={W} height={440} fill="#3a2414" />
    <rect y={1480} width={W} height={10} fill="#5a3b22" opacity={0.6} />
    <Glow id={`sg${id}`} cx={540} cy={1300} r={700} c="#ffb547" o={0.18 + 0.25 * gold} />
    {rain > 0 && <Rain t={t} n={80} o={0.45 * rain} />}
  </g>
);
/* golden drops falling everywhere (mercy shown as light, nothing drawn) */
const GoldRain: React.FC<{ t: number; o: number }> = ({ t, o }) => o <= 0 ? null : (
  <g opacity={o}>{Array.from({ length: 46 }, (_, i) => { const r = rn(i + 640), x = r() * W, sp = 260 + r() * 240, y = ((r() * H + t * sp) % (H + 100)) - 50; return <path key={i} transform={`translate(${x} ${y}) scale(${0.6 + r() * 0.8})`} d="M 0 -16 Q 10 0 0 10 Q -10 0 0 -16 Z" fill={i % 3 ? GOLD : "#fff3cf"} />; })}</g>
);

/* S0: a man alone in the night rain looks up, open hands; "RAHM?" */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const al = wt(0, "allah"), rh = wt(0, "rahm");
  return (
    <g>
      <Street t={t} id="s0" rain={1} />
      <g transform="translate(540 1720) scale(0.95)"><Seeker uid="h01" t={t} look={MAN} blink={blinkAt(t, 1)} smile={0.1} brow={0.8} gazeY={-1} gazeX={0} tilt={-6} lArm={t > al - 0.4 ? [-20, 140] : [-6, 8]} rArm={t > al - 0.4 ? [-20, 140] : [-6, 8]} /></g>
      {pop(t, rh - 0.1) > 0 && <text x={540} y={700} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={140 * pop(t, rh - 0.1)} fill={GOLD} stroke="#140d1c" strokeWidth={10} paintOrder="stroke">RAHM?</text>}
    </g>
  );
};
const S_Dome: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#2a1408" opacity={0.16} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${80 + i * 130} -40 L ${150 + i * 130} -40 L ${250 + i * 140} 1920 L ${30 + i * 120} 1920 Z`} fill="#ffe8b0" opacity={0.04 + 0.03 * Math.sin(t * 1.3 + i)} />)}
  </g>
);
/* S2: a young man holds his umbrella over an old man in the rain; on "Rahmaan" the grey rain turns into falling gold light */
const S_Merciful: React.FC<{ t: number }> = ({ t }) => {
  const rk = wt(2, "rahm"), ra = wt(2, "rahmaan"), fa = wt(2, "farmata");
  const cover = k(t, rk - 0.4, rk + 0.6), gold = k(t, ra - 0.2, ra + 0.8);
  const yx = interp(cover, [0, 1], [820, 640]);
  return (
    <g>
      <Street t={t} id="s2" rain={1 - gold} gold={gold} />
      <GoldRain t={t} o={gold} />
      <g transform="translate(400 1740) scale(0.78)"><Seeker uid="o01" t={t} look={OLD} blink={blinkAt(t, 2)} smile={0.1 + 0.8 * cover} brow={0.6 - 0.4 * cover} gazeX={0.6} gazeY={-0.2} nod={4} lArm={[-6, 8]} rArm={[-10, 30]} /></g>
      <g transform={`translate(${yx} 1740) scale(0.8)`}><Seeker uid="y01" t={t} look={YOUNG} blink={blinkAt(t, 3)} smile={0.7} gazeX={-0.7} walk={cover > 0 && cover < 1 ? t * 3 : 0} lArm={[-150, -20]} rArm={[-6, 8]} /></g>
      {/* umbrella held above both (canopy beside/above, solid dark, no glow) */}
      <g transform={`translate(${interp(cover, [0, 1], [yx - 40, 520])} 1060)`}>
        <line x1={0} y1={0} x2={0} y2={170} stroke="#3a2414" strokeWidth={10} />
        <path d="M -260 20 Q 0 -190 260 20 Q 200 0 130 20 Q 65 0 0 20 Q -65 0 -130 20 Q -200 0 -260 20 Z" fill="#7a2e3a" stroke="#4a1a22" strokeWidth={6} />
      </g>
      {pop(t, ra - 0.1) > 0 && <g transform={`translate(540 640) scale(${pop(t, ra - 0.1)})`}><rect x={-300} y={-70} width={600} height={124} rx={60} fill="#1d1420" stroke={GOLD} strokeWidth={6} /><text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={62} fill={GOLD}>AR-RAHMAAN</text></g>}
      <Sparkles t={t} at={fa} cx={880} cy={1250} n={12} />
    </g>
  );
};
/* S3: ZAMEEN below / AASMAAN above: a night town; on "rahm karo" small kind deeds light windows one by one; on "aasmaan" warm light falls from the sky over the whole town */
const S_Earth: React.FC<{ t: number }> = ({ t }) => {
  const za = wt(3, "zameen"), rk = wt(3, "karo"), aa = wt(3, "aasmaan"), fa = wt(3, "farmaye");
  const fall = k(t, aa - 0.2, fa + 0.6);
  const HOUSES = [[60, 1180, 180, 340], [260, 1120, 200, 400], [480, 1200, 160, 320], [660, 1100, 210, 420], [890, 1170, 170, 350]];
  return (
    <g>
      <defs><linearGradient id="ea01" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0f0a1a" /><stop offset="60%" stopColor="#2a1a2a" /><stop offset="100%" stopColor="#5a3218" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#ea01)" />
      <Stars t={t} o={0.9} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${60 + i * 120} 0 L ${120 + i * 120} 0 L ${150 + i * 125} ${1500 * fall} L ${30 + i * 118} ${1500 * fall} Z`} fill="#ffe8b0" opacity={0.07 * fall} />)}
      <GoldRain t={t} o={0.7 * fall} />
      {HOUSES.map(([x, y, w, h], i) => { const on = k(t, rk + i * 0.25, rk + i * 0.25 + 0.3); return <g key={i}><rect x={x} y={y} width={w} height={h} fill="#2a1a14" /><path d={`M ${x - 10} ${y} L ${x + w / 2} ${y - 70} L ${x + w + 10} ${y} Z`} fill="#3a2414" />{[0, 1].map((j) => <rect key={j} x={x + 28 + j * (w / 2 - 6)} y={y + 70} width={w / 2 - 50} height={70} rx={10} fill="#ffcf7a" opacity={0.15 + 0.8 * on * flick(t, i * 3 + j)} />)}{on > 0.5 && <g transform={`translate(${x + w / 2} ${y - 120 - 30 * Math.sin(t * 2 + i)}) scale(${0.6 * pop(t, rk + i * 0.25)})`}><Heart x={0} y={0} s={1} o={0.9} c="#ff8fa3" /></g>}</g>; })}
      <rect y={1520} width={W} height={400} fill="#3a2414" />
      {pop(t, za - 0.1) > 0 && <text x={540} y={1470} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={80 * pop(t, za - 0.1)} fill="#fff" letterSpacing={8}>ZAMEEN</text>}
      {pop(t, aa - 0.1) > 0 && <text x={540} y={800} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={80 * pop(t, aa - 0.1)} fill={GOLD} letterSpacing={8}>AASMAAN</text>}
    </g>
  );
};
/* S4: three acts of mercy on their words: water for a thirsty cat · carrying an elder's load · forgiving (anger cloud melts, handshake) */
const S_Acts: React.FC<{ t: number }> = ({ t }) => {
  const bi = wt(4, "billi"), bu = wt(4, "buzurg"), gh = wt(4, "ghalti"), ma = wt(4, "maaf");
  const part = t < bu - 0.2 ? 0 : t < gh - 0.2 ? 1 : 2;
  if (part === 0) {
    const pour = k(t, bi - 0.2, bi + 0.8), drink = k(t, bi + 0.8, bi + 1.4);
    return (
      <g>
        <Street t={t} id="a0" />
        <g transform="translate(330 1740) scale(0.82)"><Seeker uid="a01" t={t} look={MAN} blink={blinkAt(t, 4)} smile={0.7} gazeX={0.6} gazeY={0.7} nod={8} tilt={8} rArm={[-30 + 10 * pour, 70]} lArm={[-6, 8]} /></g>
        <g transform={`translate(560 ${1200 + 40 * pour}) rotate(${-70 * pour})`}><rect x={-34} y={-60} width={68} height={110} rx={14} fill="#9ad1e8" opacity={0.85} stroke="#e8f7ff" strokeWidth={4} /></g>
        {pour > 0.3 && pour < 1 && <path d={`M 540 1250 Q 600 1340 640 ${1420}`} stroke="#6ec6ff" strokeWidth={10} fill="none" opacity={0.8} />}
        <Bowl x={660} y={1460} lv={pour} />
        <Cat x={820} y={1480} s={0.9} drink={drink} t={t} />
        {pop(t, bi - 0.1) > 0 && <g transform={`translate(540 640) scale(${pop(t, bi - 0.1)})`}><rect x={-260} y={-56} width={520} height={100} rx={46} fill="#1d1420" stroke={GOLD} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={GOLD}>PYAASI BILLI</text></g>}
        <Sparkles t={t} at={bi + 1.2} cx={760} cy={1360} n={10} />
      </g>
    );
  }
  if (part === 1) {
    const take = k(t, bu - 0.1, bu + 0.7);
    const bagX = interp(take, [0, 1], [300, 640]), bagY = interp(take, [0, 1], [1420, 1180]) - 80 * Math.sin(take * Math.PI);
    return (
      <g>
        <Street t={t} id="a1" />
        <g transform="translate(330 1740) scale(0.8)"><Seeker uid="a02" t={t} look={OLD} blink={blinkAt(t, 5)} smile={0.1 + 0.8 * take} brow={0.6 * (1 - take)} gazeX={0.6} tilt={6 * (1 - take)} nod={6 * (1 - take)} lArm={[-6, 8]} rArm={take < 0.3 ? [-10, 20] : [-6, 8]} /></g>
        <g transform="translate(720 1740) scale(0.82)"><Seeker uid="a03" t={t} look={YOUNG} blink={blinkAt(t, 6)} smile={0.8} gazeX={-0.6} lArm={[-70, 60]} rArm={[-6, 8]} /></g>
        <g transform={`translate(${bagX} ${bagY})`}><rect x={-80} y={-70} width={160} height={130} rx={20} fill="#8a5a2a" stroke="#5a3b22" strokeWidth={6} /><path d="M -40 -70 Q 0 -120 40 -70" stroke="#5a3b22" strokeWidth={10} fill="none" /></g>
        {pop(t, bu - 0.1) > 0 && <g transform={`translate(540 640) scale(${pop(t, bu - 0.1)})`}><rect x={-280} y={-56} width={560} height={100} rx={46} fill="#1d1420" stroke={GOLD} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={GOLD}>BUZURG KA BOJH</text></g>}
      </g>
    );
  }
  const mf = k(t, ma - 0.2, ma + 0.6);
  return (
    <g>
      <Street t={t} id="a2" gold={mf} />
      <g transform={`translate(${interp(mf, [0, 1], [300, 400])} 1740) scale(0.82)`}><Seeker uid="a04" t={t} look={YOUNG} blink={blinkAt(t, 7)} smile={-0.2 + 0.9 * mf} brow={0.9 - 0.6 * mf} closed={mf < 0.3 ? 0.3 : 0} gazeX={0.5} gazeY={0.4 * (1 - mf)} tilt={-6 * (1 - mf)} rArm={mf > 0.5 ? [-50, 30] : [-6, 8]} lArm={[-6, 8]} /></g>
      <g transform={`translate(${interp(mf, [0, 1], [800, 690])} 1740) scale(0.82)`}><Seeker uid="a05" t={t} look={MAN} blink={blinkAt(t, 8)} smile={0.2 + 0.7 * mf} brow={0.3} gazeX={-0.6} lArm={mf > 0.5 ? [-50, 30] : [-6, 8]} rArm={[-6, 8]} /></g>
      {/* broken plate between them = the mistake */}
      <g transform="translate(560 1560)" opacity={1 - mf}><path d="M -60 0 L -10 -10 L -20 20 Z" fill="#e8e2d4" /><path d="M 10 -14 L 60 0 L 20 22 Z" fill="#e8e2d4" /></g>
      <g transform={`translate(560 1000) scale(${1 - mf})`} opacity={1 - mf}><ellipse rx={150} ry={70} fill="#5a1a22" /><circle cx={-90} cy={-20} r={60} fill="#5a1a22" /><circle cx={80} cy={-30} r={70} fill="#5a1a22" /><path d="M -20 -10 L 10 30 L -10 30 L 20 80" stroke="#ff5a5a" strokeWidth={8} fill="none" /></g>
      {mf > 0.4 && Array.from({ length: 8 }, (_, i) => { const r = rn(i + 820), d = ((t - ma) * 0.5 + r()) % 1; return <g key={i} transform={`translate(${380 + r() * 320} ${1000 - d * 300}) scale(${0.5 + r() * 0.4})`} opacity={1 - d}><Heart x={0} y={0} s={1} o={1} c="#ff8fa3" /></g>; })}
      {pop(t, gh - 0.1) > 0 && <g transform={`translate(540 640) scale(${pop(t, gh - 0.1)})`}><rect x={-260} y={-56} width={520} height={100} rx={46} fill="#1d1420" stroke={GOLD} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={GOLD}>{t > ma - 0.1 ? "MAAF KAR DIYA" : "GHALTI?"}</text></g>}
    </g>
  );
};
/* S5: today: the man walks out at dawn; three choices tick: BILLI · BUZURG · MAAFI, then "AAJ KISI EK PAR" */
const S_Today: React.FC<{ t: number }> = ({ t }) => {
  const aj = wt(5, "aaj"), um = wt(5, "umeed");
  const dawn = k(t, L(5).start, L(5).end);
  return (
    <g>
      <defs><linearGradient id="dw01" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2a1a3a" /><stop offset="100%" stopColor="#c46a2a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#dw01)" />
      <rect width={W} height={H} fill="#ffcf6a" opacity={0.15 * dawn} />
      <circle cx={900} cy={1420 - 260 * dawn} r={110} fill="#ffcf6a" opacity={0.9} />
      <rect y={1480} width={W} height={440} fill="#3a2414" />
      <g transform={`translate(${interp(dawn, [0, 1], [260, 420])} 1740) scale(0.85)`}><Seeker uid="t01" t={t} look={MAN} blink={blinkAt(t, 9)} smile={0.8} gazeX={0.6} walk={t * 3} rArm={t > um - 0.3 ? [40, 115] : [-6, 8]} lArm={[-6, 8]} /></g>
      {pop(t, aj - 0.1) > 0 && <g transform={`translate(540 700) scale(${pop(t, aj - 0.1)})`}><rect x={-330} y={-60} width={660} height={110} rx={52} fill="#1d1420" stroke={GOLD} strokeWidth={5} /><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#fff">AAJ KISI EK PAR</text></g>}
      {pop(t, um - 0.1) > 0 && <g transform={`translate(540 850) scale(${pop(t, um - 0.1)})`}><rect x={-300} y={-60} width={600} height={110} rx={52} fill={GOLD} /><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#1d1420">RAHMAT KI UMEED</text></g>}
      <Sparkles t={t} at={um + 0.3} cx={540} cy={850} n={14} />
    </g>
  );
};
/* S6: hands raised in dua; the comment box types the dua */
const S_Dua: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, txt = "Ya Allah, hum par rahm farma!", n = Math.floor(interp(t, [a + 0.8, L(6).end], [0, txt.length]));
  const up = k(t, a - 0.2, a + 0.5);
  return (
    <g>
      <rect width={W} height={H} fill="#140d1c" />
      <Stars t={t} o={0.8} />
      <GoldRain t={t} o={0.35} />
      <g transform={`translate(0 ${80 * (1 - up)})`}>
        <Hand x={390} y={1720} s={1.6} r={-12} skin="#e3b58e" curl={0.15} />
        <Hand x={690} y={1720} s={1.6} r={12} skin="#e3b58e" flip curl={0.15} />
      </g>
      <g transform={`translate(540 800) scale(${pop(t, a + 0.3, 0.4)})`}>
        <rect x={-450} y={-170} width={900} height={300} rx={50} fill="#1d1420" stroke={GOLD} strokeWidth={6} />
        <text x={-390} y={-80} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#cbb98f">Comment</text>
        <rect x={-390} y={-40} width={780} height={120} rx={30} fill="#2c2030" />
        <text x={-360} y={36} fontFamily={FONT} fontWeight={800} fontSize={44} fill="#fff">{txt.slice(0, n)}<tspan fill={GOLD} opacity={Math.sin(t * 10) > 0 ? 1 : 0}>|</tspan></text>
      </g>
    </g>
  );
};
/* S7: share = another sadqah: lamps light one after another, a share icon pops */
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  return (
    <g>
      <defs><linearGradient id="sh01" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#120b1a" /><stop offset="100%" stopColor="#2f1d14" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sh01)" />
      <Stars t={t} />
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, a + 0.3 + i * 0.45, a + 0.6 + i * 0.45); const x = 140 + i * 200, y = 1250 - (i % 2) * 140; return <g key={i} transform={`translate(${x} ${y})`}><line x1={0} y1={-500} x2={0} y2={-90} stroke="#5a3b22" strokeWidth={4} /><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i)} /><Glow id={`sl01${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      <g transform={`translate(540 760) scale(${1.5 * pop(t, a + 0.2)})`}><circle r={110} fill={GOLD} /><path d="M -40 30 Q -30 -40 30 -40 L 30 -70 L 80 -20 L 30 30 L 30 0 Q -20 -5 -40 30 Z" fill="#1d1420" /></g>
    </g>
  );
};

const HadithCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(2).start + 0.3, b = (L(3).end + L(4).start) / 2;
  if (t < a || t > b + 0.2) return null;
  const p = pop(t, a, 0.5), o = interp(t, [b - 0.2, b + 0.2], [1, 0]);
  return <div style={{ position: "absolute", left: 50, right: 50, top: 230, opacity: o * p, transform: `translateY(${(1 - p) * 40}px)`, background: "rgba(20,12,24,0.9)", border: `4px solid ${GOLD}`, borderRadius: 36, padding: "22px 24px 18px", textAlign: "center" }}>
    <div style={{ fontFamily: "Amiri", fontSize: 48, color: GOLD, direction: "rtl", lineHeight: 1.55 }}>الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ<br />ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ</div>
    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 31, color: "#fff", marginTop: 8, lineHeight: 1.3 }}>"Rahm karne walon par Rahmaan rahm farmata hai. Tum zameen walon par rahm karo, aasmaan wala tum par rahm farmaye ga."</div>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#cbb98f", marginTop: 10, letterSpacing: "0.08em" }}>JAMI' AT-TIRMIDHI 1924 · HASAN SAHIH</div>
  </div>;
};

export const SadqahAnim1201: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hook t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Dome t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Merciful t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Earth t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Acts t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Today t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Dua t={t} /> },
    { a: b(6), b: SADQAH1201_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1201_DUR - 0.7, SADQAH1201_DUR], [0, 1]));
  const domeA = b(0), domeB = b(1);
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.16));
  const push = 1 + 0.04 * ((t % 6) / 6);
  return (
    <AbsoluteFill style={{ background: "#140d1c" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1110/dome_a1.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.03 + 0.12 * k(t, domeA, domeB)})`, filter: "saturate(1.05) sepia(0.12)" }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i} transform={`translate(540 960) scale(${i === 1 ? 1 : push}) translate(-540 -960)`}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "rgba(20,12,24,0.85)", color: GOLD, border: `3px solid ${GOLD}`, borderRadius: 40, padding: "10px 26px", fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: "0.1em" }}>ONE MORE SADQAH · HADITH</span>
      </div>
      <Card font={FONT} t={t} a={L(0).start + 0.2} b={b(0)} top={260} bg="rgba(20,12,24,0.9)" fg={GOLD} border={`4px solid ${GOLD}`} size={46}>Allah ka rahm chahiye?</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.2} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={38}>Hazrat Abdullah bin Amr (Radi Allahu Anhuma)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.6} b={b(1)} top={420} bg={GOLD} fg="#1d1420" size={44}>Jami' at-Tirmidhi 1924</Card>
      <HadithCard t={t} />
      <Card font={FONT} t={t} a={L(7).start + 0.3} b={SADQAH1201_DUR} top={1000} bg={GOLD} fg="#1d1420" size={48}>Aage bhejein = ek aur sadqah</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.85)" size={54} top={1600} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1201sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
