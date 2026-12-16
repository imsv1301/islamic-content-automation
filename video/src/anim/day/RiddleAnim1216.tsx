import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1216riddle-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, W, H } from "./AnimKit";
import { Label } from "./RiddleAnim1124";
import { Tag } from "./RiddleAnim1201";
import { P1, P2, P3, labY } from "./RiddleAnim1203";

/* Solve by Sunrise · 16 Dec 2026 · Riddle #31 solution (his son) + Riddle #32 "how many times can you take away five
   from twenty five?" (answer next video; nothing on screen may count it out). Ordinary people with faces, Person 1/2/3. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1216_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";
const SON: Look = { kid: true, beard: false, cap: null, top: "#2f7fd1", topD: "#2564a8", pants: "#2c3446", shawl: false, hair: "#2a1d14" };

const Attic: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="at32" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#120d18" /><stop offset="100%" stopColor="#3b2418" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#at32)" />
    <path d="M -40 560 L 540 150 L 1120 560" stroke="#5a3a22" strokeWidth={46} fill="none" />
    <g transform={`translate(150 0) rotate(${3 * Math.sin(t * 1.4)} 0 200)`}><line x1={0} y1={200} x2={0} y2={430} stroke="#2a1a10" strokeWidth={6} /><path d="M -60 430 L 60 430 L 36 484 L -36 484 Z" fill="#8a5a2a" /><circle cy={496} r={18} fill="#ffe2a0" /><Glow id="atl32" cx={0} cy={500} r={560} c={AMB} o={0.45 + 0.04 * Math.sin(t * 11)} /></g>
    <rect y={1520} width={W} height={400} fill="#2a1a10" />{[1600, 1700, 1800].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#1b100a" strokeWidth={8} />)}
  </g>
);
/* the old photo: a "?" until the reveal, then the man in it: an ordinary child */
const Photo: React.FC<{ x: number; y: number; s?: number; r?: number; t: number; reveal?: number }> = ({ x, y, s = 1, r = 0, t, reveal = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-200} y={-250} width={400} height={500} rx={24} fill="#a8762f" stroke="#e8c06a" strokeWidth={14} />
    <rect x={-158} y={-208} width={316} height={416} fill="#d9c7a3" />
    <clipPath id="ph32"><rect x={-158} y={-208} width={316} height={416} /></clipPath>
    {reveal <= 0 ? <text y={80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={230 + 8 * Math.sin(t * 3)} fill="#8d7a5c">?</text> :
      <g clipPath="url(#ph32)" opacity={reveal}><g transform="translate(0 470) scale(0.68)"><Seeker uid="son32" t={t} look={SON} blink={blinkAt(t, 9)} smile={1} /></g></g>}
  </g>
);
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number }> = ({ x1, y1, x2, y2, p }) => p <= 0 ? null : (
  <g stroke={AMB} strokeWidth={16} strokeLinecap="round" fill="none"><line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} />{p > 0.95 && <path d={`M ${x2 - 45} ${y2 - 35} L ${x2} ${y2} L ${x2 - 45} ${y2 + 35}`} />}</g>
);
/* S0 recap */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const br = wt(0, "brothers"), si = wt(0, "sisters"), fa = wt(0, "father"), ow = wt(0, "own"), who = wt(0, "who");
  return (
    <g>
      <Attic t={t} />
      <g transform="translate(320 1850) scale(0.72)"><Seeker uid="r16a" t={t} look={P1} blink={blinkAt(t, 1)} smile={0.3} brow={0.7} gazeX={0.8} gazeY={-0.2} rArm={[-10, 110]} lArm={[-6, 8]} /></g>
      <Label x={320} y={labY(1850, 0.72)} n={1} o={0.95} />
      <Photo t={t} x={770} y={1330} s={0.75} r={4 * Math.sin(t * 1.4)} />
      <Tag x={540} y={420} s={pop(t, br - 0.2)} txt="NO BROTHERS" w={620} />
      <Tag x={540} y={535} s={pop(t, si - 0.2)} txt="NO SISTERS" w={620} />
      <Tag x={540} y={665} s={pop(t, fa - 0.2)} txt="THAT MAN'S FATHER" w={720} c="#f4efe2" fg="#3a2416" />
      <Tag x={540} y={780} s={pop(t, ow - 0.3)} txt="= MY FATHER'S SON" w={720} c="#f4efe2" fg="#3a2416" />
      <Tag x={540} y={905} s={pop(t, who - 0.1)} txt="WHO IS HE?" w={460} />
    </g>
  );
};
/* S1 reveal */
const S_Answer: React.FC<{ t: number }> = ({ t }) => {
  const a = L(1).start, so = wt(1, "son");
  return (
    <g>
      <Attic t={t} />
      <Photo t={t} x={540} y={1110} s={1.3 * pop(t, a - 0.2, 0.5)} r={-3} reveal={k(t, a, so)} />
      <Sparkles t={t} at={so} cx={540} cy={1050} n={20} c={AMB} />
      <g transform={`translate(540 560) scale(${pop(t, so - 0.15, 0.45)}) rotate(-5)`}><rect x={-350} y={-110} width={700} height={210} rx={44} fill="#2ec27e" stroke="#fff" strokeWidth={10} /><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill="#fff">HIS SON!</text></g>
    </g>
  );
};
/* S2 why: my father's son = me, so I am that man's father */
const S_Why: React.FC<{ t: number }> = ({ t }) => {
  const nb = wt(2, "brothers"), me = wt(2, "me"), am = wt(2, "am"), my = wt(2, "my", 1), son = wt(2, "son", 1);
  return (
    <g>
      <Attic t={t} />
      <Tag x={540} y={380} s={pop(t, nb - 0.2)} txt="MY FATHER'S SON" w={660} c="#f4efe2" fg="#3a2416" />
      <Tag x={540} y={495} s={pop(t, me - 0.2)} txt="= ME" w={300} />
      <Tag x={540} y={625} s={pop(t, am - 0.2)} txt="I AM HIS FATHER" w={620} />
      <g transform="translate(270 1850) scale(0.72)"><Seeker uid="r16b" t={t} look={P1} blink={blinkAt(t, 2)} smile={0.8} gazeX={0.8} brow={0.5} rArm={t > me - 0.2 && t < am + 0.5 ? [40, 115] : [-30, 60]} lArm={[-6, 8]} mouthOpen={0.12 + 0.1 * Math.sin(t * 12)} /></g>
      <Label x={270} y={labY(1850, 0.72)} n={1} o={0.95} />
      <g transform={`translate(830 1850) scale(${0.78 * pop(t, am, 0.5)})`}><Seeker uid="r16s" t={t} look={SON} blink={blinkAt(t, 3)} smile={1} gazeX={-0.8} rArm={t > son ? [-150, -20 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Arrow x1={420} y1={1350} x2={660} y2={1350} p={k(t, am, my + 0.2)} />
      <Tag x={830} y={1050} s={pop(t, son - 0.2)} txt="MY SON" w={330} c="#2ec27e" fg="#fff" />
      <Sparkles t={t} at={son} cx={830} cy={1300} n={14} c={AMB} />
    </g>
  );
};
/* classroom at night with a chalkboard */
const Board: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => (
  <g>
    <defs><linearGradient id="cl32" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0f1430" /><stop offset="100%" stopColor="#3a2a1c" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#cl32)" />
    <rect x={70} y={620} width={940} height={640} rx={26} fill="#8a5a2a" />
    <rect x={100} y={650} width={880} height={580} rx={10} fill="#1f4a3a" />
    <rect x={220} y={1248} width={180} height={26} rx={8} fill="#f4efe2" opacity={0.9} />
    <rect y={1520} width={W} height={400} fill="#2a1a10" />
    <g transform={`translate(960 0) rotate(${2.5 * Math.sin(t * 1.2)} 0 100)`}><line x1={0} y1={100} x2={0} y2={300} stroke="#2a1a10" strokeWidth={6} /><path d="M -55 300 L 55 300 L 32 355 L -32 355 Z" fill="#8a5a2a" /><Glow id="cll32" cx={0} cy={365} r={480} c={AMB} o={0.45} /></g>
    {children}
  </g>
);
const Chalk: React.FC<{ x: number; y: number; txt: string; fs: number; p?: number; c?: string }> = ({ x, y, txt, fs, p = 1, c = "#f4efe2" }) => p <= 0 ? null : (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={c} opacity={p}>{txt}</text>
);
const S_Title: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start;
  return (
    <Board t={t}>
      <g transform={`translate(540 940) scale(${pop(t, a + 0.1, 0.5)})`}>
        <Chalk x={0} y={-80} txt="NEW PUZZLE" fs={72} /><Chalk x={0} y={140} txt="#32" fs={220} c={AMB} />
      </g>
      <Sparkles t={t} at={a + 0.4} cx={540} cy={950} n={16} c={AMB} />
    </Board>
  );
};
const S_Write: React.FC<{ t: number }> = ({ t }) => {
  const wr = wt(4, "writes"), tw = wt(4, "twenty"), fv = wt(4, "five");
  const p = k(t, tw - 0.1, fv + 0.4);
  return (
    <Board t={t}>
      <clipPath id="w32"><rect x={200} y={700} width={680 * p} height={460} /></clipPath>
      <g clipPath="url(#w32)"><Chalk x={540} y={1070} txt="25" fs={380} /></g>
      <g transform="translate(230 1870) scale(0.75)"><Seeker uid="r16w" t={t} look={P1} blink={blinkAt(t, 4)} smile={0.6} brow={0.4} gazeX={0.8} gazeY={-0.7} rArm={t > wr - 0.2 ? [-100 + 14 * Math.sin(t * 8) * (t < fv + 0.4 ? 1 : 0), -15] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={230} y={labY(1870, 0.75)} n={1} o={0.95} />
    </Board>
  );
};
const S_Ask: React.FC<{ t: number }> = ({ t }) => {
  const how = wt(5, "how"), tk = wt(5, "take"), fr = wt(5, "from");
  return (
    <Board t={t}>
      <Chalk x={540} y={900} txt="25" fs={200} />
      <Chalk x={540} y={1110} txt="− 5" fs={180} p={pop(t, tk - 0.2)} c={AMB} />
      <Chalk x={820} y={760} txt="?" fs={140 + 10 * Math.sin(t * 6)} p={pop(t, how - 0.2)} />
      <Chalk x={260} y={760} txt="?" fs={140 - 10 * Math.sin(t * 6)} p={pop(t, fr - 0.2)} />
      <g transform="translate(540 1900) scale(0.66)"><Seeker uid="r16q" t={t} look={P1} blink={blinkAt(t, 5)} smile={0.7} brow={0.8} mouthOpen={0.12 + 0.1 * Math.sin(t * 12)} rArm={[-70, 50 + 10 * Math.sin(t * 6)]} lArm={[-6, 8]} /></g>
    </Board>
  );
};
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const fv = wt(6, "five"), no = wt(6, "no"), wa = wt(6, "way");
  return (
    <Board t={t}>
      <Chalk x={540} y={900} txt="25" fs={200} /><Chalk x={540} y={1110} txt="− 5" fs={180} c={AMB} />
      <g transform="translate(210 1870) scale(0.68)"><Seeker uid="r16d" t={t} look={P2} blink={blinkAt(t, 6)} smile={0.8} brow={0.6} wide={0.3} gazeX={0.6} mouthOpen={t > fv - 0.8 && t < fv + 0.6 ? 0.25 + 0.15 * Math.sin(t * 14) : 0} rArm={t > fv - 0.6 ? [-70, 40 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={210} y={labY(1870, 0.68)} n={2} o={0.9} />
      <g transform="translate(870 1870) scale(0.68)"><Seeker uid="r16e" t={t} look={P3} blink={blinkAt(t, 7)} smile={0.2} brow={-0.5} gazeX={-0.6} mouthOpen={t > no - 0.2 && t < wa + 0.6 ? 0.35 : 0} lArm={t > no - 0.3 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={870} y={labY(1870, 0.68)} n={3} o={0.9} />
      {pop(t, fv - 0.5) > 0 && <g transform={`translate(330 440) scale(${pop(t, fv - 0.5)})`}><rect x={-270} y={-90} width={540} height={170} rx={50} fill="#fff" /><path d="M -130 80 L -170 150 L -80 80 Z" fill="#fff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={62} fill="#0b1026">FIVE TIMES!</text></g>}
      {pop(t, no - 0.1) > 0 && <g transform={`translate(750 520) scale(${pop(t, no - 0.1)})`}><rect x={-220} y={-80} width={440} height={160} rx={50} fill="#7aa2ff" /><path d="M 60 70 L 110 140 L 130 70 Z" fill="#7aa2ff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#fff">NO WAY!</text></g>}
    </Board>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => (
  <Board t={t}>
    <Chalk x={vote ? 690 : 540} y={vote ? 1010 : 920} txt="25" fs={vote ? 190 : 210} />
    <Chalk x={vote ? 690 : 540} y={vote ? 1190 : 1130} txt="− 5 ?" fs={vote ? 150 : 170} c={AMB} />
    <g transform={`translate(${vote ? 200 : 300} 1880) scale(${vote ? 0.55 : 0.8})`}><Seeker uid={vote ? "r16v" : "r16u"} t={t} look={P1} blink={blinkAt(t, 8)} smile={0.5} brow={0.8} gazeX={0.6} gazeY={-0.4} rArm={[20, 140]} lArm={[-6, 8]} tilt={5 * Math.sin(t * 2)} /></g>
  </Board>
);
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start, p = pop(t, a, 0.45);
  if (t < a || t > L(8).start - 0.1) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 240, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.94)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "30px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 60, fontWeight: 900, lineHeight: 1.15, marginTop: 10 }}>HOW MANY TIMES CAN YOU TAKE 5 FROM 25?</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(8).start;
  if (t < a - 0.1) return null;
  const opts = ["5 times", "Only once", "25 times"];
  return <div style={{ position: "absolute", left: 90, right: 90, top: 190, fontFamily: FONT, textAlign: "center" }}>
    <div style={{ color: "#fff", fontSize: 56, fontWeight: 900, marginBottom: 6, opacity: pop(t, a), textShadow: "0 4px 16px #000" }}>COMMENT <span style={{ color: AMB }}>1 · 2 · 3</span></div>
    {opts.map((o, i) => { const p = pop(t, a + 0.25 + i * 0.25); return <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, background: "rgba(11,16,38,0.95)", border: `4px solid ${AMB}`, borderRadius: 30, padding: "10px 30px", margin: "10px 0", transform: `translateX(${(1 - p) * 600}px)`, opacity: p }}>
      <div style={{ width: 70, height: 70, borderRadius: 40, background: AMB, color: "#0b1026", fontSize: 44, fontWeight: 900, lineHeight: "70px" }}>{i + 1}</div>
      <div style={{ color: "#fff", fontSize: 54, fontWeight: 800 }}>{o}</div></div>; })}
  </div>;
};
const HUD: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", top: 100, left: 0, right: 0, textAlign: "center", fontFamily: FONT }}>
    <span style={{ background: "rgba(11,16,38,0.85)", color: AMB, border: `3px solid ${AMB}`, borderRadius: 40, padding: "12px 28px", fontWeight: 800, fontSize: 32, letterSpacing: "0.08em" }}>
      {t < L(3).start - 0.1 ? "RIDDLE #31 · THE ANSWER" : `DAY 32 · 9:${String(15 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE CLASSROOM · RIDDLE #32`}</span>
  </div>
);
export const RiddleAnim1216: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Answer t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Why t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Write t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Ask t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Argue t={t} /> },
    { a: b(6), b: b(7), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(7), b: RIDDLE1216_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1216_DUR - 0.6, RIDDLE1216_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1.032 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.3} b={wt(0, "brothers") - 0.3} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.9)" size={54} top={1590} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1216riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
