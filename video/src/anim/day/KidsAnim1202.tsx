import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1202kids-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, Hand, W, H, rn } from "./AnimKit";

/* Islam for Little Ones · 2 Dec 2026 "Be a giving hand!" (Sahih al-Bukhari 1429, Hazrat Abdullah bin Umar Radi Allahu
   Anhuma: "The upper hand is better than the lower hand. The upper hand is the one that gives (spends), the lower is the
   one that asks."). Cast: ordinary kids + Mum, with faces. When he ﷺ is mentioned: the REAL Green Dome photo only
   (Pixabay 198164, frame d1110/dome_a1). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1202_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";
const KID: Look = { kid: true, beard: false, cap: "#ffffff", top: "#2ec4b6", topD: "#22a094", pants: "#2b3a67", shawl: false, hair: "#24170f" };
const SIS: Look = { kid: true, beard: false, cap: null, hijab: "#ff6fa8", top: "#ffd23f", topD: "#e0b520", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const MUM: Look = { beard: false, cap: null, hijab: "#7b61ff", top: "#cdb4ff", topD: "#b39af0", shawl: false, long: true, skin: ["#e6bd98", "#cf9d76", "#ad7b55"] };
const SKIN = "#d9a982";

/* right hand of a kid rig in scene coords: rig at (x,y) scale s, rArm = [shoulder, elbow] */
const kidHandR = (x: number, y: number, s: number, a: [number, number]) => {
  const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180;
  const hx = 136 - 195 * Math.sin(A) - 176 * Math.sin(E), hy = -645 + 195 * Math.cos(A) + 176 * Math.cos(E);
  return { x: x + s * 1.04 * hx, y: y + s * 0.78 * hy };
};
const Bubble: React.FC<{ x: number; y: number; s: number; txt: string; c?: string; w?: number }> = ({ x, y, s, txt, c = "#ff7a00", w = 460 }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-62} width={w} height={116} rx={56} fill={c} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill="#fff">{txt}</text></g>
);
const Coin: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle r={34} fill="#ffc83d" stroke="#d99a00" strokeWidth={6} /><circle r={20} fill="none" stroke="#d99a00" strokeWidth={4} /></g>
);
const Cookie: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle r={44} fill="#d9a05b" stroke="#b07a3a" strokeWidth={5} />{[[-15, -12], [14, -6], [-4, 16], [18, 18], [-20, 10]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={6} fill="#5a3418" />)}</g>
);
const CharityBox: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.06 * glow)})`}>
    <rect x={-110} y={-170} width={220} height={170} rx={18} fill="#2e7d5b" stroke="#1f5c42" strokeWidth={6} />
    <rect x={-50} y={-176} width={100} height={14} rx={7} fill="#123d2b" />
    <Heart x={0} y={-80} s={1.2} o={1} c="#ffd23f" />
    <text y={-20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#fff">SADAQAH</text>
  </g>
);
/* toy car + teddy */
const Car: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-70} y={-50} width={140} height={44} rx={14} fill="#e63946" /><path d="M -40 -50 L -24 -82 L 30 -82 L 46 -50 Z" fill="#ff6b6b" /><rect x={-14} y={-76} width={34} height={24} rx={4} fill="#bde0fe" /><circle cx={-40} cy={-4} r={18} fill="#2b2d42" /><circle cx={40} cy={-4} r={18} fill="#2b2d42" /></g>
);
const Teddy: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={-34} cy={-120} r={18} fill="#b5763a" /><circle cx={34} cy={-120} r={18} fill="#b5763a" /><circle cy={-96} r={44} fill="#c98a4a" /><ellipse cy={-30} rx={52} ry={50} fill="#c98a4a" /><circle cx={-14} cy={-102} r={6} fill="#2b1a10" /><circle cx={14} cy={-102} r={6} fill="#2b1a10" /><ellipse cy={-86} rx={14} ry={10} fill="#e8c49a" /><circle cy={-88} r={4} fill="#2b1a10" /></g>
);
/* cosy living room */
const Room: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#fff1d6" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 200} y={0} width={100} height={1500} fill="#ffe7bf" opacity={0.5} />)}
    <rect x={640} y={330} width={330} height={400} rx={30} fill="#9ad8ff" stroke="#e0a860" strokeWidth={14} />
    <line x1={805} y1={330} x2={805} y2={730} stroke="#e0a860" strokeWidth={10} />
    <circle cx={720} cy={430} r={34 + 3 * Math.sin(t * 2)} fill="#ffd23f" />
    <rect y={1500} width={W} height={420} fill="#e9b97a" />
    <rect x={60} y={1540} width={960} height={70} rx={35} fill="#ff9f68" opacity={0.6} />
  </g>
);
const Sky: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <defs><linearGradient id={`sk${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8ecae6" /><stop offset="100%" stopColor="#fff6e8" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#sk${id})`} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((t * (20 + i * 8) + i * 400) % 1400) - 200} ${240 + i * 170})`} opacity={0.9}><ellipse rx={110} ry={40} fill="#fff" /><ellipse cx={60} cy={-20} rx={70} ry={40} fill="#fff" /><ellipse cx={-50} cy={-14} rx={60} ry={34} fill="#fff" /></g>)}
  </g>
);

