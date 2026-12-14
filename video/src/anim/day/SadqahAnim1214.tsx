import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1214sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k, flick } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";
import { NightBg, Crescent, Town, Txt, DomeLight, ArCard } from "./SadqahAnim1212";

/* One More Sadqah · 14 Dec 2026 (Rajab 1448, before the Urs of Khwaja Gharib Nawaz Rahmatullahi Alaih, 6 Rajab)
   Sahih al-Bukhari 12 (Hazrat Abdullah bin Amr Radi Allahu Anhuma): feed food and greet those you know and those you do
   not. Ordinary modern people only; Khwaja Sahib is never drawn (real dargah photo). When the Prophet ﷺ is mentioned:
   REAL Green Dome photo (d1214/dome_s, Wikimedia CC0). Warm palette. No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1214_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: "#f8f4eb", top: "#35607a", topD: "#284a5f", pants: "#1a1f36", shawl: false, skin: ["#e3b58e", "#c99a72", "#a77850"] };
const OLD: Look = { beard: true, beardC: "#d8d8d8", cap: "#f8f4eb", top: "#7a6a55", topD: "#5f5141", pants: "#4a4034", shawl: true, hair: "#cfcfcf", skin: ["#d9ab84", "#bd8f69", "#9a6f4c"] } as Look;
const YOUNG: Look = { beard: false, cap: null, top: "#8a5a3a", topD: "#6e452c", pants: "#33303a", shawl: false, hair: "#1c120a", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };

const Room: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <defs><linearGradient id={`rm${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1d1430" /><stop offset="100%" stopColor="#4a2c1a" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#rm${id})`} />
    <rect y={1520} width={W} height={400} fill="#2a1a10" />
    <g transform="translate(930 0)"><line x1={0} y1={0} x2={0} y2={330} stroke="#5a3b22" strokeWidth={5} /><path d="M -55 330 L 55 330 L 32 388 L -32 388 Z" fill="#8a5a2a" /><circle cy={400} r={18} fill="#ffe2a0" opacity={flick(t, 2)} /><Glow id={`rl${id}`} cx={0} cy={405} r={600} c="#ffb547" o={0.4} /></g>
  </g>
);
const Steam: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[-40, 0, 40].map((dx, i) => <path key={dx} d={`M ${dx} 0 q ${22 * Math.sin(t * 3 + i)} -40 0 -80 q ${-22 * Math.sin(t * 3 + i)} -40 0 -80`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.35 + 0.2 * Math.sin(t * 2 + i)} />)}</g>
);
/* a plate with two roti and a bowl of daal; origin = plate centre */
const Daal: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={220} ry={72} fill="#f4efe2" stroke="#b9a582" strokeWidth={8} />
    <ellipse cx={-80} cy={-4} rx={104} ry={44} fill="#e2b267" stroke="#a8762f" strokeWidth={6} />
    <ellipse cx={-66} cy={-20} rx={96} ry={40} fill="#ecc07a" stroke="#a8762f" strokeWidth={6} />
    {[[-100, -30], [-50, -14], [-70, -8], [-30, -34]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill="#a8762f" />)}
    <path d="M 40 -26 Q 40 56 110 56 Q 180 56 180 -26 Z" fill="#9a4a2a" />
    <ellipse cx={110} cy={-26} rx={70} ry={24} fill="#f2b134" />
    <Steam x={110} y={-55} t={t} s={0.8} />
  </g>
);
const Mat: React.FC = () => (
  <g><path d="M 150 1600 L 930 1600 L 1040 1900 L 40 1900 Z" fill="#8c2f39" /><path d="M 195 1630 L 885 1630 L 975 1870 L 105 1870 Z" fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray="26 14" /></g>
);
/* S0 hook: an ordinary man wonders; the answer slides in on a dastarkhwan */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const be = wt(0, "behtar"), da = wt(0, "dastarkhwan"), jw = wt(0, "jawab");
  const inn = k(t, jw, da + 0.2);
  return (
    <g>
      <Room t={t} id="0" />
      <g transform="translate(540 1330) scale(0.78)"><Seeker uid="m14a" t={t} look={MAN} blink={blinkAt(t, 1)} brow={0.8} smile={t > da ? 0.9 : 0.1} gazeY={t > da ? 0.8 : -0.7} gazeX={t > da ? 0 : 0.5} rArm={t < jw ? [20, 140] : [-6, 8]} lArm={[-6, 8]} tilt={t < jw ? 7 : 0} /></g>
      <g transform="translate(0 -180)"><Mat /></g>
      <g transform={`translate(${interp(inn, [0, 1], [1400, 540])} 1530)`}><Daal x={0} y={0} s={1.15} t={t} /></g>
      <Txt x={540} y={340} s={pop(t, 0.2)} txt="ISLAM MEIN" w={460} />
      <Txt x={540} y={480} s={pop(t, be - 0.3)} txt="BEHTAR KAAM KYA?" w={820} />
      <Sparkles t={t} at={da} cx={540} cy={1480} n={18} c={GOLD} />
    </g>
  );
};
/* S2: the answer acted out: feed, then greet the one you know and the one you don't */
const S_Answer: React.FC<{ t: number }> = ({ t }) => {
  const kh = wt(2, "khana"), sl = wt(2, "salam"), p1 = wt(2, "pehchante"), na = wt(2, "nahin"), p2 = wt(2, "pehchante", 1);
  if (t < sl - 0.25) {
    const give = k(t, kh - 0.3, kh + 0.6);
    return (
      <g>
        <NightBg t={t} id="14k" warm={1} />
        <rect y={1560} width={W} height={360} fill="#3a2416" />
        <g transform="translate(290 1850) scale(0.72)"><Seeker uid="m14b" t={t} look={MAN} blink={blinkAt(t, 2)} smile={1} gazeX={0.9} rArm={[-30, 100]} lArm={[-6, 8]} /></g>
        <g transform="translate(790 1850) scale(0.72)"><Seeker uid="o14b" t={t} look={OLD} blink={blinkAt(t, 3)} smile={0.2 + 0.8 * give} gazeX={-0.9} lArm={[-30, 100]} rArm={[-6, 8]} /></g>
        <Daal x={interp(give, [0, 1], [390, 690])} y={1470} s={0.55} t={t} />
        <Txt x={540} y={820} s={pop(t, kh - 0.3)} txt="KHANA KHILAO" w={620} />
      </g>
    );
  }
  const known = t < na - 0.2;
  const greet = k(t, sl - 0.1, sl + 0.3);
  return (
    <g>
      <NightBg t={t} id="14s" />
      <Town t={t} y={1360} />
      <rect y={1580} width={W} height={340} fill="#24170f" />
      <g transform="translate(300 1870) scale(0.72)"><Seeker uid="m14c" t={t} look={MAN} blink={blinkAt(t, 4)} smile={1} gazeX={0.9} rArm={[-6, 8]} lArm={greet > 0.5 ? [-150, -30 + 16 * Math.sin(t * 9)] : [-6, 8]} /></g>
      <g transform="translate(780 1870) scale(0.72)"><Seeker uid={known ? "f14c" : "y14c"} t={t} look={known ? OLD : YOUNG} blink={blinkAt(t, 5)} smile={1} gazeX={-0.9} rArm={greet > 0.5 ? [-150, -30 + 16 * Math.sin(t * 9 + 1)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Txt x={540} y={820} s={known ? pop(t, sl - 0.2) : 0} txt="SALAM KARO" w={520} c="#8fe0b0" />
      <Txt x={540} y={975} s={known ? pop(t, p1 - 0.2) : 0} txt="JAANE PEHCHANE KO" w={740} />
      <Txt x={540} y={820} s={known ? 0 : pop(t, na - 0.2)} txt="AUR ANJAAN KO BHI" w={740} />
      <Sparkles t={t} at={p2} cx={540} cy={1250} n={14} c={GOLD} />
    </g>
  );
};
/* S3: a hungry stomach filled; a dua of peace for everyone */
const S_Yaani: React.FC<{ t: number }> = ({ t }) => {
  const bh = wt(3, "bhooke"), bh2 = wt(3, "bharo"), sm = wt(3, "salamti"), du = wt(3, "dua");
  if (t < wt(3, "aur") - 0.15) {
    const full = k(t, bh2 - 0.2, bh2 + 0.4);
    return (
      <g>
        <Room t={t} id="3" />
        <g transform="translate(540 1680) scale(0.82)"><Seeker uid="y14d" t={t} look={YOUNG} blink={blinkAt(t, 6)} smile={full} brow={full > 0.5 ? 0.5 : -0.6} gazeY={0.8} rArm={[-10, 110]} lArm={[-10, 110]} mouthOpen={full > 0.5 ? 0.1 + 0.1 * Math.sin(t * 10) : 0} /></g>
        <rect x={130} y={1420} width={820} height={44} rx={16} fill="#8a5a2a" /><rect x={170} y={1460} width={40} height={360} fill="#6e452c" /><rect x={870} y={1460} width={40} height={360} fill="#6e452c" />
        <Daal x={540} y={1390} s={0.9 * pop(t, bh - 0.2)} t={t} />
        <Txt x={540} y={620} s={pop(t, bh - 0.2)} txt="BHOOKE KA PET BHARO" w={820} />
        <Sparkles t={t} at={bh2} cx={540} cy={620} n={14} c={GOLD} />
      </g>
    );
  }
  return (
    <g>
      <NightBg t={t} id="14d" warm={1} />
      <Crescent x={780} y={640} s={0.8} id="14d" />
      <Town t={t} y={1340} />
      <rect y={1540} width={W} height={380} fill="#24170f" />
      {[{ x: 200, l: MAN }, { x: 540, l: OLD }, { x: 880, l: YOUNG }].map((p, i) => <g key={i} transform={`translate(${p.x} 1860) scale(0.55)`}><Seeker uid={`d14d${i}`} t={t + i * 0.3} look={p.l} blink={blinkAt(t, 7 + i)} smile={1} rArm={[-20, 140]} lArm={[-20, 140]} /></g>)}
      <Txt x={540} y={850} s={pop(t, sm - 0.2)} txt="AS-SALAMU ALAIKUM" w={760} c="#8fe0b0" />
      {Array.from({ length: 9 }, (_, i) => { const r = rn(i + 31), d = ((t * 0.45 + r()) % 1); return <Heart key={i} x={120 + r() * 840} y={1300 - d * 500} s={0.5 + r() * 0.5} o={0.6 * (1 - d) * k(t, du - 0.3, du)} c={GOLD} />; })}
    </g>
  );
};
/* S4b: the big deg of the langar (objects and ordinary people only) */
const S_Deg: React.FC<{ t: number }> = ({ t }) => {
  const lg = wt(4, "langar"), ms = wt(4, "mashhoor");
  return (
    <g>
      <NightBg t={t} id="14g" warm={1} />
      <rect y={1540} width={W} height={380} fill="#3a2416" />
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${470 + i * 70} 1590) scale(${1 + 0.25 * Math.sin(t * 12 + i * 2)})`} d="M 0 -120 C 50 -50 40 0 0 0 C -40 0 -50 -50 0 -120 Z" fill={i === 1 ? "#ffd23f" : "#ff7a3d"} />)}
      <path d="M 270 1090 Q 250 1500 540 1500 Q 830 1500 810 1090 Z" fill="#8a6420" stroke="#5d4310" strokeWidth={14} />
      <ellipse cx={540} cy={1090} rx={300} ry={56} fill="#b88a2e" stroke="#5d4310" strokeWidth={12} />
      <ellipse cx={540} cy={1090} rx={250} ry={38} fill="#f6e3b0" />
      <Steam x={540} y={1030} t={t} s={2} />
      <g transform="translate(150 1870) scale(0.55)"><Seeker uid="m14g" t={t} look={MAN} blink={blinkAt(t, 8)} smile={1} gazeX={0.8} rArm={[-40 + 14 * Math.sin(t * 5), 90]} lArm={[-6, 8]} /></g>
      <g transform="translate(930 1870) scale(0.55)"><Seeker uid="y14g" t={t} look={YOUNG} blink={blinkAt(t, 9)} smile={1} gazeX={-0.8} lArm={[-20, 130]} rArm={[-20, 130]} /></g>
      <Txt x={540} y={720} s={pop(t, lg - 0.3)} txt="AASTANE KA LANGAR" w={760} />
      <Sparkles t={t} at={ms} cx={540} cy={900} n={16} c={GOLD} />
    </g>
  );
};
/* S5: pack a box of food and carry it to someone in need */
const S_Feed: React.FC<{ t: number }> = ({ t }) => {
  const yd = wt(5, "yaad"), hf = wt(5, "hafte"), km = wt(5, "khana"), kh = wt(5, "khilayein");
  const walk = k(t, yd, km), give = k(t, km, kh + 0.3);
  const x = interp(walk, [0, 1], [180, 360]);
  return (
    <g>
      <NightBg t={t} id="14f" warm={1} />
      <rect x={600} y={820} width={420} height={760} fill="#4a3526" />
      <rect x={660} y={880} width={300} height={700} rx={10} fill="#ffcf7a" opacity={0.85} />
      <rect y={1570} width={W} height={350} fill="#24170f" />
      <g transform="translate(810 1700) scale(0.72)"><Seeker uid="o14f" t={t} look={OLD} blink={blinkAt(t, 10)} smile={0.2 + 0.8 * give} gazeX={-0.9} lArm={give > 0.3 ? [-30, 100] : [-6, 8]} rArm={[-6, 8]} /></g>
      <g transform={`translate(${x} ${1860 - (walk < 1 ? 10 * Math.abs(Math.sin(t * 6)) : 0)}) scale(0.75)`}><Seeker uid="m14f" t={t} look={MAN} blink={blinkAt(t, 11)} smile={1} gazeX={0.8} rArm={[-30, 100]} lArm={[-6, 8]} /></g>
      <g transform={`translate(${interp(give, [0, 1], [x + 110, 700])} 1470)`}><rect x={-80} y={-60} width={160} height={120} rx={16} fill="#d9a35f" stroke="#8a5a2a" strokeWidth={8} /><rect x={-80} y={-60} width={160} height={30} fill="#8a5a2a" /><Steam x={0} y={-75} t={t} s={0.6} /></g>
      <Txt x={540} y={520} s={pop(t, hf - 0.2)} txt="IS HAFTE" w={420} />
      <Txt x={540} y={660} s={pop(t, km - 0.2)} txt="EK ZAROORATMAND" w={720} />
      <Sparkles t={t} at={kh} cx={700} cy={1200} n={16} c={GOLD} />
    </g>
  );
};
/* S6: one plate of daal roti is plenty */
const S_Plate: React.FC<{ t: number }> = ({ t }) => {
  const bd = wt(6, "badi"), zr = wt(6, "zaroori"), pl = wt(6, "plate"), bh = wt(6, "bahut");
  const x = k(t, zr, zr + 0.4);
  return (
    <g>
      <Room t={t} id="6" />
      {t < pl - 0.25 ? <g transform={`translate(540 1150) scale(${pop(t, bd - 0.2)})`}>
        {[[-260, -40], [0, -120], [260, -40], [-130, 130], [130, 130]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b}) scale(0.55)`}><Daal x={0} y={0} t={t} /></g>)}
        {x > 0 && <path d={`M -330 -230 L ${-330 + 660 * x} ${-230 + 470 * x}`} stroke="#e5383b" strokeWidth={36} strokeLinecap="round" />}
      </g> : <g>
        <Glow id="pl14" cx={540} cy={1200} r={700} c="#ffd88a" o={0.5} />
        <rect y={1350} width={W} height={570} fill="#6e452c" />
        <Daal x={540} y={1300} s={1.9 * pop(t, pl - 0.2)} t={t} />
      </g>}
      <Txt x={540} y={620} s={t < pl - 0.25 ? pop(t, bd - 0.1) : 0} txt="BADI DAWAT?" w={560} c="#ff9a8a" />
      <Txt x={540} y={620} s={pop(t, pl - 0.15)} txt="EK PLATE DAAL ROTI" w={760} />
      <Txt x={540} y={770} s={pop(t, bh - 0.1)} txt="BHI BAHUT HAI" w={580} c="#8fe0b0" />
      <Sparkles t={t} at={bh} cx={540} cy={1200} n={16} c={GOLD} />
    </g>
  );
};
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start, kl = wt(7, "khilayenge"), cm = wt(7, "comment"), bh = wt(7, "bhejein");
  const txt = "Main khana khilaunga...";
  return (
    <g>
      <NightBg t={t} id="14z" />
      <Crescent x={540} y={520} s={0.6} id="14z" />
      <g transform={`translate(540 1000) scale(${pop(t, a + 0.15)})`}>
        <rect x={-400} y={-200} width={800} height={360} rx={44} fill="#fbf3e2" stroke={GOLD} strokeWidth={8} />
        <text y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#4a3020">AAP KISE KHILAYENGE?</text>
        <rect x={-340} y={-60} width={680} height={130} rx={60} fill="#fff" stroke="#c9b48a" strokeWidth={5} />
        <text x={-300} y={22} fontFamily={FONT} fontWeight={700} fontSize={48} fill="#2a1a10">{txt.slice(0, Math.floor(k(t, kl, cm + 0.8) * txt.length))}{Math.sin(t * 8) > 0 ? "|" : ""}</text>
      </g>
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, bh - 0.8 + i * 0.25, bh - 0.5 + i * 0.25); const x = 140 + i * 200, y = 1500 - (i % 2) * 90; return <g key={i} transform={`translate(${x} ${y})`}><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i)} /><Glow id={`sl14${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      {Array.from({ length: 6 }, (_, i) => { const r = rn(i + 613), d = ((t * 0.4 + r()) % 1); return <Heart key={i} x={200 + r() * 680} y={1550 - d * 500} s={0.5 + r() * 0.4} o={0.5 * (1 - d)} c={GOLD} />; })}
    </g>
  );
};
export const SadqahAnim1214: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const deg = wt(4, "langar") - 0.7;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode; photo?: string; pos?: string }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hook t={t} /> },
    { a: b(0), b: b(1), r: (t) => <DomeLight t={t} />, photo: "d1214/dome_s.jpg" },
    { a: b(1), b: b(2), r: (t) => <S_Answer t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Yaani t={t} /> },
    { a: b(3), b: deg, r: () => null, photo: "d1214/ajmer.jpg" },
    { a: deg, b: b(4), r: (t) => <S_Deg t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Feed t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Plate t={t} /> },
    { a: b(6), b: SADQAH1214_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1214_DUR - 0.7, SADQAH1214_DUR], [0, 1]));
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
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={38}>Abdullah bin Amr (Radi Allahu Anhuma)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.7} b={b(1)} top={420} bg={GOLD} fg="#1d1420" size={44}>Sahih al-Bukhari 12</Card>
      <ArCard t={t} a={L(2).start + 0.15} b={b(2) - 0.15} top={220} fs={46} ar="تُطْعِمُ الطَّعَامَ، وَتَقْرَأُ السَّلاَمَ عَلَى مَنْ عَرَفْتَ وَمَنْ لَمْ تَعْرِفْ" ro={"\"Khana khilao, aur salam karo jise tum pehchante ho aur jise nahin pehchante.\""} ref_="SAHIH AL-BUKHARI 12" />
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={deg - 0.1} top={260} bg={GOLD} fg="#1d1420" size={48}>6 Rajab · Urs Mubarak</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.8} b={deg - 0.1} top={1330} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={38}>Khwaja Gharib Nawaz (Rahmatullahi Alaih)<br />Ajmer Sharif</Card>
      <Card font={FONT} t={t} a={L(7).start + 0.3} b={SADQAH1214_DUR} top={260} bg={GOLD} fg="#1d1420" size={44}>Comment karein · kisi apne ko bhejein</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.88)" size={52} top={1640} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1214sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
