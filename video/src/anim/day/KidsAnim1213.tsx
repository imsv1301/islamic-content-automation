import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1213kids-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";
import { KID, SIS, MUM, DAD, Bubble, Kitchen } from "./KidsAnim1212";

/* Islam for Little Ones · 13 Dec 2026 "Your smile is sadaqah!" (Jami' at-Tirmidhi 1956, Hazrat Abu Dharr Radi Allahu
   Anhu, graded Hasan). Ordinary kids and family with faces. When he ﷺ is mentioned: REAL Green Dome photo only
   (d1109/dome_n1). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1213_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";
const BRO: Look = { kid: true, beard: false, cap: null, top: "#e76f51", topD: "#c75a3f", pants: "#2b3a67", shawl: false, hair: "#3a2414", skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const FRIEND: Look = { kid: true, beard: false, cap: "#ffd23f", top: "#7b61ff", topD: "#634cd6", pants: "#444b6e", shawl: false, hair: "#120c08", skin: ["#b98a63", "#9d714d", "#7c5638"] };
const GPA = { beard: true, beardC: "#e4e4e4", cap: "#f8f4eb", top: "#8d99ae", topD: "#707b90", pants: "#4a4e69", shawl: true, hair: "#d8d8d8" } as Look;

const Park: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="pk13" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8fd0ff" /><stop offset="100%" stopColor="#eaf8ff" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#pk13)" />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((t * (22 + i * 8) + i * 430) % 1400) - 200} ${360 + i * 110})`}><ellipse rx={100} ry={38} fill="#fff" /><ellipse cx={55} cy={-20} rx={66} ry={38} fill="#fff" /></g>)}
    {[90, 990].map((x, i) => <g key={i} transform={`translate(${x} 1440)`}><rect x={-22} y={-200} width={44} height={240} fill="#9a5c2c" /><circle cy={-260 + 4 * Math.sin(t * 2 + i)} r={130} fill="#4caf63" /></g>)}
    <rect y={1440} width={W} height={480} fill="#8fd18a" />
    <path d="M 330 1920 L 470 1440 L 610 1440 L 750 1920 Z" fill="#e9d3a6" />
  </g>
);
const School: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#dff3ff" />
    <rect x={120} y={520} width={840} height={920} rx={20} fill="#f4c38b" /><path d="M 90 540 L 540 300 L 990 540 Z" fill="#c75a3f" />
    {[0, 1, 2].map((i) => <rect key={i} x={200 + i * 260} y={660} width={160} height={180} rx={12} fill="#9ad8ff" stroke="#fff" strokeWidth={12} />)}
    <text x={540} y={610} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill="#fff">SCHOOL</text>
    <rect y={1440} width={W} height={480} fill="#b9d98a" />
  </g>
);
const Hearts: React.FC<{ t: number; at: number; n?: number; cy?: number }> = ({ t, at, n = 8, cy = 1100 }) => t < at ? null : (
  <g>{Array.from({ length: n }, (_, i) => { const r = rn(i + 77), d = ((t - at) * 0.5 + r()) % 1; return <Heart key={i} x={180 + r() * 720} y={cy - d * 600} s={0.5 + r() * 0.5} o={0.75 * (1 - d) * k(t, at, at + 0.3)} c={i % 2 ? "#ff6b9a" : "#ffd23f"} />; })}</g>
);
/* S0: a mystery gift box; the price tag says 0; it opens with light and hearts */
const S_Gift: React.FC<{ t: number }> = ({ t }) => {
  const gi = wt(0, "gift"), co = wt(0, "costs"), no = wt(0, "nothing");
  const open = k(t, no, no + 0.5);
  return (
    <g>
      <Kitchen t={t} />
      {open > 0 && <Glow id="gf13" cx={540} cy={900} r={600} c="#ffe08a" o={0.8 * open} />}
      <g transform={`translate(540 ${1100 + 8 * Math.sin(t * 4)}) scale(${pop(t, 0.15)}) rotate(${t > gi && t < no ? 3 * Math.sin(t * 22) : 0})`}>
        <rect x={-200} y={-160} width={400} height={300} rx={24} fill="#ff6b9a" /><rect x={-34} y={-160} width={68} height={300} fill="#ffd23f" />
        <g transform={`translate(0 ${-190 * open}) rotate(${-14 * open})`}><rect x={-225} y={-230} width={450} height={80} rx={20} fill="#ff4f86" /><rect x={-34} y={-230} width={68} height={80} fill="#ffd23f" /><ellipse cx={-60} cy={-262} rx={60} ry={34} fill="#ffd23f" /><ellipse cx={60} cy={-262} rx={60} ry={34} fill="#ffd23f" /></g>
      </g>
      <g transform="translate(250 1820) scale(0.85)"><Seeker uid="k13a" t={t} look={KID} blink={blinkAt(t, 1)} smile={1} wide={open} brow={0.6} gazeX={0.8} gazeY={-0.5} rArm={[-6, 8]} lArm={t > no ? [-150, -20] : [-30, 100]} /></g>
      <Bubble x={780} y={1400} s={pop(t, co - 0.1)} txt="PRICE: 0" c="#2a9d8f" w={360} />
      <Bubble x={540} y={620} s={pop(t, gi - 0.2)} txt="A FREE GIFT?" w={520} />
      <Hearts t={t} at={no} cy={1000} />
    </g>
  );
};
const BIRDS = Array.from({ length: 6 }, (_, i) => ({ y: 220 + i * 60, sp: 80 + i * 14, ph: i * 0.9, s: 0.7 + (i % 3) * 0.2 }));
const S_Dome: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${100 + i * 120} -40 L ${170 + i * 120} -40 L ${260 + i * 130} 1920 L ${40 + i * 110} 1920 Z`} fill="#fff6d0" opacity={0.05 + 0.04 * Math.sin(t * 1.5 + i)} />)}
    {BIRDS.map((b, i) => { const x = (t * b.sp + i * 170) % 1300 - 100, flap = Math.sin(t * 9 + b.ph) * 12; return <path key={i} transform={`translate(${x} ${b.y + Math.sin(t + i) * 10}) scale(${b.s})`} d={`M -24 ${flap} Q -12 -6 0 0 Q 12 -6 24 ${flap}`} stroke="#3a3a3a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  </g>
);
/* S1b: smile at your brother, he smiles back */
const S_Bro: React.FC<{ t: number }> = ({ t }) => {
  const sm = wt(1, "smile"), br = wt(1, "brother"), sd = wt(1, "sadaqah");
  const back = k(t, br, br + 0.4);
  return (
    <g>
      <Park t={t} />
      <g transform="translate(300 1800) scale(1)"><Seeker uid="k13b" t={t} look={KID} blink={blinkAt(t, 2)} smile={0.3 + 0.7 * k(t, sm - 0.2, sm + 0.2)} gazeX={0.9} rArm={[-6, 8]} lArm={t > sm ? [-40, 130] : [-6, 8]} tilt={4} /></g>
      <g transform="translate(790 1800) scale(0.9)"><Seeker uid="b13b" t={t} look={BRO} blink={blinkAt(t, 3)} smile={0.1 + 0.9 * back} gazeX={-0.9} lArm={[-6, 8]} rArm={back > 0.5 ? [-40, 130] : [-6, 8]} tilt={-4} /></g>
      <Bubble x={540} y={760} s={pop(t, sd - 0.2)} txt="SADAQAH!" c="#ff7a00" w={520} fs={84} />
      <Hearts t={t} at={back > 0 ? br : 999} cy={1150} />
      <Sparkles t={t} at={sd} cx={540} cy={560} n={16} c="#ffd23f" />
    </g>
  );
};
/* S2: a kind act of giving: an apple passes across, a reward star rises */
const S_Give: React.FC<{ t: number }> = ({ t }) => {
  const gi = wt(2, "giving"), al = wt(2, "allah"), rw = wt(2, "rewards");
  const d = k(t, gi - 0.4, gi + 0.3);
  return (
    <g>
      <Park t={t} />
      <g transform="translate(300 1800)"><Seeker uid="k13c" t={t} look={KID} blink={blinkAt(t, 4)} smile={1} gazeX={0.9} rArm={[-40, 100]} lArm={[-6, 8]} /></g>
      <g transform="translate(790 1800) scale(0.95)"><Seeker uid="f13c" t={t} look={FRIEND} blink={blinkAt(t, 5)} smile={0.3 + 0.7 * d} gazeX={-0.9} lArm={[-40, 100]} rArm={[-6, 8]} /></g>
      <g transform={`translate(${interp(d, [0, 1], [420, 670])} ${1270 - 110 * Math.sin(d * Math.PI)})`}><circle r={52} fill="#e63946" /><path d="M 0 -48 q 6 -24 24 -28" stroke="#6b4226" strokeWidth={9} fill="none" /></g>
      <Bubble x={540} y={640} s={pop(t, gi - 0.2)} txt="KIND GIVING" c="#2a9d8f" w={520} />
      <Bubble x={540} y={800} s={pop(t, al - 0.1)} txt="ALLAH REWARDS IT" c="#7b61ff" w={660} />
      <Sparkles t={t} at={rw} cx={540} cy={1000} n={18} c="#ffd23f" />
    </g>
  );
};
/* S3: smile at your sister, at Grandpa, at a new friend at school */
const S_Who: React.FC<{ t: number }> = ({ t }) => {
  const si = wt(3, "sister"), gr = wt(3, "grandpa"), fr = wt(3, "friend");
  const ph = t < wt(3, "smile", 1) - 0.15 ? 0 : t < wt(3, "smile", 2) - 0.15 ? 1 : 2;
  const at = [si, gr, fr][ph];
  const look = [SIS, GPA, FRIEND][ph];
  return (
    <g>
      {ph === 2 ? <School /> : ph === 0 ? <Park t={t} /> : <Kitchen t={t} />}
      <g transform="translate(300 1800)"><Seeker uid={`k13d${ph}`} t={t} look={KID} blink={blinkAt(t, 6)} smile={1} gazeX={0.9} rArm={[-150, -30 + 18 * Math.sin(t * 8)]} lArm={[-6, 8]} tilt={4} /></g>
      <g transform={`translate(790 1800) scale(${ph === 1 ? 1 : 0.92})`}><Seeker uid={`o13d${ph}`} t={t} look={look} blink={blinkAt(t, 7)} smile={0.2 + 0.8 * k(t, at - 0.1, at + 0.3)} gazeX={-0.9} rArm={[-6, 8]} lArm={[-6, 8]} tilt={-4} /></g>
      <Bubble x={540} y={ph === 2 ? 940 : 720} s={pop(t, at - 0.15)} txt={["YOUR SISTER", "GRANDPA", "A NEW FRIEND"][ph]} c={["#ff6b9a", "#2a9d8f", "#7b61ff"][ph]} w={[540, 420, 560][ph]} />
      <Hearts t={t} at={at} cy={1200} n={6} />
    </g>
  );
};
/* S4: the kid moves a stone, then a thorny branch, off the path */
const S_Path: React.FC<{ t: number }> = ({ t }) => {
  const st = wt(4, "rock"), th = wt(4, "thorn"), pa = wt(4, "path"), sd = wt(4, "sadaqah");
  const m1 = k(t, st, st + 0.7), m2 = k(t, th, th + 0.7);
  const x = interp(t, [L(4).start, st - 0.1, th - 0.1], [540, 500, 580]);
  return (
    <g>
      <Park t={t} />
      <g transform={`translate(${x} 1470) scale(0.76)`}><Seeker uid="k13e" t={t} look={KID} blink={blinkAt(t, 8)} smile={1} gazeY={0.6} rArm={t > th - 0.2 && t < th + 0.8 ? [-55, 10] : [-6, 8]} lArm={t > st - 0.2 && t < st + 0.8 ? [-55, 10] : [-6, 8]} tilt={t < th - 0.1 ? -5 : 5} /></g>
      <g transform={`translate(${interp(m1, [0, 1], [440, 190])} ${1500 - 80 * Math.sin(m1 * Math.PI)}) rotate(${-260 * m1})`}><path d="M -80 30 Q -90 -50 -10 -55 Q 80 -60 85 20 Q 40 55 -80 30 Z" fill="#8d8f98" stroke="#5d5f68" strokeWidth={8} /></g>
      <g transform={`translate(${interp(m2, [0, 1], [650, 900])} ${1500 - 90 * Math.sin(m2 * Math.PI)}) rotate(${50 * m2})`}><path d="M -110 0 L 110 -10" stroke="#8a5a2a" strokeWidth={16} strokeLinecap="round" />{[-80, -30, 20, 70].map((dx, i) => <path key={i} d={`M ${dx} -4 L ${dx + 14} ${i % 2 ? 34 : -42} L ${dx + 28} -6 Z`} fill="#8a5a2a" />)}</g>
      <Bubble x={300} y={540} s={pop(t, st - 0.15)} txt="ROCK" c="#6c7280" w={320} />
      <Bubble x={780} y={540} s={pop(t, th - 0.15)} txt="THORN" c="#9a5c2c" w={320} />
      <Bubble x={540} y={690} s={pop(t, sd - 0.2)} txt="SADAQAH TOO!" c="#ff7a00" w={600} fs={66} />
      <Sparkles t={t} at={pa} cx={540} cy={1450} n={12} c="#ffd23f" />
    </g>
  );
};
/* S5: sharing water: a jug pours into a friend's cup */
const S_Water: React.FC<{ t: number }> = ({ t }) => {
  const sh = wt(5, "sharing"), wa = wt(5, "water"), sd = wt(5, "sadaqah");
  const pour = k(t, sh, wa), fill = k(t, wa - 0.2, sd + 0.3);
  return (
    <g>
      <Park t={t} />
      <g transform="translate(260 1800)"><Seeker uid="k13f" t={t} look={KID} blink={blinkAt(t, 9)} smile={1} gazeX={0.8} gazeY={0.3} rArm={[-55, 85]} lArm={[-6, 8]} /></g>
      <g transform="translate(830 1800) scale(0.95)"><Seeker uid="f13f" t={t} look={FRIEND} blink={blinkAt(t, 10)} smile={1} gazeX={-0.8} gazeY={0.3} lArm={[-55, 85]} rArm={[-6, 8]} /></g>
      <g transform={`translate(440 1230) rotate(${55 * pour})`}><path d="M -55 -90 L 55 -90 L 70 -60 L 55 90 L -55 90 Z" fill="#2a9df4" stroke="#1c6fb0" strokeWidth={8} /><path d="M -55 -50 Q -110 -10 -55 40" stroke="#1c6fb0" strokeWidth={14} fill="none" /></g>
      {pour > 0.9 && fill < 1 && <path d="M 520 1215 Q 640 1210 650 1330" stroke="#5ec8f2" strokeWidth={20} fill="none" strokeLinecap="round" strokeDasharray="30 12" strokeDashoffset={-t * 160} />}
      <g transform="translate(650 1370)"><path d="M -48 -70 L 48 -70 L 36 60 L -36 60 Z" fill="#fff" opacity={0.85} stroke="#5aa9e6" strokeWidth={8} /><path d={`M ${-36 - 9 * fill} ${55 - 110 * fill} L ${36 + 9 * fill} ${55 - 110 * fill} L 32 54 L -32 54 Z`} fill="#5ec8f2" /></g>
      <Bubble x={540} y={720} s={pop(t, sh - 0.2)} txt="SHARE YOUR WATER" c="#2a9d8f" w={700} />
      <Bubble x={540} y={880} s={pop(t, sd - 0.2)} txt="SADAQAH!" c="#ff7a00" w={460} fs={72} />
      <Hearts t={t} at={sd} cy={1100} n={7} />
    </g>
  );
};
/* S6: three big smiles: a counter fills as the family smiles one by one, then everyone waves */
const S_Three: React.FC<{ t: number }> = ({ t }) => {
  const th = wt(6, "three"), rd = wt(6, "ready"), sm = wt(6, "smile", 1);
  const all = k(t, sm - 0.1, sm + 0.2);
  const wave = Math.sin(t * 8) * 18;
  return (
    <g>
      <Kitchen t={t} />
      <g transform="translate(210 1770) scale(0.82)"><Seeker uid="d13g" t={t} look={DAD} blink={blinkAt(t, 11)} smile={0.4 + 0.6 * all} rArm={all > 0.5 ? [-150, -30 + wave] : [-6, 8]} lArm={[-6, 8]} /></g>
      <g transform="translate(870 1770) scale(0.8)"><Seeker uid="m13g" t={t} look={MUM} blink={blinkAt(t, 12)} smile={0.4 + 0.6 * all} lArm={all > 0.5 ? [-150, -30 + wave] : [-6, 8]} rArm={[-6, 8]} /></g>
      <g transform="translate(540 1810) scale(0.9)"><Seeker uid="k13g" t={t} look={KID} blink={blinkAt(t, 13)} smile={0.7 + 0.3 * all} wide={0.3 * all} rArm={t > rd - 0.2 ? [-150, -30 + wave] : [-6, 8]} lArm={[-6, 8]} tilt={4 * Math.sin(t * 3)} /></g>
      {[0, 1, 2].map((i) => { const at = th + i * 0.3; const on = k(t, at, at + 0.2); return <g key={i} transform={`translate(${330 + i * 210} 660) scale(${pop(t, th - 0.4 + i * 0.1)})`}><circle r={86} fill={on > 0.5 ? "#ffd23f" : "#fff"} stroke="#e0a030" strokeWidth={10} />{on > 0.5 ? <path d="M 0 40 C -70 -8 -46 -72 0 -36 C 46 -72 70 -8 0 40 Z" fill="#e2566a" /> : <text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={86} fill="#e0a030">{i + 1}</text>}</g>; })}
      <Bubble x={540} y={880} s={t < sm - 0.2 ? pop(t, rd - 0.1) : 0} txt="READY?" c="#2a9d8f" w={360} />
      <Bubble x={540} y={840} s={pop(t, sm - 0.1)} txt="SMILE!" c="#ff7a00" w={460} fs={90} />
      <Hearts t={t} at={sm} cy={1200} n={12} />
      <Sparkles t={t} at={sm} cx={540} cy={900} n={18} c="#ffd23f" />
    </g>
  );
};
export const KidsAnim1213: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const domeA = b(0), domeB = wt(1, "when") - 0.15;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: domeA, r: (t) => <S_Gift t={t} /> },
    { a: domeA, b: domeB, r: (t) => <S_Dome t={t} /> },
    { a: domeB, b: b(1), r: (t) => <S_Bro t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Give t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Who t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Path t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Water t={t} /> },
    { a: b(5), b: KIDS1213_DUR + 1, r: (t) => <S_Three t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1213_DUR - 0.6, KIDS1213_DUR], [0, 1]));
  const dip = Math.max(0, ...[domeA, domeB].map((x) => 1 - Math.abs(t - x) / 0.18));
  const push = 1 + 0.02 * Math.sin(t * 0.7);
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1109/dome_n1.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: t >= domeA && t < domeB ? "none" : `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2a9d8f", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · SMILE!</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Jami' at-Tirmidhi 1956</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.2} b={b(4)} top={300} bg="#7b61ff" size={44}>From the same hadith</Card>
      <Card font={FONT} t={t} a={L(6).start + 0.2} b={KIDS1213_DUR} top={300} bg="#ff7a00" size={48}>Your turn!</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.93)" size={58} top={1590} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(1), b(2), b(3), b(4), b(5)].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1213kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
