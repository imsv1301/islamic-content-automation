import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1212sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, Stars, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";

/* One More Sadqah · 12 Dec 2026 (start of Rajab 1448) · "Rajab: hurmat wala mahina" Sahih al-Bukhari 4662 (Hazrat Abu
   Bakrah Radi Allahu Anhu): the year is twelve months, four are sacred: three in a row (Dhul-Qa'dah, Dhul-Hijjah,
   Muharram) and Rajab of Mudar between Jumada and Sha'ban; with Surah at-Tawbah 9:36 "do not wrong yourselves in them".
   Ordinary modern people only. When the Prophet ﷺ is mentioned: REAL Green Dome photo (Pixabay 112360, d1110/dome_b1).
   Warm cinematic palette. No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1212_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: "#f8f4eb", top: "#3f6b5a", topD: "#2f5145", pants: "#1a1f36", shawl: false, skin: ["#e3b58e", "#c99a72", "#a77850"] };
const MAN2: Look = { beard: true, cap: "#cfc6b4", top: "#8a5a3b", topD: "#6e452c", pants: "#4a4034", shawl: true, hair: "#3a2a1c", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };
const MONTHS = ["MUHARRAM", "SAFAR", "RABI' I", "RABI' II", "JUMADA I", "JUMADA II", "RAJAB", "SHA'BAN", "RAMADAN", "SHAWWAL", "ZUL QA'DAH", "ZUL HIJJAH"];
const HURMAT = [0, 6, 10, 11];
const hand = (a: [number, number], side: 1 | -1) => { const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180; return { x: side * (136 - 195 * Math.sin(A) - 176 * Math.sin(E)), y: -645 + 195 * Math.cos(A) + 176 * Math.cos(E) }; };

export const Txt: React.FC<{ x: number; y: number; s: number; txt: string; c?: string; fs?: number; w?: number }> = ({ x, y, s, txt, c = GOLD, fs = 54, w = 640 }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-70} width={w} height={130} rx={50} fill="rgba(20,12,24,0.92)" stroke={c} strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={c}>{txt}</text></g>
);
export const NightBg: React.FC<{ t: number; id: string; warm?: number }> = ({ t, id, warm = 0 }) => (
  <g>
    <defs><linearGradient id={`nb${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0f1030" /><stop offset="100%" stopColor={warm ? "#5a3418" : "#3a2416"} /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#nb${id})`} />
    <Stars t={t} o={0.7} />
  </g>
);
export const Crescent: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><mask id={`cr${id}`}><rect x={-200} y={-200} width={400} height={400} fill="#fff" /><circle cx={46} cy={-30} r={112} fill="#000" /></mask></defs>
    <Glow id={`crg${id}`} cx={0} cy={0} r={280} c="#ffe8a8" o={0.45} />
    <circle r={120} fill="#f8edc4" mask={`url(#cr${id})`} />
  </g>
);
export const Town: React.FC<{ t: number; y: number }> = ({ t, y }) => (
  <g transform={`translate(0 ${y})`}>
    {Array.from({ length: 9 }, (_, i) => { const r = rn(i + 5), h = 150 + r() * 200; return <g key={i}><rect x={i * 124} y={-h} width={116} height={h + 700} fill="#170f1e" />{[0, 1].map((j) => <rect key={j} x={i * 124 + 22 + j * 46} y={-h + 40} width={28} height={38} rx={5} fill="#ffcf6a" opacity={0.35 + 0.4 * flick(t, i * 2 + j)} />)}</g>; })}
  </g>
);
/* S0 hook: a new crescent rises over a sleeping town, an ordinary man looks up; RAJAB, then "?" */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const rj = wt(0, "rajab"), sh = wt(0, "shuru"), am = wt(0, "aam");
  const rise = k(t, 0, sh + 0.6);
  return (
    <g>
      <NightBg t={t} id="0" />
      <Crescent x={700} y={interp(rise, [0, 1], [900, 540])} s={1.1} id="0" />
      <Town t={t} y={1380} />
      <g transform="translate(300 1860) scale(0.85)"><Seeker uid="m12a" t={t} look={MAN} blink={blinkAt(t, 1)} smile={0.6} gazeX={0.8} gazeY={-0.8} brow={0.5} tilt={6} rArm={t > rj ? [-125, -10] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Txt x={540} y={1000} s={pop(t, rj - 0.1)} txt="RAJAB AA GAYA" w={720} fs={64} />
      {pop(t, am - 0.2) > 0 && <text x={830} y={1260 - 12 * Math.sin(t * 4)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={200 * pop(t, am - 0.2)} fill={GOLD} stroke="#140d1c" strokeWidth={10} paintOrder="stroke">?</text>}
    </g>
  );
};
export const DomeLight: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#2a1408" opacity={0.14} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${80 + i * 130} -40 L ${150 + i * 130} -40 L ${250 + i * 140} 1920 L ${30 + i * 120} 1920 Z`} fill="#ffe8b0" opacity={0.04 + 0.03 * Math.sin(t * 1.3 + i)} />)}
  </g>
);
const Tile: React.FC<{ x: number; y: number; i: number; on: number; s?: number; t: number; w?: number }> = ({ x, y, i, on, s = 1, w = 310 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2} y={-66} width={w} height={132} rx={24} fill={on > 0.5 ? "#2e5b45" : "#fbf3e2"} stroke={GOLD} strokeWidth={on > 0.5 ? 8 : 3} />
    <text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={w < 290 ? 36 : 40} fill={on > 0.5 ? "#fff" : "#4a3020"}>{MONTHS[i]}</text>
  </g>
);
/* S2: twelve month tiles pop in (3 x 4), then four of them light up green on "chaar" */
const S_Twelve: React.FC<{ t: number }> = ({ t }) => {
  const ba = wt(2, "barah"), ch = wt(2, "chaar"), hu = wt(2, "hurmat");
  return (
    <g>
      <NightBg t={t} id="2" warm={1} />
      {MONTHS.map((_, i) => { const p = pop(t, L(2).start + 0.1 + i * 0.09); const at = ch + HURMAT.indexOf(i) * 0.18; const on = HURMAT.includes(i) ? k(t, at, at + 0.15) : 0; return p <= 0 ? null : <Tile key={i} t={t} i={i} on={on} x={200 + (i % 3) * 340} y={720 + Math.floor(i / 3) * 190} s={p * (1 + 0.05 * on * Math.abs(Math.sin(t * 4)))} />; })}
      <Txt x={540} y={520} s={t < ch - 0.2 ? pop(t, ba - 0.1) : 0} txt="12 MAHINE" w={520} c="#fff" />
      <Txt x={540} y={520} s={t >= ch - 0.2 ? pop(t, ch - 0.2) : 0} txt="4 HURMAT WALE" w={640} />
      <Sparkles t={t} at={hu} cx={540} cy={1000} n={16} c={GOLD} />
    </g>
  );
};
/* S3: three in a row drop in one by one; then Rajab slides in between Jumada and Sha'ban */
const S_Which: React.FC<{ t: number }> = ({ t }) => {
  const te = wt(3, "teen"), q = wt(3, "qa'dah"), hj = wt(3, "hijjah"), mu = wt(3, "muharram"), ch = wt(3, "chautha"), rj = wt(3, "rajab"), ju = wt(3, "jumada"), sh = wt(3, "sha'ban");
  const slide = k(t, rj - 0.1, ju + 0.3);
  return (
    <g>
      <NightBg t={t} id="3" />
      <Glow id="wh12" cx={540} cy={700} r={800} c="#ffcf7a" o={0.18} />
      {[[10, q], [11, hj], [0, mu]].map(([m, at], j) => { const p = pop(t, at - 0.15); return p <= 0 ? null : <Tile key={j} t={t} i={m} on={1} x={540} y={640 + j * 165} s={p * 1.25} />; })}
      <Txt x={540} y={480} s={pop(t, te - 0.1)} txt="3 LAGATAAR" w={480} />
      {t > ch - 0.3 && <g>
        <Tile t={t} i={5} on={0} x={190} y={1300} s={pop(t, ch - 0.3) * 0.95} w={300} />
        <Tile t={t} i={7} on={0} x={890} y={1300} s={pop(t, ch - 0.15) * 0.95} w={300} />
        <Tile t={t} i={6} on={1} x={540} y={interp(slide, [0, 1], [1560, 1300])} s={pop(t, rj - 0.2) * 1.12} w={310} />
        <Sparkles t={t} at={sh} cx={540} cy={1300} n={14} c={GOLD} />
      </g>}
    </g>
  );
};
/* S4: an open book on a wooden rehal under a lamp, lines of light (no text drawn on the pages); Ayah card above (HTML) */
const S_Quran: React.FC<{ t: number }> = ({ t }) => {
  const q = wt(4, "quran"), zu = wt(4, "zulm");
  return (
    <g>
      <NightBg t={t} id="4" warm={1} />
      <Glow id="qr12" cx={540} cy={1180} r={720} c="#ffd88a" o={0.45 + 0.05 * Math.sin(t * 2)} />
      <rect y={1560} width={W} height={360} fill="#7a2e2e" />
      <g transform={`translate(540 1330) scale(${1.15 * pop(t, q - 0.3)})`}>
        <path d="M -250 40 L 190 260 M 250 40 L -190 260" stroke="#8a5a2a" strokeWidth={40} strokeLinecap="round" />
        <path d="M -330 -110 Q -170 -170 0 -100 L 0 90 Q -170 20 -330 80 Z" fill="#fffaf0" stroke="#2e5b45" strokeWidth={14} />
        <path d="M 330 -110 Q 170 -170 0 -100 L 0 90 Q 170 20 330 80 Z" fill="#fffaf0" stroke="#2e5b45" strokeWidth={14} />
        {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M -290 ${-75 + i * 36} Q -170 ${-115 + i * 36} -35 ${-60 + i * 36}`} stroke={GOLD} strokeWidth={7} fill="none" /><path d={`M 290 ${-75 + i * 36} Q 170 ${-115 + i * 36} 35 ${-60 + i * 36}`} stroke={GOLD} strokeWidth={7} fill="none" /></g>)}
      </g>
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 61), d = ((t * 0.18 + r()) % 1); return <circle key={i} cx={240 + r() * 600} cy={1250 - d * 500} r={3 + r() * 5} fill="#ffe8a8" opacity={0.8 * (1 - d)} />; })}
      <Txt x={540} y={1000} s={pop(t, zu - 0.2)} txt="ZULM NAHIN" w={520} />
    </g>
  );
};
/* S5: three warnings, each acted out: hand over the mouth (zabaan), calming a hot face (ghussa), a purse pushed back (haq) */
const S_Sins: React.FC<{ t: number }> = ({ t }) => {
  const gu = wt(5, "gunaah"), za = wt(5, "zabaan"), gh = wt(5, "ghusse"), hq = wt(5, "haq");
  const phase = t < gh - 0.15 ? 0 : t < hq - 0.45 ? 1 : 2;
  const a: [number, number] = phase === 0 ? (t > za - 0.3 ? [40, 140] : [-6, 8]) : phase === 1 ? [-35, 110 + 20 * k(t, gh, gh + 0.8)] : [-60, 30];
  const red = phase === 1 ? 1 - k(t, gh + 0.3, gh + 1.2) : 0;
  return (
    <g>
      <NightBg t={t} id="5" />
      <Glow id="sn12" cx={540} cy={1100} r={700} c={red > 0.3 ? "#ff6a4a" : "#ffb547"} o={0.3} />
      <g transform="translate(540 1900) scale(1.05)"><Seeker uid="m12s" t={t} look={MAN} blink={blinkAt(t, 3)} closed={phase === 1 && t > gh + 0.4 ? 0.8 : 0} brow={phase === 1 ? -0.8 * red : 0.2} smile={phase === 1 ? 0.5 * (1 - red) : 0.2} rArm={phase === 2 ? [-6, 8] : a} lArm={phase === 2 ? a : [-6, 8]} /></g>
      {phase === 0 && t > za - 0.3 && (
        <g transform={`translate(540 ${1900 - 1.05 * 742}) scale(${pop(t, za - 0.3)})`}>
          <path d="M 50 150 Q 90 110 40 70 L -6 66 L 10 140 Z" fill="#3f6b5a" />
          <ellipse cx={14} cy={66} rx={30} ry={26} fill="#c99a72" />
          <rect x={-11} y={-26} width={22} height={84} rx={11} fill="#e3b58e" stroke="#a77850" strokeWidth={3} />
          <path d="M -6 62 Q 14 70 36 58 M -4 76 Q 14 84 34 74" stroke="#a77850" strokeWidth={3} fill="none" />
        </g>
      )}
      {phase === 2 && (() => { const h = hand([-60, 30], -1); return <g transform={`translate(${540 + 1.05 * h.x} ${1900 + 1.05 * h.y}) scale(${pop(t, hq - 0.45)})`}><path d="M -55 40 Q -70 -40 0 -40 Q 70 -40 55 40 Z" fill="#8a5a2a" /><rect x={-22} y={-58} width={44} height={22} rx={8} fill={GOLD} /></g>; })()}
      <Txt x={540} y={640} s={t < za - 0.3 ? pop(t, gu - 0.1) : 0} txt="GUNAAH SE BACHEIN" w={760} />
      <Txt x={540} y={640} s={phase === 0 ? pop(t, za - 0.2) : 0} txt="ZABAAN" w={420} c="#ff9a8a" />
      <Txt x={540} y={640} s={phase === 1 ? pop(t, gh - 0.15) : 0} txt="GHUSSA" w={420} c="#ff9a8a" />
      <Txt x={540} y={640} s={phase === 2 ? pop(t, hq - 0.4) : 0} txt="KISI KA HAQ" w={520} c="#ff9a8a" />
    </g>
  );
};
/* S6: today: he hands back what he owes (the neighbour takes the purse, smiles), then a coin into the sadqah box */
const S_Today: React.FC<{ t: number }> = ({ t }) => {
  const haq = wt(6, "haq"), lo = wt(6, "lauta"), sa = wt(6, "sadqah"), ch = wt(6, "chhota");
  if (t < ch - 0.4) {
    const give = k(t, lo - 0.6, lo + 0.2);
    return (
      <g>
        <NightBg t={t} id="6" warm={1} />
        <rect y={1500} width={W} height={420} fill="#2a1a10" />
        <Glow id="td12" cx={540} cy={900} r={700} c="#ffb547" o={0.35} />
        <g transform="translate(270 1850) scale(0.88)"><Seeker uid="m12t" t={t} look={MAN} blink={blinkAt(t, 2)} smile={0.8} gazeX={0.7} rArm={[-6, 8]} lArm={[-6, 8]} tilt={2} /></g>
        <g transform="translate(810 1850) scale(0.88)"><Seeker uid="n12t" t={t} look={MAN2} blink={blinkAt(t, 8)} smile={0.3 + 0.7 * give} gazeX={-0.7} rArm={[-6, 8]} lArm={[-6, 8]} /></g>
        <g transform={`translate(${interp(give, [0, 1], [400, 690])} ${1350 - 90 * Math.sin(give * Math.PI)}) scale(${pop(t, haq - 0.2)})`}><path d="M -65 48 Q -85 -48 0 -48 Q 85 -48 65 48 Z" fill="#8a5a2a" stroke={GOLD} strokeWidth={4} /><rect x={-26} y={-70} width={52} height={26} rx={8} fill={GOLD} /></g>
        <Txt x={540} y={700} s={pop(t, haq - 0.2)} txt="HAQ LAUTA DEIN" w={640} />
        <Sparkles t={t} at={lo + 0.2} cx={690} cy={1320} n={12} c={GOLD} />
      </g>
    );
  }
  const d = k(t, sa - 0.2, sa + 0.35);
  return (
    <g>
      <NightBg t={t} id="6b" warm={1} />
      <rect y={1500} width={W} height={420} fill="#2a1a10" />
      <Glow id="bx12" cx={700} cy={1200} r={600} c="#ffcf7a" o={0.4} />
      <g transform="translate(700 1500)"><rect x={-160} y={-260} width={320} height={260} rx={24} fill="#2e5b45" stroke={GOLD} strokeWidth={8} /><rect x={-70} y={-285} width={140} height={30} rx={10} fill="#1d3a2c" /><text y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill={GOLD}>SADQAH</text></g>
      <g transform="translate(290 1850) scale(0.88)"><Seeker uid="m12u" t={t} look={MAN} blink={blinkAt(t, 5)} smile={0.8} gazeX={0.7} rArm={[-6, 8]} lArm={t < sa ? [-75, 10] : [-40, 20]} /></g>
      <g transform={`translate(${interp(d, [0, 1], [540, 700])} ${interp(d, [0, 1], [1220, 1225]) - 150 * Math.sin(d * Math.PI)})`} opacity={t < sa + 0.45 ? 1 : 0}><circle r={36} fill={GOLD} stroke="#8a6420" strokeWidth={7} /></g>
      <Txt x={540} y={700} s={pop(t, ch - 0.3)} txt="CHHOTA SA SADQAH" w={720} />
      <Sparkles t={t} at={sa + 0.4} cx={700} cy={1200} n={14} c={GOLD} />
    </g>
  );
};
/* S7: share: the crescent again, lamps light one after another */
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start;
  return (
    <g>
      <NightBg t={t} id="7" />
      <Crescent x={540} y={620} s={0.9} id="7" />
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, a + 0.3 + i * 0.45, a + 0.6 + i * 0.45); const x = 140 + i * 200, y = 1380 - (i % 2) * 130; return <g key={i} transform={`translate(${x} ${y})`}><line x1={0} y1={-300} x2={0} y2={-90} stroke="#5a3b22" strokeWidth={4} /><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i)} /><Glow id={`sl12${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      {Array.from({ length: 6 }, (_, i) => { const r = rn(i + 600), d = ((t * 0.4 + r()) % 1); return <Heart key={i} x={200 + r() * 680} y={1550 - d * 500} s={0.5 + r() * 0.4} o={0.5 * (1 - d)} c={GOLD} />; })}
    </g>
  );
};
export const ArCard: React.FC<{ t: number; a: number; b: number; ar: string; ro: string; ref_: string; top?: number; fs?: number }> = ({ t, a, b, ar, ro, ref_, top = 210, fs = 48 }) => {
  if (t < a || t > b + 0.2) return null;
  const p = pop(t, a, 0.5), o = interp(t, [b - 0.2, b + 0.2], [1, 0]);
  return <div style={{ position: "absolute", left: 50, right: 50, top, opacity: o * p, transform: `translateY(${(1 - p) * 40}px)`, background: "rgba(20,12,24,0.93)", border: `4px solid ${GOLD}`, borderRadius: 36, padding: "20px 24px 16px", textAlign: "center" }}>
    <div style={{ fontFamily: "Amiri", fontSize: fs, color: GOLD, direction: "rtl", lineHeight: 1.6 }}>{ar}</div>
    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: "#fff", marginTop: 6, lineHeight: 1.3 }}>{ro}</div>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: "#cbb98f", marginTop: 8, letterSpacing: "0.08em" }}>{ref_}</div>
  </div>;
};
export const SadqahAnim1212: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode; photo?: string }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hook t={t} /> },
    { a: b(0), b: b(1), r: (t) => <DomeLight t={t} />, photo: "d1110/dome_b1.jpg" },
    { a: b(1), b: b(2), r: (t) => <S_Twelve t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Which t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Quran t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Sins t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Today t={t} /> },
    { a: b(6), b: SADQAH1212_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1212_DUR - 0.7, SADQAH1212_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.16), 1 - Math.abs(t - (wt(6, "chhota") - 0.4)) / 0.14);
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
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={40}>Hazrat Abu Bakrah (Radi Allahu Anhu)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.7} b={b(1)} top={420} bg={GOLD} fg="#1d1420" size={44}>Sahih al-Bukhari 4662</Card>
      <ArCard t={t} a={L(2).start + 0.2} b={b(2) - 0.2} top={1190 + 190} fs={44} ar="السَّنَةُ اثْنَا عَشَرَ شَهْرًا مِنْهَا أَرْبَعَةٌ حُرُمٌ" ro={"\"Saal barah mahinon ka hai, un mein chaar hurmat wale hain.\""} ref_="SAHIH AL-BUKHARI 4662" />
      <ArCard t={t} a={wt(3, "chautha") - 0.2} b={b(3) - 0.2} top={1400} fs={44} ar="وَرَجَبُ مُضَرَ الَّذِي بَيْنَ جُمَادَى وَشَعْبَانَ" ro={"\"...aur Rajab, jo Jumada aur Sha'ban ke darmiyan hai.\""} ref_="SAHIH AL-BUKHARI 4662" />
      <ArCard t={t} a={L(4).start + 0.3} b={b(4) - 0.2} top={330} fs={60} ar="فَلَا تَظْلِمُوا فِيهِنَّ أَنْفُسَكُمْ" ro={"\"In mahinon mein apni jaanon par zulm na karo.\""} ref_="SURAH AT-TAWBAH 9:36" />
      <Card font={FONT} t={t} a={L(7).start + 0.3} b={SADQAH1212_DUR} top={1020} bg={GOLD} fg="#1d1420" size={48}>Kisi apne ko bhejein</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.88)" size={52} top={1640} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1212sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
