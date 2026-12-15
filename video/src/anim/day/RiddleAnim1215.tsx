import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1215riddle-timing.json";
import { Seeker, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, W, H, rn } from "./AnimKit";
import { Label } from "./RiddleAnim1124";
import { Tag } from "./RiddleAnim1201";
import { P1, P2, P3, labY } from "./RiddleAnim1203";
import { Sea, Harbour, Boat } from "./RiddleAnim1214";

/* Solve by Sunrise · 15 Dec 2026 · Riddle #30 solution (five: the boat floats up with the tide) + Riddle #31 "an old
   photo: I have no brothers and no sisters, but the father of the man in this photo is my father's son: who is in the
   photo?" (answer next video). Ordinary people with faces, Person 1/2/3. The photo never shows the man. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const RIDDLE1215_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const AMB = "#ffb547";

/* the boat with person, floating at sea level `lv` */
const Float: React.FC<{ t: number; lv: number; lit: number; uid: string; happy?: number }> = ({ t, lv, lit, uid, happy = 0 }) => (
  <g>
    <Boat t={t} x={540} y={lv} s={0.95} lit={lit} person={<g transform="translate(-200 -200) scale(0.52)"><Seeker uid={uid} t={t} look={P1} blink={blinkAt(t, 2)} smile={0.5 + 0.5 * happy} brow={0.5} gazeX={0.7} gazeY={0.3} rArm={happy ? [-150, -20 + 15 * Math.sin(t * 9)] : [-30, 100]} lArm={[-6, 8]} /></g>} />
    <Sea t={t} level={lv} />
  </g>
);
const Post: React.FC<{ lv: number }> = () => (
  <g><rect x={20} y={900} width={70} height={1040} rx={16} fill="#6e452c" />{[1440, 1320, 1200].map((y) => <line key={y} x1={6} y1={y} x2={126} y2={y} stroke="#f2d9a0" strokeWidth={10} strokeDasharray="22 10" />)}</g>
);
/* S0 recap: five steps, then the question */
const S_Recap: React.FC<{ t: number }> = ({ t }) => {
  const fi = wt(0, "five"), tw = wt(0, "two"), ho = wt(0, "how");
  return (
    <g>
      <Harbour t={t} />
      <Float t={t} lv={1440} lit={t < fi ? 0 : 5} uid="r15a" />
      <Post lv={1440} />
      <Tag x={540} y={430} s={pop(t, fi - 0.2)} txt="5 STEPS DRY" w={520} />
      <Tag x={540} y={545} s={pop(t, tw - 0.2)} txt="SEA +2 STEPS ↑" w={620} c="#f4efe2" fg="#14456b" />
      <Tag x={540} y={660} s={pop(t, ho - 0.1)} txt="STILL DRY = ?" w={560} />
    </g>
  );
};
/* S1+S2: the sea rises and the boat rides up with it: all five stay dry */
const S_Rise: React.FC<{ t: number; why: boolean }> = ({ t, why }) => {
  const a = L(1).start, fl = wt(2, "floats"), up = wt(2, "up"), la = wt(2, "ladder"), rd = wt(2, "rides");
  const rise = why ? k(t, up - 0.5, rd + 0.6) : 0;
  const lv = interp(rise, [0, 1], [1440, 1200]);
  return (
    <g>
      <Harbour t={t} />
      <Float t={t} lv={lv} lit={5} uid="r15b" happy={why ? 0 : 1} />
      <Post lv={lv} />
      {!why && <g transform={`translate(540 700) scale(${pop(t, a, 0.45)}) rotate(-6)`}><rect x={-330} y={-130} width={660} height={240} rx={44} fill="#2ec27e" stroke="#fff" strokeWidth={10} /><text y={45} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={130} fill="#fff">ALL 5!</text></g>}
      {!why && <Sparkles t={t} at={a + 0.1} cx={540} cy={700} n={18} c="#2ec27e" />}
      <Tag x={540} y={285} s={why ? pop(t, fl - 0.2) : 0} txt="THE BOAT FLOATS" w={640} />
      <Tag x={540} y={400} s={why ? pop(t, up - 0.1) : 0} txt="SEA ↑  =  BOAT ↑" w={640} c="#f4efe2" fg="#14456b" />
      <Tag x={540} y={515} s={why ? pop(t, la - 0.1) : 0} txt="LADDER ↑ TOO" w={520} />
      <Sparkles t={t} at={why ? rd : -9} cx={720} cy={1000} n={12} c={AMB} />
    </g>
  );
};
/* a dusty attic with a hanging lamp */
const Attic: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="at31" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#120d18" /><stop offset="100%" stopColor="#3b2418" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#at31)" />
    <path d="M -40 560 L 540 150 L 1120 560" stroke="#5a3a22" strokeWidth={46} fill="none" />
    <rect x={760} y={620} width={220} height={280} rx={110} fill="#1d2748" stroke="#5a3a22" strokeWidth={16} /><circle cx={900} cy={700} r={30} fill="#e8e4d2" />
    <g transform={`translate(330 0) rotate(${3 * Math.sin(t * 1.4)} 0 200)`}><line x1={0} y1={200} x2={0} y2={430} stroke="#2a1a10" strokeWidth={6} /><path d="M -60 430 L 60 430 L 36 484 L -36 484 Z" fill="#8a5a2a" /><circle cy={496} r={18} fill="#ffe2a0" /><Glow id="atl31" cx={0} cy={500} r={560} c={AMB} o={0.45 + 0.04 * Math.sin(t * 11)} /></g>
    <rect y={1520} width={W} height={400} fill="#2a1a10" />{[1600, 1700, 1800].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#1b100a" strokeWidth={8} />)}
    <rect x={30} y={1360} width={210} height={170} rx={14} fill="#7a5232" stroke="#4a3020" strokeWidth={10} />
  </g>
);
/* the old photo: a frame with a covered "?" where the man is */
const Photo: React.FC<{ x: number; y: number; s?: number; r?: number; t: number }> = ({ x, y, s = 1, r = 0, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-200} y={-250} width={400} height={500} rx={24} fill="#a8762f" stroke="#e8c06a" strokeWidth={14} />
    <rect x={-158} y={-208} width={316} height={416} fill="#d9c7a3" />
    <rect x={-132} y={-182} width={264} height={364} fill="#8d7a5c" />
    <text y={70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={220 + 8 * Math.sin(t * 3)} fill="#f4e6c4">?</text>
  </g>
);
const S_Title: React.FC<{ t: number }> = ({ t }) => {
  const a = L(3).start, p = pop(t, a + 0.2, 0.5);
  return (
    <g>
      <Attic t={t} />
      <Photo t={t} x={540} y={1250} s={1.05 * pop(t, a)} r={-4 + 2 * Math.sin(t * 1.5)} />
      <g transform={`translate(540 640) scale(${p})`}>
        <text y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#e8dcc4" letterSpacing={10}>NEW PUZZLE</text>
        <text y={140} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill={AMB}>#31</text>
      </g>
      <Sparkles t={t} at={a + 0.4} cx={540} cy={1250} n={16} c={AMB} />
    </g>
  );
};
/* S4: Person 1 holds the photo: no brothers, no sisters */
const S_Look: React.FC<{ t: number }> = ({ t }) => {
  const lo = wt(4, "looking"), br = wt(4, "brothers"), si = wt(4, "sisters"), sa = wt(4, "says");
  const Cross = ({ x, at, txt }: { x: number; at: number; txt: string }) => <g transform={`translate(${x} 640) scale(${pop(t, at - 0.15)})`}><rect x={-220} y={-80} width={440} height={150} rx={40} fill="#f4efe2" /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#3a2416">{txt}</text><path d={`M -200 60 L ${-200 + 400 * k(t, at, at + 0.3)} ${60 - 120 * k(t, at, at + 0.3)}`} stroke="#e5383b" strokeWidth={22} strokeLinecap="round" /></g>;
  return (
    <g>
      <Attic t={t} />
      <g transform="translate(420 1800) scale(0.92)"><Seeker uid="r15c" t={t} look={P1} blink={blinkAt(t, 3)} smile={t > sa ? 0.6 : 0.3} brow={0.6} gazeX={0.8} gazeY={0.4} tilt={6} mouthOpen={t > sa ? 0.15 + 0.12 * Math.sin(t * 13) : 0} rArm={[-10, 110]} lArm={[-6, 8]} /></g>
      <Photo t={t} x={interp(k(t, L(4).start, lo + 0.3), [0, 1], [1300, 760])} y={1330} s={0.72} r={5} />
      <Label x={420} y={labY(1800, 0.92)} n={1} o={0.95} />
      <Cross x={300} at={br} txt="BROTHERS" />
      <Cross x={780} at={si} txt="SISTERS" />
    </g>
  );
};
/* S5: the key sentence, piece by piece over the photo */
const S_Clue: React.FC<{ t: number }> = ({ t }) => {
  const fa = wt(5, "father"), ma = wt(5, "man"), my = wt(5, "my"), so = wt(5, "son");
  return (
    <g>
      <Attic t={t} />
      <Photo t={t} x={540} y={1180} s={1.25 + 0.05 * k(t, L(5).start, L(5).end)} />
      <Tag x={540} y={560} s={pop(t, fa - 0.2)} txt="THIS MAN'S FATHER" w={700} />
      <Tag x={540} y={690} s={pop(t, my - 0.3)} txt="=" w={140} c="#f4efe2" fg="#7c3324" />
      <Tag x={540} y={820} s={pop(t, my - 0.1)} txt="MY FATHER'S SON" w={660} />
      <Sparkles t={t} at={so} cx={540} cy={820} n={14} c={AMB} />
      <Sparkles t={t} at={ma} cx={540} cy={1180} n={8} c="#fff" />
    </g>
  );
};
const S_Argue: React.FC<{ t: number }> = ({ t }) => {
  const you = wt(6, "you"), ph = wt(6, "photo"), no = wt(6, "no"), wa = wt(6, "way");
  return (
    <g>
      <Attic t={t} />
      <Photo t={t} x={540} y={1130} s={0.62} r={3 * Math.sin(t * 2)} />
      <g transform="translate(210 1850) scale(0.66)"><Seeker uid="r15d" t={t} look={P2} blink={blinkAt(t, 5)} smile={0.8} brow={0.6} wide={0.3} gazeX={0.6} mouthOpen={t > you - 0.5 && t < ph + 0.4 ? 0.25 + 0.15 * Math.sin(t * 14) : 0} rArm={t > you - 0.5 ? [-70, 40 + 15 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Label x={210} y={labY(1850, 0.66)} n={2} o={0.9} />
      <g transform="translate(870 1850) scale(0.66)"><Seeker uid="r15e" t={t} look={P3} blink={blinkAt(t, 6)} smile={0.2} brow={-0.5} gazeX={-0.6} mouthOpen={t > no - 0.2 && t < wa + 0.6 ? 0.35 : 0} lArm={t > no - 0.3 ? [-70, 40 + 20 * Math.sin(t * 8)] : [-6, 8]} rArm={[-6, 8]} /></g>
      <Label x={870} y={labY(1850, 0.66)} n={3} o={0.9} />
      {pop(t, you - 0.3) > 0 && <g transform={`translate(360 520) scale(${pop(t, you - 0.3)})`}><rect x={-290} y={-90} width={580} height={170} rx={50} fill="#fff" /><path d="M -130 80 L -180 150 L -80 80 Z" fill="#fff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#0b1026">IT'S YOU!</text></g>}
      {pop(t, no - 0.1) > 0 && <g transform={`translate(720 740) scale(${pop(t, no - 0.1)})`}><rect x={-220} y={-90} width={440} height={170} rx={50} fill="#7aa2ff" /><path d="M 60 80 L 110 150 L 130 80 Z" fill="#7aa2ff" /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#fff">NO WAY!</text></g>}
    </g>
  );
};
const S_Question: React.FC<{ t: number; vote: boolean }> = ({ t, vote }) => (
  <g>
    <Attic t={t} />
    <g transform={`translate(${vote ? 300 : 360} 1820) scale(${vote ? 0.6 : 0.85})`}><Seeker uid={vote ? "r15v" : "r15q"} t={t} look={P1} blink={blinkAt(t, 4)} smile={0.5} brow={0.8} gazeX={0.6} gazeY={-0.2} rArm={[20, 140]} lArm={[-6, 8]} tilt={5 * Math.sin(t * 2)} /></g>
    <Photo t={t} x={vote ? 720 : 770} y={vote ? 1420 : 1240} s={vote ? 0.58 : 0.82} r={4 * Math.sin(t * 1.6)} />
  </g>
);
const QCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start, p = pop(t, a, 0.45);
  if (t < a || t > L(8).start - 0.1) return null;
  return <div style={{ position: "absolute", left: 70, right: 70, top: 300, transform: `scale(${0.7 + 0.3 * p})`, opacity: p, background: "rgba(11,16,38,0.94)", border: `6px solid ${AMB}`, borderRadius: 40, padding: "34px 30px", textAlign: "center", fontFamily: FONT }}>
    <div style={{ color: "#cfd3e6", fontSize: 40, fontWeight: 800, letterSpacing: 6 }}>QUESTION</div>
    <div style={{ color: AMB, fontSize: 66, fontWeight: 900, lineHeight: 1.12, marginTop: 10 }}>WHO IS IN THE PHOTO?</div>
    <div style={{ color: "#fff", fontSize: 38, fontWeight: 700, marginTop: 16 }}>His father = my father's son</div>
  </div>;
};
const Vote: React.FC<{ t: number }> = ({ t }) => {
  const a = L(8).start;
  if (t < a - 0.1) return null;
  const opts = ["Person 1 himself", "His son", "His father"];
  return <div style={{ position: "absolute", left: 90, right: 90, top: 250, fontFamily: FONT, textAlign: "center" }}>
    <div style={{ color: "#fff", fontSize: 60, fontWeight: 900, marginBottom: 14, opacity: pop(t, a), textShadow: "0 4px 16px #000" }}>COMMENT <span style={{ color: AMB }}>1 · 2 · 3</span></div>
    {opts.map((o, i) => { const p = pop(t, a + 0.25 + i * 0.25); return <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, background: "rgba(11,16,38,0.95)", border: `4px solid ${AMB}`, borderRadius: 30, padding: "16px 30px", margin: "16px 0", transform: `translateX(${(1 - p) * 600}px)`, opacity: p }}>
      <div style={{ width: 80, height: 80, borderRadius: 40, background: AMB, color: "#0b1026", fontSize: 50, fontWeight: 900, lineHeight: "80px" }}>{i + 1}</div>
      <div style={{ color: "#fff", fontSize: 60, fontWeight: 800 }}>{o}</div></div>; })}
  </div>;
};
const HUD: React.FC<{ t: number }> = ({ t }) => {
  const sol = t < L(3).start;
  return <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center", fontFamily: FONT }}>
    <span style={{ background: "rgba(11,16,38,0.85)", color: AMB, border: `3px solid ${AMB}`, borderRadius: 40, padding: "12px 28px", fontWeight: 800, fontSize: 32, letterSpacing: "0.08em" }}>
      {sol ? "RIDDLE #30 · THE ANSWER" : `DAY 31 · 9:${String(15 + Math.floor(Math.max(0, t - L(3).start) / 10)).padStart(2, "0")} PM · THE ATTIC · RIDDLE #31`}</span>
  </div>;
};

export const RiddleAnim1215: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Recap t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Rise t={t} why={false} /> },
    { a: b(1), b: b(2), r: (t) => <S_Rise t={t} why /> },
    { a: b(2), b: b(3), r: (t) => <S_Title t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Look t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Clue t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Argue t={t} /> },
    { a: b(6), b: b(7), r: (t) => <S_Question t={t} vote={false} /> },
    { a: b(7), b: RIDDLE1215_DUR + 1, r: (t) => <S_Question t={t} vote /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [RIDDLE1215_DUR - 0.6, RIDDLE1215_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => 1 - Math.abs(t - b(i)) / 0.15)) * 0.85;
  const push = 1.032 + 0.03 * Math.sin(t * 0.4);
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <HUD t={t} />
      <Card font={FONT} t={t} a={0.3} b={wt(0, "five") - 0.3} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={44}>LAST RIDDLE</Card>
      <Card font={FONT} t={t} a={L(1).start} b={b(1)} top={260} bg="#2ec27e" size={50}>THE ANSWER: ALL 5 STEPS</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={b(3) + 1.6} top={260} bg="#0b1026" fg={AMB} border={`4px solid ${AMB}`} size={40}>LOOK AT THE PHOTO</Card>
      <QCard t={t} />
      <Vote t={t} />
      <Captions t={t} TL={TL} font={FONT} hi={AMB} base="#8a90a8" done="#ffffff" bg="rgba(11,16,38,0.9)" size={56} top={1590} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1215riddle-mix.m4a")} />}
    </AbsoluteFill>
  );
};
