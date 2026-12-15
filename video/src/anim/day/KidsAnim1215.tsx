import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1215kids-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";
import { KID, SIS, Bubble } from "./KidsAnim1212";

/* Islam for Little Ones · 15 Dec 2026 "No secret whispers: don't leave anyone out" (Sahih al-Bukhari 6290, Hazrat
   Abdullah bin Masud Radi Allahu Anhu: when you are three, two should not hold a private talk without the third until
   you mix with other people, as that would grieve him). Ordinary children with faces. When he ﷺ is mentioned: REAL
   Green Dome photo only (d1214/dome_s, Wikimedia CC0). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1215_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";
const THIRD: Look = { kid: true, beard: false, cap: null, top: "#ff7a3d", topD: "#d96028", pants: "#35507a", shawl: false, hair: "#3a2414", skin: ["#d9ab84", "#bd8f69", "#9a6f4c"] };
const EXTRA: Look = { kid: true, beard: false, cap: "#ffffff", top: "#7b61ff", topD: "#5f48d0", pants: "#2b2d42", shawl: false, hair: "#120c08" };

const Park: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="pk15" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8fd0ff" /><stop offset="100%" stopColor="#eaf8ff" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#pk15)" />
    {[0, 1].map((i) => <g key={i} transform={`translate(${((t * (22 + i * 8) + i * 560) % 1400) - 200} ${330 + i * 120})`}><ellipse rx={100} ry={38} fill="#fff" /><ellipse cx={55} cy={-20} rx={66} ry={38} fill="#fff" /></g>)}
    <path d="M -40 1180 Q 270 1020 560 1180 Q 850 1030 1120 1150 L 1120 1940 L -40 1940 Z" fill="#a8dd8f" />
    <rect y={1440} width={W} height={480} fill="#8fd18a" />
    <g transform="translate(950 1420)"><rect x={-22} y={-300} width={44} height={320} fill="#9a5c2c" /><circle cy={-350 + 5 * Math.sin(t * 2)} r={140} fill="#4caf63" /></g>
    {Array.from({ length: 9 }, (_, i) => { const r = rn(i + 61), x = 40 + r() * 1000, y = 1500 + r() * 300; return <g key={i} transform={`translate(${x} ${y}) rotate(${6 * Math.sin(t * 2 + i)})`}><circle r={13} fill={["#ff6b9a", "#ffd23f", "#fff"][i % 3]} /><circle r={5} fill="#c0763a" /></g>; })}
  </g>
);
const Ball: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${(t * 140) % 360})`}><circle r={52} fill="#ff5a5f" /><path d="M -52 0 Q 0 -28 52 0" stroke="#fff" strokeWidth={12} fill="none" /></g>
);
type K = { uid: string; look: Look; x: number; y?: number; s?: number; t: number; smile?: number; brow?: number; gazeX?: number; gazeY?: number; tilt?: number; talk?: boolean; l?: [number, number]; r?: [number, number] };
const C: React.FC<K> = ({ uid, look, x, y = 1800, s = 0.74, t, smile = 0.8, brow = 0.2, gazeX = 0, gazeY = 0, tilt = 0, talk, l = [-6, 8], r = [-6, 8] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Seeker uid={uid} t={t} look={look} blink={blinkAt(t, uid.length + Math.round(x / 90))} smile={smile} brow={brow} gazeX={gazeX} gazeY={gazeY} tilt={tilt} mouthOpen={talk ? 0.2 + 0.18 * Math.abs(Math.sin(t * 13)) : 0} lArm={l} rArm={r} /></g>
);
const Psst: React.FC<{ x: number; y: number; t: number; at: number }> = ({ x, y, t, at }) => (
  <g>{[0, 1, 2].map((i) => <text key={i} x={x - 80 + i * 80} y={y - i * 44 + 8 * Math.sin(t * 6 + i)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#5b4b8a" opacity={pop(t, at + i * 0.18)}>psst</text>)}</g>
);
const Num: React.FC<{ x: number; y: number; n: number; s: number }> = ({ x, y, n, s }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={62} fill="#ffd23f" stroke="#e0a030" strokeWidth={9} /><text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill="#2b2d42">{n}</text></g>
);
/* two friends whisper on the left, the third is left standing on the right */
const Whisper: React.FC<{ t: number; at: number; sad: number; id: string }> = ({ t, at, sad, id }) => {
  const w = k(t, at - 0.2, at + 0.4);
  return (
    <g>
      <C uid={`a${id}`} look={KID} x={interp(w, [0, 1], [190, 230])} t={t} tilt={14 * w} gazeX={0.9} smile={0.9} talk={w > 0.6} r={[-6 - 60 * w, 8 + 120 * w]} />
      <C uid={`b${id}`} look={SIS} x={interp(w, [0, 1], [500, 440])} t={t} tilt={-14 * w} gazeX={-0.9} smile={0.9} />
      <C uid={`c${id}`} look={THIRD} x={850} t={t} smile={0.8 - 0.8 * sad} brow={0.4 - 1.2 * sad} gazeX={-0.9} gazeY={0.5 * sad} tilt={8 * sad} />
      {w > 0.6 && <Psst x={330} y={1010} t={t} at={at} />}
    </g>
  );
};
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const th = wt(0, "three"), pl = wt(0, "playing"), two = wt(0, "two"), wh = wt(0, "whispering"), how = wt(0, "how"), thd = wt(0, "third");
  if (t < two - 0.15) {
    const bx = 540 + 330 * Math.sin(t * 2.6);
    return (
      <g>
        <Park t={t} />
        <C uid="h1" look={KID} x={200} t={t} smile={1} gazeX={0.8} r={[-40, 60]} />
        <C uid="h2" look={SIS} x={540} t={t} smile={1} r={[-150, -20 + 15 * Math.sin(t * 9)]} />
        <C uid="h3" look={THIRD} x={880} t={t} smile={1} gazeX={-0.8} l={[-40, 60]} />
        <Ball x={bx} y={1260 - 260 * Math.abs(Math.sin(t * 3.4))} t={t} />
        {[200, 540, 880].map((x, i) => <Num key={i} x={x} y={640} n={i + 1} s={pop(t, th - 0.1 + i * 0.2)} />)}
        <Bubble x={540} y={480} s={pop(t, pl - 0.1)} txt="3 FRIENDS" w={460} c="#2a9d8f" />
      </g>
    );
  }
  return (
    <g>
      <Park t={t} />
      <Whisper t={t} at={wh} sad={k(t, how - 0.2, thd + 0.3)} id="h4" />
      <Bubble x={540} y={480} s={pop(t, how - 0.1)} txt="HOW DOES HE FEEL?" w={760} c="#7b61ff" />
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
/* S1b: three of you -> two should not whisper and leave the third out */
const S_Rule: React.FC<{ t: number }> = ({ t }) => {
  const th = wt(1, "three"), two = wt(1, "two"), nt = wt(1, "not"), wh = wt(1, "whisper"), lv = wt(1, "leave");
  return (
    <g>
      <Park t={t} />
      <Whisper t={t} at={wh} sad={k(t, lv - 0.2, lv + 0.4)} id="r" />
      {[230, 440, 850].map((x, i) => <Num key={i} x={x} y={720} n={i + 1} s={pop(t, th - 0.2 + i * 0.18)} />)}
      <Bubble x={540} y={555} s={pop(t, two - 0.2)} txt="WHEN YOU ARE THREE..." w={840} c="#2a9d8f" />
      {pop(t, nt) > 0 && <g transform={`translate(330 960) scale(${pop(t, nt)})`}><circle r={120} fill="none" stroke="#e5383b" strokeWidth={28} /><line x1={-82} y1={-82} x2={82} y2={82} stroke="#e5383b" strokeWidth={28} /></g>}
    </g>
  );
};
/* S2: until you are with other people -> more friends arrive; because it would make him sad */
const S_Until: React.FC<{ t: number }> = ({ t }) => {
  const ot = wt(2, "other"), pp = wt(2, "people"), bc = wt(2, "because"), sd = wt(2, "sad");
  if (t < bc - 0.15) {
    const inn = k(t, ot - 0.4, pp + 0.3);
    return (
      <g>
        <Park t={t} />
        <C uid="u1" look={KID} x={150} s={0.62} t={t} gazeX={0.8} smile={1} />
        <C uid="u2" look={SIS} x={345} s={0.62} t={t} gazeX={0.4} smile={1} />
        <C uid="u3" look={THIRD} x={540} s={0.62} t={t} smile={1} />
        <C uid="u4" look={EXTRA} x={interp(inn, [0, 1], [1250, 740])} y={1800 - (inn < 1 ? 16 * Math.abs(Math.sin(t * 9)) : 0)} s={0.62} t={t} gazeX={-0.6} smile={1} r={[-150, -30 + 18 * Math.sin(t * 9)]} />
        <C uid="u5" look={SIS} x={interp(inn, [0, 1], [1450, 935])} y={1800 - (inn < 1 ? 16 * Math.abs(Math.cos(t * 9)) : 0)} s={0.62} t={t} gazeX={-0.8} smile={1} />
        <Bubble x={540} y={520} s={pop(t, ot - 0.3)} txt="...UNTIL OTHERS JOIN" w={800} c="#ff7a00" />
      </g>
    );
  }
  const z = 1 + 0.12 * k(t, bc, L(2).end);
  return (
    <g>
      <Park t={t} />
      <g transform={`translate(540 1300) scale(${z}) translate(-540 -1300)`}>
        <C uid="u6" look={THIRD} x={540} s={1.05} t={t} smile={0} brow={-0.9} gazeY={0.6} tilt={9} />
      </g>
      <Bubble x={540} y={520} s={pop(t, sd - 0.4)} txt="IT MAKES HIM SAD" w={720} c="#5b7bb5" />
      <g opacity={k(t, sd, sd + 0.3)}><path d={`M ${476} ${1120 + 45 * ((t * 1.3) % 1)} q -18 30 0 42 q 18 -12 0 -42`} fill="#5ec8f2" /></g>
    </g>
  );
};
/* S3: what he thinks */
const S_Think: React.FC<{ t: number }> = ({ t }) => {
  const lk = wt(3, "look"), ar = wt(3, "are"), tk = wt(3, "talking"), me = wt(3, "me");
  return (
    <g>
      <Park t={t} />
      <C uid="k1" look={KID} x={140} y={1560} s={0.46} t={t} tilt={14} gazeX={0.9} talk />
      <C uid="k2" look={SIS} x={320} y={1560} s={0.46} t={t} tilt={-14} gazeX={-0.9} />
      <Psst x={230} y={1020} t={t} at={lk} />
      <C uid="k3" look={THIRD} x={720} y={1840} s={0.92} t={t} smile={0.1} brow={-0.6} gazeX={-0.9} tilt={5 * Math.sin(t * 2)} r={t > ar ? [20, 140] : [-6, 8]} />
      {pop(t, ar - 0.2) > 0 && <g transform={`translate(620 600) scale(${pop(t, ar - 0.2)})`}><rect x={-360} y={-140} width={720} height={260} rx={130} fill="#fff" stroke="#5b4b8a" strokeWidth={8} /><circle cx={80} cy={160} r={32} fill="#fff" stroke="#5b4b8a" strokeWidth={8} /><circle cx={120} cy={230} r={18} fill="#fff" stroke="#5b4b8a" strokeWidth={8} /><text y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#5b4b8a" >ARE THEY TALKING</text><text y={60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill="#e2566a" opacity={0.45 + 0.55 * pop(t, me - 0.3)}>ABOUT ME?</text></g>}
    </g>
  );
};
/* S4: speak out loud so everyone hears */
const S_Loud: React.FC<{ t: number }> = ({ t }) => {
  const so = wt(4, "so"), sp = wt(4, "speak"), ev = wt(4, "everyone"), hr = wt(4, "hear");
  const talk = t > sp - 0.1;
  return (
    <g>
      <Park t={t} />
      <C uid="l1" look={KID} x={200} t={t} smile={1} gazeX={0.7} talk={talk && t < ev} r={talk ? [-60, 60] : [-6, 8]} />
      <C uid="l2" look={SIS} x={540} t={t} smile={1} talk={talk && t > ev} />
      <C uid="l3" look={THIRD} x={880} t={t} smile={t > ev ? 1 : 0.3} gazeX={-0.7} brow={0.4} />
      <Bubble x={540} y={430} s={pop(t, so - 0.1)} txt="WHAT CAN WE DO?" w={720} c="#7b61ff" />
      <Bubble x={540} y={590} s={pop(t, sp - 0.1)} txt="SPEAK OUT LOUD! 📣" w={760} c="#ff7a00" />
      {talk && [0, 1, 2].map((i) => { const d = (t * 1.2 + i / 3) % 1; return <circle key={i} cx={540} cy={1150} r={80 + d * 480} fill="none" stroke="#ffb703" strokeWidth={12} opacity={0.6 * (1 - d)} />; })}
      <Sparkles t={t} at={hr} cx={880} cy={1150} n={14} c="#ffd23f" />
    </g>
  );
};
/* S5: come here, play with us too */
const S_Come: React.FC<{ t: number }> = ({ t }) => {
  const cm = wt(5, "come"), pl = wt(5, "play"), too = wt(5, "too");
  const inn = k(t, cm + 0.2, pl + 0.4);
  return (
    <g>
      <Park t={t} />
      <C uid="c1" look={KID} x={200} t={t} smile={1} gazeX={0.9} r={[-70, 60 + 35 * Math.sin(t * 9)]} talk={t < pl + 0.6} />
      <C uid="c2" look={SIS} x={470} t={t} smile={1} gazeX={0.8} r={[-150, -20 + 15 * Math.sin(t * 9)]} />
      <C uid="c3" look={THIRD} x={interp(inn, [0, 1], [930, 790])} y={1800 - (inn > 0 && inn < 1 ? 16 * Math.abs(Math.sin(t * 9)) : 0)} t={t} smile={inn > 0.2 ? 1 : 0.3} gazeX={-0.8} brow={0.5} />
      <Bubble x={540} y={470} s={pop(t, cm - 0.1)} txt="COME HERE!" w={520} c="#2a9d8f" />
      <Bubble x={540} y={630} s={pop(t, pl - 0.1)} txt="PLAY WITH US TOO!" w={720} c="#ff6b9a" />
      {t > pl + 0.3 && <Ball x={540 + 240 * Math.sin(t * 3)} y={1330 - 280 * Math.abs(Math.sin(t * 4))} t={t} />}
      <Sparkles t={t} at={too} cx={780} cy={1150} n={16} c="#ffd23f" />
    </g>
  );
};
/* S6: your turn */
const S_Turn: React.FC<{ t: number }> = ({ t }) => {
  const lo = wt(6, "left"), go = wt(6, "go"), inn = wt(6, "in"), cn = wt(6, "can");
  const wave = Math.sin(t * 8) * 18, all = t > cn - 0.2;
  return (
    <g>
      <Park t={t} />
      <C uid="z1" look={KID} x={200} t={t} smile={1} r={all ? [-150, -30 + wave] : [-6, 8]} />
      <C uid="z2" look={SIS} x={540} t={t} smile={1} r={all ? [-150, -30 + wave] : [-6, 8]} />
      <C uid="z3" look={THIRD} x={880} t={t} smile={1} l={all ? [-150, -30 + wave] : [-6, 8]} />
      <Bubble x={540} y={470} s={pop(t, lo - 0.3)} txt="SOMEONE LEFT OUT?" w={780} c="#7b61ff" />
      <Bubble x={540} y={630} s={pop(t, go - 0.1)} txt="BRING THEM IN!" w={640} c="#2a9d8f" />
      {t > inn && Array.from({ length: 10 }, (_, i) => { const r = rn(i + 77), d = ((t - inn) * 0.5 + r()) % 1; return <Heart key={i} x={180 + r() * 720} y={1150 - d * 500} s={0.5 + r() * 0.5} o={0.75 * (1 - d)} c={i % 2 ? "#ff6b9a" : "#ffd23f"} />; })}
      <Sparkles t={t} at={cn} cx={540} cy={900} n={18} c="#ffd23f" />
    </g>
  );
};
export const KidsAnim1215: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const domeA = b(0), domeB = wt(1, "when") - 0.15;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: domeA, r: (t) => <S_Hook t={t} /> },
    { a: domeA, b: domeB, r: (t) => <S_Dome t={t} /> },
    { a: domeB, b: b(1), r: (t) => <S_Rule t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Until t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Think t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Loud t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Come t={t} /> },
    { a: b(5), b: KIDS1215_DUR + 1, r: (t) => <S_Turn t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1215_DUR - 0.6, KIDS1215_DUR], [0, 1]));
  const dip = Math.max(0, ...[domeA, domeB].map((x) => 1 - Math.abs(t - x) / 0.18));
  const push = 1.022 + 0.02 * Math.sin(t * 0.7);
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1214/dome_s.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: t >= domeA && t < domeB ? "none" : `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2a9d8f", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · NO ONE LEFT OUT</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Sahih al-Bukhari 6290</Card>
      <Card font={FONT} t={t} a={L(2).start + 0.1} b={b(2)} top={300} bg="#7b61ff" size={44}>Kind manners</Card>
      <Card font={FONT} t={t} a={L(6).start + 0.2} b={b(5) + 1.6} top={300} bg="#ff7a00" size={48}>Your turn!</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.93)" size={58} top={1590} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(1), b(2), b(3), b(4), b(5)].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1215kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
