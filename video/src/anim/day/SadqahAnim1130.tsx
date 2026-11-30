import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1130sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, Stars, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Hand, W, H, rn } from "./AnimKit";

/* One More Sadqah · 30 Nov 2026 · Short 23 "Ek khajoor, pahaad jitna sawaab" Sahih al-Bukhari 1410 (Hazrat Abu Huraira
   Radi Allahu Anhu): whoever gives in charity the equal of one date from honest (halaal) earnings, and Allah accepts only
   what is good, Allah accepts it with His right hand and raises it for its giver as one of you raises his foal, until it
   becomes like a mountain. Warm cinematic palette; ordinary people act it out. Nothing is drawn for Allah's acceptance:
   only light rising. When the Prophet ﷺ is mentioned: the REAL Green Dome (Pixabay 112361, frame d1109/dome_n2). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1130_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: "#f8f4eb", top: "#6b4e8a", topD: "#523a6c", pants: "#1a1f36", shawl: false, skin: ["#e3b58e", "#c99a72", "#a77850"] };
const POOR: Look = { beard: true, cap: null, top: "#8a7a62", topD: "#6e604b", pants: "#4a4034", shawl: false, hair: "#5a5048", beardC: "#d8d2c8", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };

const DateFruit: React.FC<{ x: number; y: number; s?: number; r?: number; glow?: number }> = ({ x, y, s = 1, r = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 && <circle r={70} fill="#ffd27a" opacity={0.35 * glow} />}
    <ellipse rx={26} ry={42} fill="#7a3b1c" />
    <ellipse cx={-8} cy={-10} rx={8} ry={20} fill="#a65a2c" opacity={0.8} />
    <path d="M -10 -40 Q 0 -50 10 -40 L 6 -34 L -6 -34 Z" fill="#c9934a" />
  </g>
);
const Coin: React.FC<{ x: number; y: number; s?: number; label?: string; c?: string }> = ({ x, y, s = 1, label = "", c = GOLD }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={46} fill={c} stroke="#b8893a" strokeWidth={6} /><circle r={32} fill="none" stroke="#b8893a" strokeWidth={3} />{label && <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#1d1420">{label}</text>}</g>
);
const Lane: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <defs><linearGradient id={`ln${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1a0f1e" /><stop offset="100%" stopColor="#5a3218" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#ln${id})`} />
    <Stars t={t} o={0.5} />
    {[[0, 760, 300, 760], [300, 680, 240, 840], [780, 720, 300, 800]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill="#2a1a14" />{[0, 1].map((j) => <rect key={j} x={x + 40 + j * (w / 2)} y={y + 80} width={60} height={80} rx={30} fill="#ffcf7a" opacity={0.35 * flick(t, i * 2 + j)} />)}</g>)}
    <rect y={1480} width={W} height={440} fill="#3a2414" />
    <Glow id={`lg${id}`} cx={540} cy={1300} r={700} c="#ffb547" o={0.22} />
  </g>
);
/* golden mountain built from stacked ridges; g = 0..1 growth */
const Mountain: React.FC<{ g: number; t: number }> = ({ g, t }) => g <= 0 ? null : (
  <g transform={`translate(540 1500) scale(${g}) translate(-540 -1500)`}>
    <path d="M -100 1500 L 540 520 L 1180 1500 Z" fill="#c9934a" />
    <path d="M 540 520 L 760 860 L 680 900 L 600 820 L 540 900 Z" fill="#f2d49b" opacity={0.85} />
    <path d="M -100 1500 L 260 980 L 540 1500 Z" fill="#a8743a" opacity={0.8} />
    <path d="M 540 1500 L 860 1000 L 1180 1500 Z" fill="#b8843f" opacity={0.8} />
    <Glow id="mtg30" cx={540} cy={700} r={500} c="#ffd27a" o={0.35 + 0.1 * Math.sin(t * 2)} />
  </g>
);
/* a horse: foal (g=0) grows into a full horse (g=1); origin = between the hooves */
const Horse: React.FC<{ x: number; y: number; g: number; t: number }> = ({ x, y, g, t }) => {
  const s = 0.55 + 0.6 * g, leg = 120 + 60 * g, tail = Math.sin(t * 3) * 8, bob = Math.sin(t * 2.4) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-80, -50, 60, 90].map((lx, i) => <rect key={i} x={lx - 10} y={-leg} width={20} height={leg} rx={8} fill="#7a4a2a" />)}
      <ellipse cx={0} cy={-leg - 40} rx={130} ry={60} fill="#8a5a34" />
      <path d={`M -125 ${-leg - 60} Q -180 ${-leg - 30 + tail} -170 ${-leg + 40}`} stroke="#3a2414" strokeWidth={18} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${bob})`}>
        <path d={`M 90 ${-leg - 70} L 150 ${-leg - 190} L 190 ${-leg - 170} L 140 ${-leg - 40} Z`} fill="#8a5a34" />
        <ellipse cx={190} cy={-leg - 185} rx={52} ry={30} transform={`rotate(25 190 ${-leg - 185})`} fill="#8a5a34" />
        <path d={`M 150 ${-leg - 210} L 158 ${-leg - 245} L 172 ${-leg - 212} Z`} fill="#6b4024" />
        <circle cx={190} cy={-leg - 196} r={6} fill="#111" />
        <path d={`M 140 ${-leg - 200} Q 110 ${-leg - 130} 96 ${-leg - 70}`} stroke="#3a2414" strokeWidth={14} fill="none" />
      </g>
    </g>
  );
};

/* S0: a hand holds out one tiny date; on "pahaad" a mountain outline rises behind it; "?" */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const kh = wt(0, "khajoor"), ph = wt(0, "pahaad"), sk = wt(0, "sakti");
  const m = k(t, ph - 0.3, ph + 0.8);
  return (
    <g>
      <rect width={W} height={H} fill="#140d1c" />
      <Stars t={t} o={0.7} />
      <path d={`M 40 1500 L 540 ${1500 - 900 * m} L 1040 1500`} stroke={GOLD} strokeWidth={8} fill="#2a1a24" opacity={0.25 + 0.75 * m} strokeDasharray={`${2400 * m} 2400`} />
      <Glow id="hk30" cx={540} cy={1180} r={420} c="#ffb547" o={0.35} />
      <Hand x={540} y={1560} s={1.7} r={0} skin="#c99a72" curl={0.55} />
      <DateFruit x={540} y={1240} s={1.3 * pop(t, kh - 0.3, 0.5)} r={Math.sin(t * 2) * 6} glow={1} />
      {pop(t, ph - 0.1) > 0 && <text x={540} y={760} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110 * pop(t, ph - 0.1)} fill={GOLD}>PAHAAD?</text>}
      {pop(t, sk - 0.1) > 0 && <text x={850} y={1040 - 10 * Math.sin(t * 3)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170 * pop(t, sk - 0.1)} fill="#fff">?</text>}
    </g>
  );
};
const S_Dome: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#2a1408" opacity={0.18} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${80 + i * 130} -40 L ${150 + i * 130} -40 L ${250 + i * 140} 1920 L ${30 + i * 120} 1920 Z`} fill="#ffe8b0" opacity={0.04 + 0.03 * Math.sin(t * 1.3 + i)} />)}
  </g>
);
/* S2: halaal earning -> one date -> into a poor man's hands; on "paak" a dirty coin gets crossed out and a PAAK seal appears */
const S_Give: React.FC<{ t: number }> = ({ t }) => {
  const ha = wt(2, "halaal"), kh = wt(2, "khajoor"), sa = wt(2, "sadqah"), pk = wt(2, "paak"), qb = wt(2, "qubool");
  const coin = k(t, ha - 0.2, ha + 0.6), give = k(t, sa - 0.5, sa + 0.4);
  const mx = 330, my = 1720, ms = 0.82, px = 790;
  return (
    <g>
      <Lane t={t} id="s2" />
      <g transform={`translate(${mx} ${my}) scale(${ms})`}><Seeker uid="g30a" t={t} look={MAN} blink={blinkAt(t, 1)} smile={0.6} brow={0.3} gazeX={0.7} gazeY={0.3} rArm={give > 0.05 ? [-50 + 10 * (1 - give), 50] : [-6, 8]} lArm={t > ha - 0.3 && t < sa - 0.4 ? [-30, 120] : [-6, 8]} /></g>
      <g transform={`translate(${px} ${my}) scale(${ms})`}><Seeker uid="g30b" t={t} look={POOR} blink={blinkAt(t, 2)} smile={0.1 + 0.8 * give} brow={0.5} gazeX={-0.7} gazeY={0.3} lArm={[-20, 140]} rArm={[-20, 140]} /></g>
      {pop(t, ha - 0.1) > 0 && <g transform={`translate(330 760) scale(${pop(t, ha - 0.1)})`}><rect x={-230} y={-56} width={460} height={100} rx={46} fill="#2e7d5b" /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#fff">HALAAL KAMAAI</text></g>}
      {coin > 0 && t < kh && <Coin x={interp(coin, [0, 1], [330, 300])} y={interp(coin, [0, 1], [900, 1180])} s={0.9} label="✓" />}
      {t >= kh - 0.1 && <DateFruit x={interp(give, [0, 1], [mx + 150, px - 10])} y={interp(give, [0, 1], [1220, 1250]) - 120 * Math.sin(give * Math.PI)} s={1.1 * pop(t, kh - 0.1)} glow={give} />}
      <Sparkles t={t} at={sa + 0.4} cx={px} cy={1240} n={10} />
      {pop(t, pk - 0.2) > 0 && <g>
        <g transform={`translate(780 820) scale(${pop(t, pk - 0.2)})`}><Coin x={0} y={0} s={1.1} c="#6b6b6b" /><path d="M -60 -60 L 60 60 M 60 -60 L -60 60" stroke="#e5383b" strokeWidth={16} strokeLinecap="round" /></g>
        <g transform={`translate(540 960) scale(${pop(t, pk + 0.1)})`}><circle r={90} fill="#1d1420" stroke={GOLD} strokeWidth={8} /><text y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={GOLD}>PAAK</text><path d="M -30 24 L -8 46 L 34 6" stroke="#2ec27e" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
      </g>}
      {t > qb && <Sparkles t={t} at={qb} cx={540} cy={960} n={12} />}
    </g>
  );
};
/* S3: the date rises as light into the sky (accepted; nothing drawn), then a foal grows into a horse while a farmer cares for it */
const S_Grow: React.FC<{ t: number }> = ({ t }) => {
  const qb = wt(3, "qubool"), bd = wt(3, "badhata"), gh = wt(3, "ghode"), pa = wt(3, "paalta");
  const rise = k(t, qb - 0.6, qb + 0.8), foal = k(t, gh - 0.2, L(3).end);
  const sky = 1 - k(t, bd + 0.2, bd + 0.8);
  return (
    <g>
      <defs><linearGradient id="gw30" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1a1030" /><stop offset="100%" stopColor="#7a4420" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#gw30)" />
      <Stars t={t} o={0.8} />
      <g opacity={sky}>
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${480 + i * 20} 1500 L ${520 + i * 8} ${1500 - 1400 * rise} `} stroke="#ffe8b0" strokeWidth={6} opacity={0.15 + 0.1 * Math.sin(t * 4 + i)} />)}
        <DateFruit x={540} y={interp(rise, [0, 1], [1400, 520])} s={1.2} glow={1} />
        <Glow id="rs30" cx={540} cy={interp(rise, [0, 1], [1400, 520])} r={300} c="#ffd27a" o={0.6} />
        {pop(t, qb - 0.1) > 0 && <text x={540} y={1120} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96 * pop(t, qb - 0.1)} fill={GOLD}>QUBOOL!</text>}
      </g>
      <g opacity={1 - sky}>
        <path d="M 0 1300 Q 300 1240 600 1290 T 1080 1260 L 1080 1920 L 0 1920 Z" fill="#4a3a1c" />
        <rect x={0} y={1440} width={W} height={12} fill="#6b4630" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={30 + i * 160} y={1350} width={14} height={110} fill="#6b4630" />)}
        <Horse x={620} y={1600} g={foal} t={t} />
        <g transform="translate(250 1720) scale(0.75)"><Seeker uid="f30" t={t} look={POOR} blink={blinkAt(t, 3)} smile={0.8} gazeX={0.7} rArm={[-60 + 10 * Math.sin(t * 3), 40]} lArm={[-6, 8]} /></g>
        {pop(t, bd - 0.1) > 0 && <g transform={`translate(540 800) scale(${pop(t, bd - 0.1)})`}><rect x={-230} y={-56} width={460} height={100} rx={46} fill="#1d1420" stroke={GOLD} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill={GOLD}>BADHTA RAHE</text></g>}
        {[0.25, 0.55, 0.85].map((g, i) => foal > g && <g key={i} transform={`translate(${880 + i * 50} ${1180 - i * 90}) scale(${pop(t, gh + i * 0.8)})`}><path d="M 0 30 L 0 -30 M -20 -10 L 0 -30 L 20 -10" stroke="#2ec27e" strokeWidth={10} fill="none" strokeLinecap="round" /></g>)}
      </g>
    </g>
  );
};
/* S4: the date swells into a golden mountain; the man is tiny at its foot, looking up in awe */
const S_Mountain: React.FC<{ t: number }> = ({ t }) => {
  const ph = wt(4, "pahaad"), bd = wt(4, "bada");
  const g = k(t, L(4).start - 0.2, bd + 0.4);
  return (
    <g>
      <rect width={W} height={H} fill="#140d1c" />
      <Stars t={t} o={0.8} />
      <Mountain g={0.08 + 0.92 * g} t={t} />
      {g < 0.25 && <DateFruit x={540} y={1440} s={1.2 + 4 * g} glow={1} />}
      <rect y={1500} width={W} height={420} fill="#2a1a14" />
      <g transform="translate(860 1660) scale(0.42)"><Seeker uid="m30" t={t} look={MAN} blink={blinkAt(t, 4)} wide={0.8 * g} smile={0.6} brow={0.8} gazeY={-1} gazeX={-0.6} tilt={-8} lArm={g > 0.6 ? [-20, 140] : [-6, 8]} rArm={g > 0.6 ? [-20, 140] : [-6, 8]} /></g>
      {pop(t, ph - 0.1) > 0 && <text x={540} y={1020} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150 * pop(t, ph - 0.1)} fill="#fff" stroke="#1d1420" strokeWidth={10} paintOrder="stroke">PAHAAD!</text>}
      <Sparkles t={t} at={bd + 0.3} cx={540} cy={700} n={16} />
    </g>
  );
};
/* S5: today's small sadqah: the man drops a coin in a SADQAH box; three ticks HALAAL / CHHOTA SA / AAJ HI */
const S_Today: React.FC<{ t: number }> = ({ t }) => {
  const ha = wt(5, "halaal"), ch = wt(5, "chhota"), aj = wt(5, "aaj"), sq = wt(5, "sadqah");
  const drop = k(t, sq - 0.5, sq + 0.3);
  return (
    <g>
      <Lane t={t} id="s5" />
      <g transform="translate(360 1720) scale(0.85)"><Seeker uid="t30" t={t} look={MAN} blink={blinkAt(t, 5)} smile={0.8} gazeX={0.6} gazeY={0.4} rArm={t > sq - 0.8 ? [-50, 50] : [-6, 8]} lArm={[-6, 8]} /></g>
      <g transform="translate(760 1500)"><rect x={-130} y={-200} width={260} height={200} rx={20} fill="#6b4630" stroke={GOLD} strokeWidth={6} /><rect x={-60} y={-210} width={120} height={18} rx={9} fill="#1d1420" /><text y={-80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={GOLD}>SADQAH</text></g>
      {drop > 0 && drop < 1 && <Coin x={interp(drop, [0, 1], [560, 760])} y={interp(drop, [0, 1], [1150, 1290]) - 100 * Math.sin(drop * Math.PI)} s={0.7} />}
      <Sparkles t={t} at={sq + 0.3} cx={760} cy={1290} n={12} />
      {[{ a: ha, txt: "HALAAL" }, { a: ch, txt: "CHHOTA SA" }, { a: aj, txt: "AAJ HI" }].map((c, i) => pop(t, c.a - 0.1) > 0 && <g key={i} transform={`translate(540 ${700 + i * 120}) scale(${pop(t, c.a - 0.1)})`}><rect x={-250} y={-48} width={500} height={90} rx={42} fill="#1d1420" stroke={GOLD} strokeWidth={5} /><path d="M -200 0 L -180 20 L -150 -16" stroke="#2ec27e" strokeWidth={10} fill="none" strokeLinecap="round" /><text x={20} y={15} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#fff">{c.txt}</text></g>)}
    </g>
  );
};
/* S6: hands raised in dua; the comment box types the dua */
const S_Dua: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, txt = "Ya Allah, hamari halaal kamaai mein barakat de!", n = Math.floor(interp(t, [a + 0.8, L(6).end], [0, txt.length]));
  const up = k(t, a - 0.2, a + 0.5);
  return (
    <g>
      <rect width={W} height={H} fill="#140d1c" />
      <Stars t={t} o={0.8} />
      <Glow id="du30" cx={540} cy={1500} r={700} c="#ffb547" o={0.25} />
      <g transform={`translate(0 ${80 * (1 - up)})`}>
        <Hand x={390} y={1720} s={1.6} r={-12} skin="#e3b58e" curl={0.15} />
        <Hand x={690} y={1720} s={1.6} r={12} skin="#e3b58e" flip curl={0.15} />
      </g>
      <g transform={`translate(540 800) scale(${pop(t, a + 0.3, 0.4)})`}>
        <rect x={-450} y={-170} width={900} height={360} rx={50} fill="#1d1420" stroke={GOLD} strokeWidth={6} />
        <text x={-390} y={-80} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#cbb98f">Comment</text>
        <rect x={-390} y={-40} width={780} height={180} rx={30} fill="#2c2030" />
        <text x={-360} y={40} fontFamily={FONT} fontWeight={800} fontSize={42} fill="#fff">{txt.slice(0, Math.min(n, 22))}</text>
        <text x={-360} y={100} fontFamily={FONT} fontWeight={800} fontSize={42} fill="#fff">{n > 22 ? txt.slice(22, n) : ""}<tspan fill={GOLD} opacity={Math.sin(t * 10) > 0 ? 1 : 0}>|</tspan></text>
      </g>
    </g>
  );
};
/* S7: share = another sadqah: lamps light one after another, a share icon pops */
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  return (
    <g>
      <defs><linearGradient id="sh30" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#120b1a" /><stop offset="100%" stopColor="#2f1d14" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sh30)" />
      <Stars t={t} />
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, a + 0.3 + i * 0.45, a + 0.6 + i * 0.45); const x = 140 + i * 200, y = 1250 - (i % 2) * 140; return <g key={i} transform={`translate(${x} ${y})`}><line x1={0} y1={-500} x2={0} y2={-90} stroke="#5a3b22" strokeWidth={4} /><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i)} /><Glow id={`sl30${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      <g transform={`translate(540 760) scale(${1.5 * pop(t, a + 0.2)})`}><circle r={110} fill={GOLD} /><path d="M -40 30 Q -30 -40 30 -40 L 30 -70 L 80 -20 L 30 30 L 30 0 Q -20 -5 -40 30 Z" fill="#1d1420" /></g>
    </g>
  );
};

const HadithCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(2).start + 0.3, b = (L(4).end + L(5).start) / 2;
  if (t < a || t > b + 0.2) return null;
  const p = pop(t, a, 0.5), o = interp(t, [b - 0.2, b + 0.2], [1, 0]);
  return <div style={{ position: "absolute", left: 50, right: 50, top: 230, opacity: o * p, transform: `translateY(${(1 - p) * 40}px)`, background: "rgba(20,12,24,0.9)", border: `4px solid ${GOLD}`, borderRadius: 36, padding: "22px 24px 18px", textAlign: "center" }}>
    <div style={{ fontFamily: "Amiri", fontSize: 46, color: GOLD, direction: "rtl", lineHeight: 1.55 }}>مَنْ تَصَدَّقَ بِعَدْلِ تَمْرَةٍ مِنْ كَسْبٍ طَيِّبٍ<br />… حَتَّى تَكُونَ مِثْلَ الْجَبَلِ</div>
    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 31, color: "#fff", marginTop: 8, lineHeight: 1.3 }}>"Jo halaal kamaai se ek khajoor ke barabar sadqah kare… yahan tak ke woh pahaad jitna ho jaata hai."</div>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#cbb98f", marginTop: 10, letterSpacing: "0.08em" }}>SAHIH AL-BUKHARI 1410</div>
  </div>;
};

