import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1203kids-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";

/* Islam for Little Ones · 3 Dec 2026 "Say Bismillah when you come home!" (Sahih Muslim 2018a, Hazrat Jabir bin Abdullah
   Radi Allahu Anhuma: when a man enters his house and remembers Allah on entering and at his meal, Shaytan says: no place
   to stay for you and no dinner). Shaytan is NEVER drawn: only signs (NO ROOM / NO DINNER), a shutting door and a
   crossed-out empty chair. Cast: ordinary kid, sister, Mum, Dad with faces. When he ﷺ is mentioned: REAL Green Dome photo
   only (Pixabay 112361, frame d1113/dome_s). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1203_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";
const KID: Look = { kid: true, beard: false, cap: "#ffffff", top: "#ff8c42", topD: "#e0712a", pants: "#2b3a67", shawl: false, hair: "#24170f" };
const SIS: Look = { kid: true, beard: false, cap: null, hijab: "#2ec4b6", top: "#ffd23f", topD: "#e0b520", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
const MUM: Look = { beard: false, cap: null, hijab: "#7b61ff", top: "#cdb4ff", topD: "#b39af0", shawl: false, long: true, skin: ["#e6bd98", "#cf9d76", "#ad7b55"] };
const DAD: Look = { beard: true, cap: "#f8f4eb", top: "#3a86ff", topD: "#2a6ad0", pants: "#2b2d42", shawl: false, hair: "#24170f" };

const Bubble: React.FC<{ x: number; y: number; s: number; txt: string; c?: string; w?: number; fs?: number }> = ({ x, y, s, txt, c = "#ff7a00", w = 460, fs = 58 }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-62} width={w} height={116} rx={56} fill={c} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill="#fff">{txt}</text></g>
);
const Sky: React.FC<{ t: number; id: string; dusk?: boolean }> = ({ t, id, dusk }) => (
  <g>
    <defs><linearGradient id={`sk${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dusk ? "#ffb4a2" : "#8ecae6"} /><stop offset="100%" stopColor="#fff6e8" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#sk${id})`} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((t * (20 + i * 8) + i * 400) % 1400) - 200} ${240 + i * 170})`} opacity={0.9}><ellipse rx={110} ry={40} fill="#fff" /><ellipse cx={60} cy={-20} rx={70} ry={40} fill="#fff" /><ellipse cx={-50} cy={-14} rx={60} ry={34} fill="#fff" /></g>)}
  </g>
);
/* front of the house; open = 0..1 door swing (door hinged on its left edge), warm = light from inside */
const House: React.FC<{ t: number; open?: number; warm?: number; x?: number }> = ({ t, open = 0, warm = 0, x = 640 }) => (
  <g>
    <rect x={x - 340} y={700} width={700} height={860} fill="#ffcfa0" />
    <path d={`M ${x - 390} 720 L ${x + 10} 440 L ${x + 410} 720 Z`} fill="#e76f51" />
    <rect x={x + 150} y={820} width={160} height={170} rx={14} fill={warm > 0 ? "#ffe08a" : "#9ad8ff"} stroke="#fff" strokeWidth={10} />
    <line x1={x + 230} y1={820} x2={x + 230} y2={990} stroke="#fff" strokeWidth={8} />
    {/* doorway */}
    <rect x={x - 200} y={1080} width={240} height={480} rx={20} fill={warm > 0 ? "#ffd56a" : "#3d2c22"} />
    {warm > 0 && <path d={`M ${x - 200} 1560 L ${x + 40} 1560 L ${x + 140} 1900 L ${x - 330} 1900 Z`} fill="#ffe08a" opacity={0.35 * warm} />}
    {/* door leaf: scales on x as it swings open */}
    <g transform={`translate(${x - 200} 1080) scale(${1 - 0.82 * open} 1)`}>
      <rect width={240} height={480} rx={20} fill="#2a9d8f" stroke="#21867a" strokeWidth={8} />
      <rect x={30} y={40} width={180} height={160} rx={12} fill="#21867a" /><rect x={30} y={250} width={180} height={190} rx={12} fill="#21867a" />
      <circle cx={205} cy={270} r={14} fill="#ffd23f" />
    </g>
    <rect x={x - 230} y={1560} width={300} height={30} rx={10} fill="#c08552" />
    {[0, 1, 2].map((i) => <circle key={i} cx={x + 250 + i * 40} cy={1530 - 20 * Math.abs(Math.sin(t * 2 + i))} r={20} fill={["#ff6b9a", "#ffd23f", "#ff8c42"][i]} />)}
  </g>
);
const Table: React.FC<{ t: number; steam?: number }> = ({ t, steam = 1 }) => (
  <g>
    <rect x={160} y={1300} width={760} height={34} rx={12} fill="#c0763a" />
    <rect x={200} y={1334} width={26} height={220} fill="#a0612f" /><rect x={854} y={1334} width={26} height={220} fill="#a0612f" />
    <ellipse cx={540} cy={1286} rx={120} ry={30} fill="#fff" /><ellipse cx={540} cy={1272} rx={90} ry={34} fill="#f4a261" />
    {[0, 1, 2].map((i) => <circle key={i} cx={510 + i * 30} cy={1252 - (i % 2) * 10} r={14} fill={["#e63946", "#90be6d", "#ffd23f"][i]} />)}
    {steam > 0 && [0, 1, 2].map((i) => { const d = ((t * 0.6 + i / 3) % 1); return <path key={i} d={`M ${505 + i * 35} ${1230 - d * 160} q 14 -20 0 -40 q -14 -20 0 -40`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7 * (1 - d) * steam} />; })}
    <ellipse cx={330} cy={1290} rx={70} ry={18} fill="#fff" /><ellipse cx={750} cy={1290} rx={70} ry={18} fill="#fff" />
    <rect x={410} y={1240} width={30} height={50} rx={8} fill="#9ad8ff" /><rect x={650} y={1240} width={30} height={50} rx={8} fill="#9ad8ff" />
  </g>
);
const Kitchen: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#fff1d6" />
    {Array.from({ length: 11 }, (_, i) => <rect key={i} x={i * 100} y={0} width={50} height={1520} fill="#ffe7bf" opacity={0.5} />)}
    <rect x={120} y={420} width={300} height={320} rx={26} fill="#9ad8ff" stroke="#e0a860" strokeWidth={12} />
    <circle cx={330} cy={510} r={30 + 3 * Math.sin(t * 2)} fill="#ffd23f" />
    <rect x={660} y={430} width={300} height={70} rx={16} fill="#90be6d" /><rect x={660} y={520} width={300} height={70} rx={16} fill="#90be6d" opacity={0.7} />
    <rect y={1520} width={W} height={400} fill="#e9b97a" />
  </g>
);

