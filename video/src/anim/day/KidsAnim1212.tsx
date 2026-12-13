import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1212kids-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";

/* Islam for Little Ones · 12 Dec 2026 "Say Alhamdulillah when you eat and drink!" (Sahih Muslim 2734a, Hazrat Anas bin
   Malik Radi Allahu Anhu: Allah is pleased with His servant who eats a morsel and praises Him for it, or drinks and praises
   Him for it). Cast: ordinary kid, sister, Mum, Dad with faces; eating with the RIGHT hand (lArm = screen left = the
   character's right). When he ﷺ is mentioned: REAL Green Dome photo only (Pixabay 198164, d1110/dome_a1). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1212_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";
export const KID: Look = { kid: true, beard: false, cap: "#ffffff", top: "#2a9d8f", topD: "#21867a", pants: "#2b3a67", shawl: false, hair: "#24170f" };
export const SIS: Look = { kid: true, beard: false, cap: null, hijab: "#ff8fab", top: "#ffd23f", topD: "#e0b520", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] };
export const MUM: Look = { beard: false, cap: null, hijab: "#7b61ff", top: "#cdb4ff", topD: "#b39af0", shawl: false, long: true, skin: ["#e6bd98", "#cf9d76", "#ad7b55"] };
export const DAD: Look = { beard: true, cap: "#f8f4eb", top: "#3a86ff", topD: "#2a6ad0", pants: "#2b2d42", shawl: false, hair: "#24170f" };

export const Bubble: React.FC<{ x: number; y: number; s: number; txt: string; c?: string; w?: number; fs?: number }> = ({ x, y, s, txt, c = "#ff7a00", w = 460, fs = 58 }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-62} width={w} height={116} rx={56} fill={c} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill="#fff">{txt}</text></g>
);
export const Kitchen: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#fff1d6" />
    {Array.from({ length: 11 }, (_, i) => <rect key={i} x={i * 100} y={0} width={50} height={1520} fill="#ffe7bf" opacity={0.5} />)}
    <rect x={90} y={430} width={300} height={320} rx={26} fill="#9ad8ff" stroke="#e0a860" strokeWidth={12} />
    <circle cx={300} cy={520} r={36 + 3 * Math.sin(t * 2)} fill="#ffd23f" />
    <ellipse cx={90 + ((t * 30) % 330)} cy={640} rx={60} ry={22} fill="#fff" opacity={0.9} />
    <rect x={720} y={440} width={270} height={40} rx={10} fill="#c0763a" />
    {[0, 1, 2].map((i) => <rect key={i} x={740 + i * 82} y={380} width={56} height={60} rx={14} fill={["#e76f51", "#90be6d", "#8ecae6"][i]} />)}
    <rect y={1520} width={W} height={400} fill="#e9b97a" />
  </g>
);
const Bread: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -70 30 L -70 -10 Q -90 -60 -40 -60 Q 0 -80 40 -60 Q 90 -60 70 -10 L 70 30 Z" fill="#e8b76a" stroke="#b57f37" strokeWidth={8} /><path d="M -40 -30 l 20 30 M 0 -36 l 20 30 M 34 -30 l 16 24" stroke="#b57f37" strokeWidth={8} strokeLinecap="round" /></g>
);
export const Fruit: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={-34} cy={0} r={46} fill="#e63946" /><path d="M -34 -46 q 6 -26 24 -30" stroke="#6b4226" strokeWidth={8} fill="none" /><path d="M 0 30 Q 80 60 110 -30 Q 70 10 14 -10 Z" fill="#ffd23f" stroke="#d9a400" strokeWidth={6} /><circle cx={40} cy={34} r={24} fill="#7b61ff" /><circle cx={6} cy={42} r={22} fill="#90be6d" /></g>
);
export const Glass: React.FC<{ x: number; y: number; s?: number; level?: number; r?: number }> = ({ x, y, s = 1, level = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -42 -70 L 42 -70 L 32 60 L -32 60 Z" fill="#eaf7ff" opacity={0.75} stroke="#5aa9e6" strokeWidth={7} />
    <path d={`M ${-36 + 6 * (1 - level)} ${-52 + 108 * (1 - level)} L ${36 - 6 * (1 - level)} ${-52 + 108 * (1 - level)} L 29 54 L -29 54 Z`} fill="#5ec8f2" />
  </g>
);
/* chair back behind a diner; with the tablecloth it keeps everyone SITTING to eat and drink (sunnah) */
const Chair: React.FC<{ x: number; y?: number; w?: number }> = ({ x, y = 1150, w = 330 }) => (
  <g><rect x={x - w / 2} y={y} width={w} height={90} rx={34} fill="#b5723a" /><rect x={x - w / 2 + 14} y={y + 60} width={30} height={520} fill="#9a5c2c" /><rect x={x + w / 2 - 44} y={y + 60} width={30} height={520} fill="#9a5c2c" /><rect x={x - w / 2 + 14} y={y + 180} width={w - 28} height={40} rx={14} fill="#b5723a" /></g>
);
const Cloth: React.FC = () => (
  <g><path d="M 120 1380 L 960 1380 L 1000 1835 Q 540 1866 80 1835 Z" fill="#f4a261" />{[230, 385, 540, 695, 850].map((x) => <path key={x} d={`M ${x} 1384 L ${x + (x - 540) * 0.1} 1846`} stroke="#e08a48" strokeWidth={14} />)}</g>
);
const Table: React.FC<{ t: number; food?: boolean }> = ({ food = true }) => (
  <g>
    <Cloth />
    <rect x={120} y={1360} width={840} height={36} rx={12} fill="#c0763a" />
    <ellipse cx={540} cy={1346} rx={120} ry={28} fill="#fff" />
    {!food && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={490 + i * 26} cy={1342 + (i % 2) * 8} r={5} fill="#d9a35f" />)}
    {food && <Bread x={540} y={1318} s={0.75} />}
  </g>
);
/* right-hand position of a Seeker (screen-left side) for arm angles a, relative to feet */
const hand = (a: [number, number]) => { const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180; return { x: -1.04 * (136 - 195 * Math.sin(A) - 176 * Math.sin(E)), y: 0.78 * (-645 + 195 * Math.cos(A) + 176 * Math.cos(E)) }; };