/* L0: the kid shows two big hands: the upper one GIVES (a coin falls), the lower one TAKES; WHICH ONE IS BETTER? */
const S_Hands: React.FC<{ t: number }> = ({ t }) => {
  const gi = wt(0, "gives"), ta = wt(0, "takes"), be = wt(0, "better");
  const drop = k(t, gi + 0.2, gi + 0.9);
  return (
    <g>
      <Sky t={t} id="0" />
      <rect y={1560} width={W} height={360} fill="#8fd18a" />
      <g transform="translate(250 1880) scale(0.95)"><Seeker uid="k02a" t={t} look={KID} blink={blinkAt(t, 1)} smile={0.8} wide={0.2} gazeX={0.6} gazeY={-0.3} rArm={[-120, -20 + 8 * Math.sin(t * 4)]} lArm={[-6, 8]} tilt={4 * Math.sin(t * 2)} /></g>
      <g opacity={pop(t, gi - 0.2)}><Hand x={700} y={560} s={1.25 * pop(t, gi - 0.2)} r={180} skin={SKIN} curl={0.25} /></g>
      <g opacity={pop(t, ta - 0.2)}><Hand x={700} y={1240} s={1.25 * pop(t, ta - 0.2)} r={0} skin={SKIN} curl={0.15} /></g>
      {t > gi && <Coin x={700} y={interp(drop, [0, 1], [780, 1040])} r={t * 200} s={1.2} />}
      <Bubble x={700} y={400} s={pop(t, gi - 0.1)} txt="GIVES" c="#2e7d5b" w={280} />
      <Bubble x={700} y={1430} s={pop(t, ta - 0.1)} txt="TAKES" c="#3a86ff" w={280} />
      {pop(t, be - 0.4) > 0 && <text x={700} y={930} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170 * pop(t, be - 0.4)} fill="#ff7a00" stroke="#fff" strokeWidth={10} paintOrder="stroke">?</text>}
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
/* L2: "the upper hand is the hand that gives": the upper hand rises with a crown of stars beside it, hearts pour down to the lower */
const S_Upper: React.FC<{ t: number }> = ({ t }) => {
  const up = wt(2, "upper"), gi = wt(2, "gives");
  const lift = k(t, up - 0.2, up + 0.4);
  return (
    <g>
      <rect width={W} height={H} fill="#fff6e8" />
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 330); return <g key={i} transform={`translate(${r() * W} ${((r() * H - t * 40) % H + H) % H}) scale(${0.4 + r() * 0.3})`} opacity={0.25}><Heart x={0} y={0} s={1} o={1} c="#2ec4b6" /></g>; })}
      <Hand x={540} y={interp(lift, [0, 1], [820, 700])} s={1.5} r={180} skin={SKIN} curl={0.2} />
      <Hand x={540} y={1360} s={1.3} r={0} skin={SKIN} curl={0.15} />
      {t > gi && Array.from({ length: 6 }, (_, i) => { const d = ((t - gi) * 0.9 + i / 6) % 1; return <Heart key={i} x={500 + (i % 3) * 40} y={interp(d, [0, 1], [800, 1120])} s={0.9} o={1 - d * 0.6} c="#ff5a7a" />; })}
      <path d="M 860 1240 L 860 700" stroke="#2e7d5b" strokeWidth={16} strokeLinecap="round" opacity={lift} />
      <path d="M 820 750 L 860 690 L 900 750" stroke="#2e7d5b" strokeWidth={16} fill="none" strokeLinecap="round" opacity={lift} />
      <Bubble x={540} y={500} s={pop(t, up - 0.1) * (t < gi - 0.2 ? 1 : 0)} txt="UPPER HAND" c="#2e7d5b" w={440} />
      {t >= gi - 0.2 && <Bubble x={540} y={500} s={pop(t, gi - 0.2)} txt="= THE GIVING HAND!" c="#2e7d5b" w={640} />}
      <Sparkles t={t} at={gi} cx={540} cy={500} n={14} c="#2e7d5b" />
    </g>
  );
};
/* L3: at home: coin into the charity box ("coin"), a cookie to his sister ("cookie"), toys shared ("toys") */
const S_Give: React.FC<{ t: number }> = ({ t }) => {
  const co = wt(3, "coin"), ck = wt(3, "cookie"), to = wt(3, "toys");
  const phase = t < ck - 0.4 ? 0 : t < to - 0.4 ? 1 : 2;
  const kx = interp(k(t, ck - 0.9, ck - 0.3), [0, 1], [300, 420]), ky = 1820, ks = 0.95;
  const reach: [number, number] = [-55, 20], rest: [number, number] = [-6, 8];
  const ra = phase === 0 ? (t > co - 0.5 && t < co + 0.4 ? reach : rest) : phase === 1 ? (t > ck - 0.3 && t < ck + 0.6 ? reach : rest) : rest;
  const h = kidHandR(kx, ky, ks, reach);
  const coinD = k(t, co - 0.1, co + 0.35);
  const ckD = k(t, ck - 0.1, ck + 0.5);
  const toyD = k(t, to - 0.2, to + 0.5);
  return (
    <g>
      <Room t={t} />
      <rect x={560} y={1300} width={260} height={24} rx={8} fill="#b5653a" /><rect x={580} y={1324} width={20} height={190} fill="#a0522d" /><rect x={780} y={1324} width={20} height={190} fill="#a0522d" />
      <CharityBox x={690} y={1300} s={0.8} glow={t > co + 0.3 ? Math.max(0, Math.sin(t * 6)) : 0} />
      {phase === 0 && t < co + 0.4 && <Coin x={interp(coinD, [0, 1], [h.x, 690])} y={interp(coinD, [0, 1], [h.y - 30, 1150])} s={0.8 * (1 - 0.6 * k(t, co + 0.2, co + 0.4))} />}
      {phase === 0 && t > co + 0.25 && <Sparkles t={t} at={co + 0.25} cx={690} cy={1180} n={10} c="#ffd23f" />}
      <g transform={`translate(${kx} ${ky}) scale(${ks})`}><Seeker uid="k02c" t={t} look={KID} blink={blinkAt(t, 3)} smile={0.8} gazeX={phase === 2 ? 0.2 : 0.6} gazeY={0.1} rArm={ra} lArm={phase === 2 && toyD > 0 ? [-40, 60] : rest} walk={k(t, ck - 0.9, ck - 0.3) > 0 && k(t, ck - 0.9, ck - 0.3) < 1 ? t * 3 : 0} /></g>
      {phase >= 1 && <g transform="translate(860 1860) scale(0.75)"><Seeker uid="s02c" t={t} look={SIS} blink={blinkAt(t, 4)} smile={0.5 + 0.5 * ckD} wide={0.3 * ckD} gazeX={-0.6} lArm={ckD > 0.6 ? [-40, 60] : [-6, 8]} rArm={phase === 2 && toyD > 0 ? [-40, 60] : [-6, 8]} /></g>}
      {phase === 1 && <Cookie x={interp(ckD, [0, 1], [h.x, 760])} y={interp(ckD, [0, 1], [h.y - 20, 1430])} s={0.8} r={t * 40} />}
      {phase === 2 && <><Cookie x={760} y={1430} s={0.7} /><Car x={interp(toyD, [0, 1], [480, 650])} y={1760} s={0.9} /><Teddy x={interp(toyD, [0, 1], [380, 300])} y={1770} s={0.8} /></>}
      {phase === 2 && <Sparkles t={t} at={to} cx={560} cy={1660} n={12} c="#ff7a00" />}
      <Bubble x={540} y={620} s={phase === 0 ? pop(t, co - 0.2) : 0} txt="COIN IN THE BOX!" c="#2e7d5b" w={560} />
      <Bubble x={540} y={620} s={phase === 1 ? pop(t, ck - 0.3) : 0} txt="A COOKIE FOR YOU!" c="#ff7a00" w={600} />
      <Bubble x={540} y={620} s={phase === 2 ? pop(t, to - 0.3) : 0} txt="LET'S SHARE!" c="#3a86ff" w={460} />
    </g>
  );
};
/* L4: happy heart: a big heart beats in front of the kid's chest; ALLAH LOVES IT WHEN WE GIVE */
const S_Heart: React.FC<{ t: number }> = ({ t }) => {
  const ha = wt(4, "happy"), lo = wt(4, "loves");
  const beat = 1 + 0.12 * Math.max(0, Math.sin(t * 8));
  return (
    <g>
      <Sky t={t} id="4" />
      <rect y={1560} width={W} height={360} fill="#8fd18a" />
      {Array.from({ length: 10 }, (_, i) => { const r = rn(i + 440), d = ((t * 0.3 + r()) % 1); return <Heart key={i} x={120 + r() * 840} y={1500 - d * 900} s={0.6 + r() * 0.6} o={0.7 * (1 - d)} c={i % 2 ? "#ff5a7a" : "#ffb703"} />; })}
      <g transform="translate(540 1880) scale(1.05)"><Seeker uid="k02d" t={t} look={KID} blink={blinkAt(t, 5)} smile={1} wide={0.2} closed={t > ha && t < ha + 0.8 ? 0.7 : 0} rArm={[-30, 110]} lArm={[-30, 110]} tilt={3 * Math.sin(t * 2.5)} /></g>
      <Heart x={540} y={1430} s={2.2 * beat * pop(t, ha - 0.3)} o={1} c="#e63946" />
      <Bubble x={540} y={620} s={pop(t, ha - 0.2)} txt="HAPPY HEART!" c="#e63946" w={480} />
      <Bubble x={540} y={790} s={pop(t, lo - 0.2)} txt="ALLAH LOVES GIVING" c="#2e7d5b" w={640} />
      <Sparkles t={t} at={lo} cx={540} cy={790} n={12} c="#2e7d5b" />
    </g>
  );
};
/* L5: goodbye: the kid holds the charity box, Mum and sister wave */
const S_Bye: React.FC<{ t: number }> = ({ t }) => {
  const wave = Math.sin(t * 8) * 18, gr = wt(5, "grownup");
  return (
    <g>
      <Room t={t} />
      <g transform="translate(170 1780) scale(0.95)"><Seeker uid="m02f" t={t} look={MUM} blink={blinkAt(t, 12)} smile={0.9} gazeX={0.6} lArm={[-150, -30 - wave]} rArm={[-6, 8]} /></g>
      <g transform="translate(540 1880) scale(1)"><Seeker uid="k02f" t={t} look={KID} blink={blinkAt(t, 13)} smile={1} wide={0.3} rArm={[-40, 60]} lArm={[-40, 60]} tilt={3 * Math.sin(t * 2)} /></g>
      <CharityBox x={540} y={1470} s={0.75} glow={Math.max(0, Math.sin(t * 5))} />
      <g transform="translate(900 1880) scale(0.9)"><Seeker uid="s02f" t={t} look={SIS} blink={blinkAt(t, 14)} smile={1} rArm={[-150, -30 + wave]} lArm={[-6, 8]} /></g>
      {[0, 1, 2].map((i) => <Heart key={i} x={380 + i * 160} y={640} s={1.4 * pop(t, L(5).start + 0.3 + i * 0.25)} o={1} c={["#e63946", "#ffb703", "#2ec4b6"][i]} />)}
      {pop(t, gr - 0.2) > 0 && <g transform={`translate(540 820) scale(${pop(t, gr - 0.2)})`}><rect x={-320} y={-70} width={640} height={130} rx={60} fill="#fff" stroke="#2e7d5b" strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#2e7d5b">Show your grown-up!</text></g>}
    </g>
  );
};
export const KidsAnim1202: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hands t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Dome t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Upper t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Give t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Heart t={t} /> },
    { a: b(4), b: KIDS1202_DUR + 1, r: (t) => <S_Bye t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1202_DUR - 0.6, KIDS1202_DUR], [0, 1]));
  const domeA = b(0), domeB = b(1);
  const dip = Math.max(0, ...[b(0), b(1)].map((x) => 1 - Math.abs(t - x) / 0.18));
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1110/dome_a1.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2e7d5b", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · GIVING HAND</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Sahih al-Bukhari 1429</Card>
      <Card font={FONT} t={t} a={L(2).start + 0.2} b={b(2)} top={220} bg="#2ec4b6" size={44}>1 · The upper hand gives</Card>
      <Card font={FONT} t={t} a={L(3).start + 0.2} b={b(3)} top={300} bg="#7b61ff" size={44}>2 · Give, give, give!</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.2} b={b(4)} top={300} bg="#ffb703" size={44}>3 · A happy heart</Card>
      <Card font={FONT} t={t} a={L(5).start} b={KIDS1202_DUR} top={300} bg="#ff7a00">Your turn! Be a giving hand</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.92)" size={62} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(2), b(3), b(4)].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1202kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