/* L0: the kid walks up the path, knocks on the green door (KNOCK KNOCK!), "I'm home!", then stops: "But wait..." ? */
const S_Knock: React.FC<{ t: number }> = ({ t }) => {
  const kn = wt(0, "knock"), ho = wt(0, "home"), wa = wt(0, "wait"), fi = wt(0, "first");
  const walk = k(t, 0.1, kn - 0.1);
  const kx = interp(walk, [0, 1], [-80, 190]);
  const knocking = t > kn - 0.1 && t < ho;
  const ra: [number, number] = knocking ? [-95, -40 + 25 * Math.sin(t * 22)] : t > wa ? [-30, 130] : [-6, 8];
  return (
    <g>
      <Sky t={t} id="0" dusk />
      <rect y={1560} width={W} height={360} fill="#8fd18a" />
      <path d="M 0 1900 Q 300 1700 520 1590 L 700 1590 Q 500 1720 360 1920 Z" fill="#e9c46a" opacity={0.7} />
      <House t={t} x={640} />
      <g transform={`translate(${kx} 1880) scale(0.9)`}><Seeker uid="k03a" t={t} look={KID} blink={blinkAt(t, 1)} smile={t > wa ? 0.1 : 0.8} wide={t > wa ? 0.5 : 0.1} brow={t > wa ? 0.7 : 0} gazeX={t > wa ? -0.3 : 0.7} gazeY={t > wa ? -0.3 : 0} rArm={ra} lArm={[-6, 8]} walk={walk > 0 && walk < 1 ? t * 7 : 0} tilt={t > wa ? 6 : 0} /></g>
      {knocking && [0, 1].map((i) => <path key={i} d={`M ${470 + i * 40} ${1180 + i * 50} l 40 -20 m -40 40 l 50 0`} stroke="#2b2d42" strokeWidth={8} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 22)} />)}
      <Bubble x={300} y={720} s={t < wa - 0.2 ? pop(t, kn - 0.2) : 0} txt="KNOCK KNOCK!" c="#e76f51" w={480} />
      <Bubble x={300} y={880} s={t > ho - 0.2 && t < wa - 0.2 ? pop(t, ho - 0.2) : 0} txt="I'M HOME!" c="#2a9d8f" w={380} />
      <Bubble x={300} y={720} s={t >= wa - 0.2 ? pop(t, wa - 0.2) : 0} txt="BUT WAIT..." c="#7b61ff" w={420} />
      {pop(t, fi - 0.3) > 0 && <text x={330} y={1010 - 10 * Math.sin(t * 4)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={190 * pop(t, fi - 0.3)} fill="#ff7a00" stroke="#fff" strokeWidth={10} paintOrder="stroke">?</text>}
    </g>
  );
};
const BIRDS = Array.from({ length: 6 }, (_, i) => ({ y: 220 + i * 60, sp: 80 + i * 14, ph: i * 0.9, s: 0.7 + (i % 3) * 0.2 }));
/* L1 (over the REAL dome photo): soft light, birds; a door icon pops on "home", a plate icon on "eat" */
const S_Dome: React.FC<{ t: number }> = ({ t }) => {
  const ho = wt(1, "home"), ea = wt(1, "eat");
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${100 + i * 120} -40 L ${170 + i * 120} -40 L ${260 + i * 130} 1920 L ${40 + i * 110} 1920 Z`} fill="#fff6d0" opacity={0.05 + 0.04 * Math.sin(t * 1.5 + i)} />)}
      {BIRDS.map((b, i) => { const x = ((t - 3) * b.sp + i * 170) % 1300 - 100, flap = Math.sin(t * 9 + b.ph) * 12; return <path key={i} transform={`translate(${x} ${b.y + Math.sin(t + i) * 10}) scale(${b.s})`} d={`M -24 ${flap} Q -12 -6 0 0 Q 12 -6 24 ${flap}`} stroke="#3a3a3a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      {pop(t, ho - 0.2) > 0 && <g transform={`translate(300 1300) scale(${pop(t, ho - 0.2)})`}><circle r={120} fill="#fff" opacity={0.92} /><rect x={-45} y={-70} width={90} height={130} rx={10} fill="#2a9d8f" /><circle cx={28} cy={0} r={8} fill="#ffd23f" /><text y={100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#2a9d8f">HOME</text></g>}
      {pop(t, ea - 0.2) > 0 && <g transform={`translate(780 1300) scale(${pop(t, ea - 0.2)})`}><circle r={120} fill="#fff" opacity={0.92} /><ellipse rx={70} ry={26} cy={10} fill="#e0e0e0" /><ellipse rx={50} ry={22} cy={-4} fill="#f4a261" /><text y={100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#e76f51">FOOD</text></g>}
    </g>
  );
};
/* L2: "Shaytan cannot stay with us": the door slams with a NO ROOM! sign; "cannot share our dinner": an empty extra chair
   at the table gets a big red X and NO DINNER! (nobody drawn for Shaytan) */
const S_NoRoom: React.FC<{ t: number }> = ({ t }) => {
  const st = wt(2, "stay"), di = wt(2, "dinner"), sh = wt(2, "share");
  const half = sh - 0.4;
  if (t < half) {
    const shut = k(t, L(2).start, st);
    return (
      <g>
        <Sky t={t} id="2" dusk />
        <rect y={1560} width={W} height={360} fill="#8fd18a" />
        <g transform="translate(540 960) scale(1.15) translate(-540 -960)"><House t={t} x={640} open={1 - shut} warm={0} /></g>
        {pop(t, st - 0.1) > 0 && <g transform={`translate(500 ${1150}) rotate(${-6 + 3 * Math.sin(t * 6)}) scale(${pop(t, st - 0.1)})`}><rect x={-230} y={-80} width={460} height={150} rx={20} fill="#fff" stroke="#e63946" strokeWidth={12} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#e63946">NO ROOM!</text></g>}
        <Sparkles t={t} at={st} cx={520} cy={1150} n={10} c="#e63946" />
      </g>
    );
  }
  const x = k(t, di - 0.2, di + 0.2);
  return (
    <g>
      <Kitchen t={t} />
      <Table t={t} />
      {/* the empty chair */}
      <g transform="translate(540 1560)"><rect x={-70} y={-330} width={140} height={200} rx={20} fill="#e07a5f" /><rect x={-90} y={-140} width={180} height={30} rx={10} fill="#c0563a" /><rect x={-80} y={-110} width={20} height={110} fill="#a04530" /><rect x={60} y={-110} width={20} height={110} fill="#a04530" /></g>
      {x > 0 && <g opacity={x}><line x1={400} y1={1180} x2={680} y2={1560} stroke="#e63946" strokeWidth={30} strokeLinecap="round" /><line x1={680} y1={1180} x2={400} y2={1560} stroke="#e63946" strokeWidth={30} strokeLinecap="round" /></g>}
      <Bubble x={540} y={780} s={pop(t, di - 0.2)} txt="NO DINNER!" c="#e63946" w={440} />
      <Sparkles t={t} at={di} cx={540} cy={1360} n={12} c="#e63946" />
    </g>
  );
};
/* L3: door opens: the kid steps in, BISMILLAH! and the house glows; then at "dinner" the family at the table, BISMILLAH again */
const S_Bismillah: React.FC<{ t: number }> = ({ t }) => {
  const op = wt(3, "open"), b1 = wt(3, "bismillah", 0), di = wt(3, "dinner"), b2 = wt(3, "bismillah", 1);
  if (t < di - 0.3) {
    const open = k(t, op - 0.1, op + 0.5), warm = k(t, b1 - 0.1, b1 + 0.4);
    const step = k(t, b1 + 0.1, b1 + 1.1);
    return (
      <g>
        <Sky t={t} id="3" dusk />
        <rect y={1560} width={W} height={360} fill="#8fd18a" />
        <House t={t} x={640} open={open} warm={warm} />
        <g transform={`translate(${interp(step, [0, 1], [700, 560])} ${interp(step, [0, 1], [1880, 1820])}) scale(${0.9 - 0.12 * step})`}><Seeker uid="k03c" t={t} look={KID} blink={blinkAt(t, 3)} smile={0.9} wide={0.2} gazeX={-0.6} rArm={t > op - 0.3 && t < b1 ? [-80, 20] : t >= b1 ? [-30, 130] : [-6, 8]} lArm={t >= b1 ? [-30, 130] : [-6, 8]} walk={step > 0 && step < 1 ? t * 6 : 0} /></g>
        <Bubble x={540} y={760} s={pop(t, b1 - 0.2)} txt="BISMILLAH!" c="#2a9d8f" w={440} fs={66} />
        <Sparkles t={t} at={b1} cx={440} cy={1300} n={16} c="#ffd23f" />
        {warm > 0 && Array.from({ length: 8 }, (_, i) => { const r = rn(i + 31), d = ((t - b1) * 0.5 + r()) % 1; return <Heart key={i} x={380 + r() * 300} y={1500 - d * 600} s={0.5 + r() * 0.4} o={0.7 * (1 - d) * warm} c={i % 2 ? "#ff6b9a" : "#ffd23f"} />; })}
      </g>
    );
  }
  const hands: [number, number] = t > b2 - 0.3 ? [-20, 140] : [-6, 8];
  return (
    <g>
      <Kitchen t={t} />
      <g transform="translate(240 1700) scale(0.82)"><Seeker uid="d03c" t={t} look={DAD} blink={blinkAt(t, 4)} smile={0.8} gazeX={0.6} rArm={hands} lArm={hands} /></g>
      <g transform="translate(850 1700) scale(0.8)"><Seeker uid="m03c" t={t} look={MUM} blink={blinkAt(t, 5)} smile={0.8} gazeX={-0.6} rArm={hands} lArm={hands} /></g>
      <g transform="translate(540 1640) scale(0.72)"><Seeker uid="k03d" t={t} look={KID} blink={blinkAt(t, 6)} smile={1} wide={0.3} gazeY={0.2} rArm={hands} lArm={hands} tilt={2 * Math.sin(t * 3)} /></g>
      <Table t={t} />
      <Bubble x={540} y={760} s={pop(t, b2 - 0.2)} txt="BISMILLAH!" c="#ff7a00" w={440} fs={66} />
      <Bubble x={540} y={900} s={pop(t, wt(3, "again") - 0.1)} txt="AGAIN!" c="#2a9d8f" w={280} />
      <Sparkles t={t} at={b2} cx={540} cy={1240} n={14} c="#ffd23f" />
    </g>
  );
};
/* L4: split: door on the left, table on the right, each lights up on its "Bismillah"; the kid hops in the middle */
const S_Both: React.FC<{ t: number }> = ({ t }) => {
  const d = wt(4, "door"), ta = wt(4, "table");
  const hop = Math.abs(Math.sin(t * 5)) * 40;
  return (
    <g>
      <rect width={W} height={H} fill="#fff6e8" />
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 330); return <g key={i} transform={`translate(${r() * W} ${((r() * H - t * 40) % H + H) % H}) scale(${0.4 + r() * 0.3})`} opacity={0.25}><Heart x={0} y={0} s={1} o={1} c="#2ec4b6" /></g>; })}
      {[{ x: 270, at: d, c: "#2a9d8f", lab: "DOOR" }, { x: 810, at: ta, c: "#ff7a00", lab: "TABLE" }].map((p, i) => { const on = pop(t, p.at - 0.2); return (
        <g key={i} transform={`translate(${p.x} 820) scale(${0.85 + 0.15 * on})`}>
          <circle r={200} fill={p.c} opacity={0.15 + 0.85 * Math.min(1, on)} />
          {i === 0 ? <g><rect x={-70} y={-120} width={140} height={210} rx={14} fill="#fff" /><rect x={-50} y={-100} width={100} height={170} rx={10} fill="#21867a" /><circle cx={34} cy={-10} r={9} fill="#ffd23f" /></g>
            : <g><rect x={-120} y={20} width={240} height={20} rx={8} fill="#fff" /><ellipse cy={0} rx={70} ry={20} fill="#fff" /><ellipse cy={-12} rx={50} ry={20} fill="#ffd8a8" /></g>}
          <text y={160} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#fff" opacity={on}>{p.lab}</text>
          {on > 0 && <text y={-230} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill={p.c} opacity={Math.min(1, on)}>BISMILLAH</text>}
        </g>); })}
      <g transform={`translate(540 ${1880 - hop}) scale(0.95)`}><Seeker uid="k03e" t={t} look={KID} blink={blinkAt(t, 7)} smile={1} wide={0.3} rArm={[-150, -20]} lArm={[-150, -20]} /></g>
      <Sparkles t={t} at={d} cx={270} cy={820} n={12} c="#2a9d8f" />
      <Sparkles t={t} at={ta} cx={810} cy={820} n={12} c="#ff7a00" />
    </g>
  );
};
/* L5: goodbye on the doorstep: Mum, kid and sister wave */
const S_Bye: React.FC<{ t: number }> = ({ t }) => {
  const wave = Math.sin(t * 8) * 18, gr = wt(5, "grownup");
  return (
    <g>
      <Sky t={t} id="5" dusk />
      <rect y={1560} width={W} height={360} fill="#8fd18a" />
      <g transform="translate(540 960) scale(0.8) translate(-540 -960)"><House t={t} x={640} open={1} warm={1} /></g>
      <g transform="translate(170 1800) scale(0.9)"><Seeker uid="m03f" t={t} look={MUM} blink={blinkAt(t, 12)} smile={0.9} gazeX={0.6} lArm={[-150, -30 - wave]} rArm={[-6, 8]} /></g>
      <g transform="translate(540 1880) scale(0.95)"><Seeker uid="k03f" t={t} look={KID} blink={blinkAt(t, 13)} smile={1} wide={0.3} rArm={[-150, -30 + wave]} lArm={[-6, 8]} tilt={3 * Math.sin(t * 2)} /></g>
      <g transform="translate(900 1880) scale(0.85)"><Seeker uid="s03f" t={t} look={SIS} blink={blinkAt(t, 14)} smile={1} rArm={[-150, -30 + wave]} lArm={[-6, 8]} /></g>
      {pop(t, gr - 0.2) > 0 && <g transform={`translate(540 640) scale(${pop(t, gr - 0.2)})`}><rect x={-320} y={-70} width={640} height={130} rx={60} fill="#fff" stroke="#2a9d8f" strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#2a9d8f">Show your grown-up!</text></g>}
    </g>
  );
};
export const KidsAnim1203: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: b(0), r: (t) => <S_Knock t={t} /> },
    { a: b(0), b: b(1), r: (t) => <S_Dome t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_NoRoom t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Bismillah t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Both t={t} /> },
    { a: b(4), b: KIDS1203_DUR + 1, r: (t) => <S_Bye t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1203_DUR - 0.6, KIDS1203_DUR], [0, 1]));
  const domeA = b(0), domeB = b(1);
  const dip = Math.max(0, ...[b(0), b(1)].map((x) => 1 - Math.abs(t - x) / 0.18));
  const mid2 = wt(2, "share") - 0.4, mid3 = wt(3, "dinner") - 0.3;
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1113/dome_s.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2a9d8f", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · BISMILLAH</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Sahih Muslim 2018</Card>
      <Card font={FONT} t={t} a={L(2).start + 0.2} b={b(2)} top={300} bg="#e63946" size={44}>1 · No room, no dinner for Shaytan</Card>
      <Card font={FONT} t={t} a={L(3).start + 0.2} b={b(3)} top={300} bg="#7b61ff" size={44}>2 · Bismillah at the door</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.2} b={b(4)} top={300} bg="#ffb703" size={44}>3 · Bismillah at the table</Card>
      <Card font={FONT} t={t} a={L(5).start} b={KIDS1203_DUR} top={300} bg="#ff7a00">Your turn! Say Bismillah</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.92)" size={62} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(2), b(3), b(4), mid2, mid3].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1203kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