/* L0: the kid finishes the last bite (the plate empties), rubs the tummy, then a big "?" */
const S_Yum: React.FC<{ t: number }> = ({ t }) => {
  const yu = wt(0, "yum"), fi = wt(0, "finished"), wh = wt(0, "what");
  const rub: [number, number] = t > yu && t < wh - 0.2 ? [-8 + 8 * Math.sin(t * 9), 122 + 10 * Math.cos(t * 9)] : [-6, 8];
  return (
    <g>
      <Kitchen t={t} />
      <Chair x={540} />
      <g transform="translate(540 1790) scale(1.05)"><Seeker uid="k12a" t={t} look={KID} blink={blinkAt(t, 1)} smile={1} closed={t > yu && t < fi ? 0.8 : 0} mouthOpen={t > yu - 0.1 && t < fi ? 0.2 + 0.2 * Math.abs(Math.sin(t * 12)) : 0} lArm={t > wh - 0.2 ? [-40, 130] : [-6, 8]} rArm={rub} tilt={t > wh ? 7 : 3 * Math.sin(t * 5)} brow={t > wh ? 0.7 : 0} gazeY={t > wh ? -0.4 : 0} /></g>
      <Table t={t} food={t < fi - 0.1} />
      <Glass x={800} y={1290} />
      <Bubble x={300} y={820} s={t < fi - 0.1 ? pop(t, yu) : 0} txt="YUM YUM!" c="#2a9d8f" w={400} />
      <Bubble x={540} y={820} s={t >= fi - 0.1 && t < wh - 0.2 ? pop(t, fi - 0.1) : 0} txt="ALL FINISHED!" c="#e76f51" w={520} />
      {pop(t, wh - 0.1) > 0 && <text x={860} y={920 - 14 * Math.sin(t * 4)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={230 * pop(t, wh - 0.1)} fill="#ff7a00" stroke="#fff" strokeWidth={12} paintOrder="stroke">?</text>}
      <Sparkles t={t} at={fi} cx={540} cy={1330} n={10} c="#ffd23f" />
    </g>
  );
};
/* L1a (over the REAL Green Dome photo): soft light and birds only */
const BIRDS = Array.from({ length: 6 }, (_, i) => ({ y: 220 + i * 60, sp: 80 + i * 14, ph: i * 0.9, s: 0.7 + (i % 3) * 0.2 }));
const S_Dome: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${100 + i * 120} -40 L ${170 + i * 120} -40 L ${260 + i * 130} 1920 L ${40 + i * 110} 1920 Z`} fill="#fff6d0" opacity={0.05 + 0.04 * Math.sin(t * 1.5 + i)} />)}
    {BIRDS.map((b, i) => { const x = ((t - 3) * b.sp + i * 170) % 1300 - 100, flap = Math.sin(t * 9 + b.ph) * 12; return <path key={i} transform={`translate(${x} ${b.y + Math.sin(t + i) * 10}) scale(${b.s})`} d={`M -24 ${flap} Q -12 -6 0 0 Q 12 -6 24 ${flap}`} stroke="#3a3a3a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  </g>
);
/* L1b: the kid eats a piece of bread with the right hand, says Alhamdulillah, hearts and light rise ("Allah is pleased") */
const S_Eat: React.FC<{ t: number }> = ({ t }) => {
  const pl = wt(1, "pleased"), ea = wt(1, "eats"), sa = wt(1, "says"), al = wt(1, "alhamdulillah");
  const lift = k(t, ea - 0.5, ea) * (1 - k(t, sa - 0.3, sa));
  const a: [number, number] = [interp(lift, [0, 1], [-20, 15]), interp(lift, [0, 1], [70, 163])];
  const h = hand(a), up: [number, number] = [-40, 130];
  const done = t > al - 0.3;
  return (
    <g>
      <Kitchen t={t} />
      {done && <Glow id="eat12" cx={540} cy={820} r={700} c="#ffe08a" o={0.6 * k(t, al - 0.3, al + 0.4)} />}
      <Chair x={540} />
      <g transform="translate(540 1790) scale(1.05)"><Seeker uid="k12b" t={t} look={KID} blink={blinkAt(t, 2)} smile={1} mouthOpen={t > ea - 0.1 && t < sa - 0.2 ? 0.15 + 0.25 * Math.abs(Math.sin(t * 11)) : t > al && t < al + 1.2 ? 0.3 : 0} closed={done && t < al + 1.4 ? 0.7 : 0} lArm={done ? up : a} rArm={done ? up : [-6, 8]} /></g>
      {!done && <Bread x={540 + 1.05 * h.x} y={1790 + 1.05 * h.y - 45} s={0.55} />}
      <Table t={t} />
      <Glass x={800} y={1290} />
      <Bubble x={540} y={720} s={t < al - 0.3 ? pop(t, pl - 0.2) : 0} txt="ALLAH IS PLEASED" c="#2a9d8f" w={640} />
      <Bubble x={540} y={760} s={pop(t, al - 0.2)} txt="ALHAMDULILLAH!" c="#ff7a00" w={640} fs={64} />
      {t > pl && Array.from({ length: 9 }, (_, i) => { const r = rn(i + 12), d = ((t - pl) * 0.45 + r()) % 1; return <Heart key={i} x={180 + r() * 720} y={1400 - d * 700} s={0.5 + r() * 0.5} o={0.7 * (1 - d)} c={i % 2 ? "#ff6b9a" : "#ffd23f"} />; })}
      <Sparkles t={t} at={al} cx={540} cy={900} n={16} c="#ffd23f" />
    </g>
  );
};
/* L2: the sister sits, takes the glass in her right hand, drinks, then Alhamdulillah */
const S_Drink: React.FC<{ t: number }> = ({ t }) => {
  const dr = wt(2, "drinks"), al = wt(2, "alhamdulillah");
  const lift = k(t, dr - 0.3, dr + 0.2) * (1 - k(t, al - 0.5, al - 0.1));
  const a: [number, number] = [interp(lift, [0, 1], [-20, 15]), interp(lift, [0, 1], [75, 163])];
  const h = hand(a), done = t > al - 0.1;
  return (
    <g>
      <Kitchen t={t} />
      <Chair x={540} />
      <g transform="translate(540 1790) scale(1.05)"><Seeker uid="s12" t={t} look={SIS} blink={blinkAt(t, 3)} smile={1} closed={lift > 0.8 ? 0.8 : 0} tilt={-6 * lift} lArm={done ? [-40, 130] : a} rArm={done ? [-40, 130] : [-6, 8]} /></g>
      <Table t={t} food={false} />
      {!done ? <Glass x={540 + 1.05 * h.x} y={1790 + 1.05 * h.y - 40} s={1} r={40 * lift} level={1 - 0.6 * k(t, dr, al - 0.5)} /> : <Glass x={300} y={1300} level={0.4} />}
      <Bubble x={300} y={800} s={t < al - 0.2 ? pop(t, dr - 0.1) : 0} txt="SIP!" c="#2a9d8f" w={240} />
      <Bubble x={540} y={760} s={pop(t, al - 0.1)} txt="ALHAMDULILLAH!" c="#7b61ff" w={640} fs={64} />
      <Sparkles t={t} at={al} cx={540} cy={900} n={14} c="#ffd23f" />
    </g>
  );
};
/* L3: meaning card under a bright sky: "All praise is for Allah" word by word */
const S_Mean: React.FC<{ t: number }> = ({ t }) => {
  const me = wt(3, "means"), al = wt(3, "all"), pr = wt(3, "praise"), ah = wt(3, "allah", 0);
  const w: [string, number][] = [["All", al], ["praise", pr], ["is for", wt(3, "for")], ["Allah", L(3).tokens[L(3).tokens.length - 1][1]]];
  void ah;
  return (
    <g>
      <defs><linearGradient id="sk12" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5aa9e6" /><stop offset="100%" stopColor="#fff6e8" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sk12)" />
      <g transform={`translate(540 560) rotate(${t * 8})`}>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-10} y={-300} width={20} height={90} rx={10} fill="#ffd23f" opacity={0.8} transform={`rotate(${i * 30})`} />)}</g>
      <circle cx={540} cy={560} r={170 + 8 * Math.sin(t * 3)} fill="#ffd23f" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((t * (25 + i * 9) + i * 420) % 1400) - 200} ${900 + i * 90})`}><ellipse rx={110} ry={40} fill="#fff" /><ellipse cx={60} cy={-20} rx={70} ry={40} fill="#fff" /><ellipse cx={-50} cy={-14} rx={60} ry={34} fill="#fff" /></g>)}
      <rect y={1600} width={W} height={320} fill="#8fd18a" />
      <g transform="translate(540 1880) scale(0.8)"><Seeker uid="k12c" t={t} look={KID} blink={blinkAt(t, 4)} smile={1} gazeY={-0.7} wide={0.4} lArm={[-150, -20]} rArm={[-150, -20]} /></g>
      <Bubble x={540} y={900} s={pop(t, me - 0.4)} txt="ALHAMDULILLAH =" c="#2a9d8f" w={700} />
      {w.map(([s, at], i) => <Bubble key={i} x={[220, 500, 780, 540][i]} y={i === 3 ? 1180 : 1040} s={pop(t, at - 0.1)} txt={s.toUpperCase()} c={["#ff7a00", "#7b61ff", "#e76f51", "#2e7d5b"][i]} w={[230, 300, 250, 360][i]} fs={i === 3 ? 70 : 52} />)}
    </g>
  );
};
/* L4: He gave us bread, fruit, water: each lands on the table on its word, from a warm light above (no figure) */
const S_Gave: React.FC<{ t: number }> = ({ t }) => {
  const br = wt(4, "bread"), fr = wt(4, "fruit"), wa = wt(4, "water");
  const drop = (at: number) => k(t, at - 0.35, at + 0.15);
  return (
    <g>
      <Kitchen t={t} />
      <rect x={100} y={1360} width={880} height={36} rx={12} fill="#c0763a" /><rect x={140} y={1396} width={28} height={200} fill="#a0612f" /><rect x={912} y={1396} width={28} height={200} fill="#a0612f" />
      {[{ x: 260, at: br, n: "BREAD", c: "#e0a030" }, { x: 540, at: fr, n: "FRUIT", c: "#e63946" }, { x: 820, at: wa, n: "WATER", c: "#2a9df4" }].map((p, i) => { const d = drop(p.at); return d <= 0 ? null : (
        <g key={i}>
          <Glow id={`gv${i}`} cx={p.x} cy={1250} r={230} c="#fff1a8" o={0.6 * d} />
          <g transform={`translate(${p.x} ${interp(d, [0, 1], [500, 1290])})`}>{i === 0 ? <Bread x={0} y={20} s={1.3} /> : i === 1 ? <Fruit x={-10} y={10} s={1.2} /> : <Glass x={0} y={-20} s={1.3} />}</g>
          <Bubble x={p.x} y={1000} s={pop(t, p.at)} txt={p.n} c={p.c} w={250} fs={48} />
          <Sparkles t={t} at={p.at} cx={p.x} cy={1250} n={8} c="#ffd23f" />
        </g>); })}
    </g>
  );
};
/* L5: family at the table: hands up, "say it with me: Alhamdulillah!" */
const S_Family: React.FC<{ t: number }> = ({ t }) => {
  const me = wt(5, "meal"), dr = wt(5, "drink"), say = wt(5, "say"), al = wt(5, "alhamdulillah");
  const hands: [number, number] = t > al - 0.3 ? [-40, 135] : [-6, 8];
  const op = t > al - 0.05 && t < al + 1.3 ? 0.35 : 0;
  return (
    <g>
      <Kitchen t={t} />
      <Chair x={220} y={1060} w={270} /><Chair x={860} y={1070} w={270} /><Chair x={540} y={1230} w={250} />
      <g transform="translate(220 1760) scale(0.82)"><Seeker uid="d12f" t={t} look={DAD} blink={blinkAt(t, 5)} smile={0.8} gazeX={0.6} mouthOpen={op} rArm={hands} lArm={hands} /></g>
      <g transform="translate(860 1760) scale(0.8)"><Seeker uid="m12f" t={t} look={MUM} blink={blinkAt(t, 6)} smile={0.8} gazeX={-0.6} mouthOpen={op} rArm={hands} lArm={hands} /></g>
      <g transform="translate(540 1670) scale(0.75)"><Seeker uid="k12f" t={t} look={KID} blink={blinkAt(t, 7)} smile={1} wide={0.3} mouthOpen={op} rArm={hands} lArm={hands} tilt={2 * Math.sin(t * 3)} /></g>
      <Table t={t} food={false} />
      <Fruit x={300} y={1315} s={0.7} /><Glass x={790} y={1310} s={0.75} />
      <Bubble x={300} y={720} s={t < say - 0.2 ? pop(t, me - 0.1) : 0} txt="AFTER FOOD" c="#e76f51" w={420} fs={50} />
      <Bubble x={780} y={840} s={t < say - 0.2 ? pop(t, dr - 0.1) : 0} txt="AFTER DRINK" c="#2a9d8f" w={430} fs={50} />
      <Bubble x={540} y={720} s={t >= say - 0.2 && t < al - 0.2 ? pop(t, say - 0.2) : 0} txt="SAY IT WITH ME!" c="#7b61ff" w={560} />
      <Bubble x={540} y={760} s={pop(t, al - 0.15)} txt="ALHAMDULILLAH!" c="#ff7a00" w={680} fs={70} />
      <Sparkles t={t} at={al} cx={540} cy={1000} n={18} c="#ffd23f" />
      {t > al && Array.from({ length: 8 }, (_, i) => { const r = rn(i + 31), d = ((t - al) * 0.5 + r()) % 1; return <Heart key={i} x={200 + r() * 680} y={1300 - d * 600} s={0.5 + r() * 0.4} o={0.7 * (1 - d)} c={i % 2 ? "#ff6b9a" : "#ffd23f"} />; })}
    </g>
  );
};
/* L6: the kid and sister wave; "remind everyone at your table" */
const S_Bye: React.FC<{ t: number }> = ({ t }) => {
  const wave = Math.sin(t * 8) * 18, re = wt(6, "remind"), ta = wt(6, "table");
  return (
    <g>
      <Kitchen t={t} />
      <g transform="translate(300 1780) scale(0.95)"><Seeker uid="k12g" t={t} look={KID} blink={blinkAt(t, 13)} smile={1} wide={0.3} rArm={[-150, -30 + wave]} lArm={[-6, 8]} tilt={3 * Math.sin(t * 2)} /></g>
      <g transform="translate(790 1780) scale(0.9)"><Seeker uid="s12g" t={t} look={SIS} blink={blinkAt(t, 14)} smile={1} lArm={[-150, -30 + wave]} rArm={[-6, 8]} /></g>
      <Bubble x={540} y={720} s={pop(t, re - 0.2)} txt="REMIND EVERYONE" c="#2a9d8f" w={660} />
      <Bubble x={540} y={870} s={pop(t, ta - 0.2)} txt="AT YOUR TABLE!" c="#ff7a00" w={560} />
    </g>
  );
};
export const KidsAnim1212: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const domeA = b(0), domeB = wt(1, "allah") - 0.25;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: domeA, r: (t) => <S_Yum t={t} /> },
    { a: domeA, b: domeB, r: (t) => <S_Dome t={t} /> },
    { a: domeB, b: b(1), r: (t) => <S_Eat t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Drink t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Mean t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Gave t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Family t={t} /> },
    { a: b(5), b: KIDS1212_DUR + 1, r: (t) => <S_Bye t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1212_DUR - 0.6, KIDS1212_DUR], [0, 1]));
  const dip = Math.max(0, ...[domeA, domeB].map((x) => 1 - Math.abs(t - x) / 0.18));
  const push = 1 + 0.02 * Math.sin(t * 0.7);
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1110/dome_a1.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: t >= domeA && t < domeB ? "none" : `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2a9d8f", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · ALHAMDULILLAH</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Sahih Muslim 2734</Card>
      <Card font={FONT} t={t} a={L(2).start + 0.2} b={b(2)} top={300} bg="#7b61ff" size={44}>And when you drink!</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.2} b={b(4)} top={300} bg="#ffb703" size={44}>Allah gave it to us</Card>
      <Card font={FONT} t={t} a={L(5).start + 0.2} b={b(5)} top={300} bg="#ff7a00" size={48}>Your turn!</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.93)" size={58} top={1590} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(1), b(2), b(3), b(4), b(5)].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1212kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