export const SadqahAnim1130: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hook t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Dome t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Give t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Grow t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Mountain t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Today t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Dua t={t} /> },
    { a: b(6), b: SADQAH1130_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1130_DUR - 0.7, SADQAH1130_DUR], [0, 1]));
  const domeA = b(0), domeB = b(1);
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.16));
  const push = 1 + 0.04 * ((t % 6) / 6);
  return (
    <AbsoluteFill style={{ background: "#140d1c" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1109/dome_n2.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.03 + 0.12 * k(t, domeA, domeB)})`, filter: "saturate(1.05) sepia(0.12)" }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i} transform={`translate(540 960) scale(${i === 1 ? 1 : push}) translate(-540 -960)`}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "rgba(20,12,24,0.85)", color: GOLD, border: `3px solid ${GOLD}`, borderRadius: 40, padding: "10px 26px", fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: "0.1em" }}>ONE MORE SADQAH · HADITH</span>
      </div>
      <Card font={FONT} t={t} a={L(0).start + 0.2} b={b(0)} top={260} bg="rgba(20,12,24,0.9)" fg={GOLD} border={`4px solid ${GOLD}`} size={46}>Sirf ek khajoor?</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.2} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={40}>Hazrat Abu Huraira (Radi Allahu Anhu)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.6} b={b(1)} top={370} bg={GOLD} fg="#1d1420" size={44}>Sahih al-Bukhari 1410</Card>
      <HadithCard t={t} />
      <Card font={FONT} t={t} a={L(7).start + 0.3} b={SADQAH1130_DUR} top={1000} bg={GOLD} fg="#1d1420" size={48}>Aage bhejein = ek aur sadqah</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.85)" size={54} top={1600} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1130sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
