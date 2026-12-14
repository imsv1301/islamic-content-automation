import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1214kids-timing.json";
import { Seeker, interp, blinkAt } from "../qawwali/anim/Seeker";
import { k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";
import { KID, SIS, MUM, Bubble, Kitchen } from "./KidsAnim1212";

/* Islam for Little Ones · 14 Dec 2026 "Knock, knock! Ask before you come in" (Sahih al-Bukhari 6245, Hazrat Abu Sa'id
   al-Khudri Radi Allahu Anhu). Ordinary kids and family with faces. When he ﷺ is mentioned: REAL Green Dome photo only
   (d1214/dome_m, Wikimedia CC0). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1214_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";

const Outside: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="ot14" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8fd0ff" /><stop offset="100%" stopColor="#eaf8ff" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#ot14)" />
    {[0, 1].map((i) => <g key={i} transform={`translate(${((t * (22 + i * 8) + i * 560) % 1400) - 200} ${300 + i * 130})`}><ellipse rx={100} ry={38} fill="#fff" /><ellipse cx={55} cy={-20} rx={66} ry={38} fill="#fff" /></g>)}
    <rect x={330} y={440} width={750} height={1040} fill="#f4c38b" />
    <path d="M 290 460 L 705 250 L 1120 460 Z" fill="#c75a3f" />
    <rect x={380} y={620} width={150} height={170} rx={14} fill="#9ad8ff" stroke="#fff" strokeWidth={12} />
    <rect y={1480} width={W} height={440} fill="#8fd18a" />
    <g transform="translate(110 1470)"><rect x={-18} y={-170} width={36} height={200} fill="#9a5c2c" /><circle cy={-220 + 4 * Math.sin(t * 2)} r={100} fill="#4caf63" /></g>
  </g>
);
/* door frame at x, floor y; open 0..1 */
const Door: React.FC<{ x: number; y: number; open?: number; c?: string; shake?: number; inner?: React.ReactNode }> = ({ x, y, open = 0, c = "#2a9d8f", shake = 0, inner }) => (
  <g transform={`translate(${x + shake} ${y})`}>
    <rect x={-190} y={-740} width={380} height={740} rx={20} fill="#8a5a2a" />
    <rect x={-165} y={-715} width={330} height={715} fill="#ffe7a8" />
    {open > 0.5 && inner}
    <g transform={`translate(-165 0) scale(${1 - 0.82 * open} 1) translate(165 0)`}>
      <rect x={-165} y={-715} width={330} height={715} rx={8} fill={c} />
      <rect x={-125} y={-665} width={250} height={270} rx={18} fill="none" stroke="#ffffff55" strokeWidth={12} />
      <rect x={-125} y={-340} width={250} height={280} rx={18} fill="none" stroke="#ffffff55" strokeWidth={12} />
      <circle cx={110} cy={-360} r={26} fill="#ffd23f" />
    </g>
  </g>
);
/* little knock bursts beside the fist */
const Knock: React.FC<{ t: number; at: number; x: number; y: number }> = ({ t, at, x, y }) => {
  const d = t - at;
  if (d < 0 || d > 0.55) return null;
  return <g transform={`translate(${x} ${y}) scale(${pop(t, at, 0.2)})`} opacity={1 - d / 0.55}>{[-40, 0, 40].map((a) => <line key={a} x1={-40 * Math.cos(a / 57)} y1={40 * Math.sin(a / 57)} x2={-95 * Math.cos(a / 57)} y2={95 * Math.sin(a / 57)} stroke="#ff7a00" strokeWidth={14} strokeLinecap="round" />)}<text x={-40} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill="#ff7a00">KNOCK!</text></g>;
};
const tap = (t: number, ats: number[]) => { const a = ats.find((x) => t > x - 0.12 && t < x + 0.22); return a ? 1 - Math.abs(t - a - 0.02) / 0.2 : 0; };
/* the kid at a door; right arm (screen right) knocks on it */
const Knocker: React.FC<{ t: number; uid: string; x?: number; y?: number; s?: number; ats?: number[]; smile?: number; up?: boolean; gazeX?: number }> = ({ t, uid, x = 330, y = 1760, s = 0.82, ats = [], smile = 0.8, up, gazeX = 0.8 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Seeker uid={uid} t={t} look={KID} blink={blinkAt(t, uid.length)} smile={smile} brow={0.4} gazeX={gazeX} rArm={up ? [-100 + 22 * tap(t, ats), -50] : [-6, 8]} lArm={[-6, 8]} /></g>
);
/* S0: knock, knock... do you just walk in? */
const S_Walk: React.FC<{ t: number }> = ({ t }) => {
  const k1 = wt(0, "knock"), k2 = wt(0, "knock", 1), ju = wt(0, "just"), wa = wt(0, "walk");
  const go = k(t, ju, wa + 0.5);
  return (
    <g>
      <Outside t={t} />
      <Door x={720} y={1600} open={k(t, ju, ju + 0.35)} />
      <Knocker t={t} uid="k14a" x={interp(go, [0, 1], [360, 640])} y={1760 - (go > 0 && go < 1 ? 14 * Math.abs(Math.sin(t * 9)) : 0)} ats={[k1, k2]} up={t < ju} smile={1} />
      <Knock t={t} at={k1} x={520} y={1180} />
      <Knock t={t} at={k2} x={520} y={1080} />
      <Bubble x={540} y={560} s={pop(t, wa - 0.1)} txt="JUST WALK IN?" w={620} c="#e2566a" />
      <Bubble x={540} y={720} s={pop(t, wa + 0.35)} txt="?" w={180} c="#7b61ff" fs={80} />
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
/* S1b: up to three times; no answer -> go back */
const S_Count: React.FC<{ t: number }> = ({ t }) => {
  const th = wt(1, "three"), no = wt(1, "one"), go = wt(1, "back");
  const ats = [th - 0.5, th - 0.1, th + 0.3];
  const back = k(t, go - 0.5, go + 0.5);
  return (
    <g>
      <Outside t={t} />
      <Door x={720} y={1600} />
      <Knocker t={t} uid="k14b" x={interp(back, [0, 1], [430, 170])} ats={ats} up={t < no} smile={t > go ? 1 : 0.6} gazeX={back > 0.1 ? -0.8 : 0.8} />
      {ats.map((a, i) => <g key={i} transform={`translate(${300 + i * 240} 620) scale(${pop(t, a)})`}><circle r={90} fill="#ffd23f" stroke="#e0a030" strokeWidth={10} /><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96} fill="#2b2d42">{i + 1}</text></g>)}
      <Bubble x={720} y={790} s={pop(t, no - 0.1)} txt="NO ANSWER?" w={520} c="#7b61ff" />
      <Bubble x={320} y={950} s={pop(t, go - 0.15)} txt="← GO BACK" w={460} c="#2a9d8f" />
    </g>
  );
};
/* S2: knock gently + salam + may I come in? */
const S_Gentle: React.FC<{ t: number }> = ({ t }) => {
  const kn = wt(2, "knock"), ge = wt(2, "gently"), sa = wt(2, "assalamu"), ma = wt(2, "may");
  return (
    <g>
      <Outside t={t} />
      <Door x={720} y={1600} />
      <Knocker t={t} uid="k14c" x={410} ats={[kn, ge]} up={t < sa - 0.2} smile={1} />
      <Knock t={t} at={kn} x={545} y={1180} />
      <Knock t={t} at={ge} x={545} y={1090} />
      <Bubble x={540} y={520} s={pop(t, sa - 0.1)} txt="ASSALAMU ALAIKUM!" w={820} c="#2a9d8f" />
      <Bubble x={540} y={680} s={pop(t, ma - 0.1)} txt="MAY I COME IN?" w={680} c="#ff7a00" />
      <Sparkles t={t} at={sa} cx={540} cy={520} n={14} c="#ffd23f" />
    </g>
  );
};
const Timer: React.FC<{ x: number; y: number; p: number; s: number }> = ({ x, y, p, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={120} fill="#fff" stroke="#2b2d42" strokeWidth={14} /><path d={`M 0 0 L 0 -96 A 96 96 0 ${p > 0.5 ? 1 : 0} 1 ${96 * Math.sin(p * 6.283)} ${-96 * Math.cos(p * 6.283)} Z`} fill="#8ecae6" /><line x1={0} y1={0} x2={82 * Math.sin(p * 6.283)} y2={-82 * Math.cos(p * 6.283)} stroke="#e2566a" strokeWidth={14} strokeLinecap="round" /></g>
);
/* S3: wait a little, then knock again: one, two, three */
const S_Wait: React.FC<{ t: number }> = ({ t }) => {
  const wa = wt(3, "wait"), ag = wt(3, "again"), o = wt(3, "one"), tw = wt(3, "two"), th = wt(3, "three");
  return (
    <g>
      <Outside t={t} />
      <Door x={720} y={1600} />
      <Knocker t={t} uid="k14d" x={410} ats={[o, tw, th]} up={t > ag - 0.2} smile={0.8} gazeX={t < ag ? 0 : 0.8} />
      {t < ag - 0.1 && <Timer x={540} y={600} s={pop(t, wa - 0.1)} p={k(t, wa, ag - 0.1) * 0.95} />}
      {[o, tw, th].map((a, i) => <g key={i}><Knock t={t} at={a} x={545} y={1150} /><g transform={`translate(${300 + i * 240} 600) scale(${pop(t, a - 0.05)})`}><circle r={90} fill="#ffd23f" stroke="#e0a030" strokeWidth={10} /><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96} fill="#2b2d42">{i + 1}</text></g></g>)}
    </g>
  );
};
/* S4: no answer; that is okay; wave and come back later */
const S_Later: React.FC<{ t: number }> = ({ t }) => {
  const no = wt(4, "no"), ok = wt(4, "okay"), up = wt(4, "upset"), cb = wt(4, "come");
  const go = k(t, cb - 0.2, L(4).end + 0.4);
  return (
    <g>
      <Outside t={t} />
      <Door x={720} y={1600} />
      <g transform={`translate(${interp(go, [0, 1], [420, 200])} ${1760 - (go > 0 && go < 1 ? 12 * Math.abs(Math.sin(t * 8)) : 0)}) scale(0.82)`}><Seeker uid="k14e" t={t} look={KID} blink={blinkAt(t, 3)} smile={t > ok ? 1 : 0.1} brow={t > ok ? 0.4 : -0.3} gazeX={t > cb ? -0.7 : 0.4} rArm={go > 0.2 ? [-150, -30 + 18 * Math.sin(t * 9)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Bubble x={720} y={640} s={pop(t, no - 0.1)} txt="NO ANSWER..." w={520} c="#7b61ff" />
      <Bubble x={320} y={800} s={pop(t, ok - 0.2)} txt="THAT'S ALRIGHT!" w={620} c="#2a9d8f" />
      <Bubble x={540} y={960} s={pop(t, cb - 0.1)} txt="COME BACK LATER" w={700} c="#ff7a00" />
      <Hearts t={t} at={up} />
    </g>
  );
};
const Hearts: React.FC<{ t: number; at: number; n?: number; cy?: number }> = ({ t, at, n = 8, cy = 1150 }) => t < at ? null : (
  <g>{Array.from({ length: n }, (_, i) => { const r = rn(i + 77), d = ((t - at) * 0.5 + r()) % 1; return <Heart key={i} x={180 + r() * 720} y={cy - d * 600} s={0.5 + r() * 0.5} o={0.75 * (1 - d) * k(t, at, at + 0.3)} c={i % 2 ? "#ff6b9a" : "#ffd23f"} />; })}</g>
);
/* S5: at home: knock before opening a closed door; sister says come in */
const S_Home: React.FC<{ t: number }> = ({ t }) => {
  const ho = wt(5, "home"), kn = wt(5, "knock"), cl = wt(5, "closed"), dr = wt(5, "door");
  const open = k(t, dr + 0.15, dr + 0.6);
  return (
    <g>
      <Kitchen t={t} />
      <Door x={720} y={1600} open={open} c="#ff8fab" inner={<g transform="translate(40 0) scale(0.7)"><Seeker uid="s14f" t={t} look={SIS} blink={blinkAt(t, 5)} smile={1} gazeX={-0.8} rArm={[-150, -30 + 16 * Math.sin(t * 9)]} lArm={[-6, 8]} /></g>} />
      <Knocker t={t} uid="k14f" x={390} ats={[kn, kn + 0.35]} up={t < dr} smile={1} />
      <Knock t={t} at={kn} x={545} y={1180} />
      <Bubble x={540} y={520} s={pop(t, ho - 0.1)} txt="AT HOME TOO!" w={580} c="#2a9d8f" />
      <Bubble x={300} y={680} s={pop(t, cl - 0.1)} txt="KNOCK FIRST" w={500} c="#ff7a00" />
      <Bubble x={780} y={760} s={pop(t, dr + 0.4)} txt="COME IN!" w={360} c="#ff6b9a" />
    </g>
  );
};
/* S6: your turn: knock and give salam; Mum and kids wave */
const S_Turn: React.FC<{ t: number }> = ({ t }) => {
  const po = wt(6, "politely"), k1 = wt(6, "knock", 1), k2 = wt(6, "knock", 2), sa = wt(6, "assalamu");
  const wave = Math.sin(t * 8) * 18, all = t > sa - 0.15;
  return (
    <g>
      <Kitchen t={t} />
      <g transform="translate(220 1780) scale(0.8)"><Seeker uid="s14g" t={t} look={SIS} blink={blinkAt(t, 9)} smile={1} rArm={all ? [-150, -30 + wave] : [-6, 8]} lArm={[-6, 8]} /></g>
      <g transform="translate(860 1780) scale(0.82)"><Seeker uid="m14g" t={t} look={MUM} blink={blinkAt(t, 12)} smile={1} lArm={all ? [-150, -30 + wave] : [-6, 8]} rArm={[-6, 8]} /></g>
      <g transform="translate(540 1810) scale(0.9)"><Seeker uid="k14g" t={t} look={KID} blink={blinkAt(t, 13)} smile={1} brow={0.5} lArm={t < sa - 0.15 ? [20 - 25 * tap(t, [k1, k2]), 135] : [-150, -30 + wave]} rArm={[-6, 8]} tilt={3 * Math.sin(t * 3)} /></g>
      <Knock t={t} at={k1} x={680} y={1180} />
      <Knock t={t} at={k2} x={680} y={1090} />
      <Bubble x={540} y={560} s={pop(t, po - 0.2)} txt="CAN YOU?" w={440} c="#7b61ff" />
      <Bubble x={540} y={720} s={pop(t, sa - 0.1)} txt="ASSALAMU ALAIKUM!" w={820} c="#2a9d8f" />
      <Hearts t={t} at={sa} n={12} />
      <Sparkles t={t} at={sa} cx={540} cy={900} n={18} c="#ffd23f" />
    </g>
  );
};
export const KidsAnim1214: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const domeA = b(0), domeB = wt(1, "if") - 0.15;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: domeA, r: (t) => <S_Walk t={t} /> },
    { a: domeA, b: domeB, r: (t) => <S_Dome t={t} /> },
    { a: domeB, b: b(1), r: (t) => <S_Count t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Gentle t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Wait t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Later t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Home t={t} /> },
    { a: b(5), b: KIDS1214_DUR + 1, r: (t) => <S_Turn t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1214_DUR - 0.6, KIDS1214_DUR], [0, 1]));
  const dip = Math.max(0, ...[domeA, domeB].map((x) => 1 - Math.abs(t - x) / 0.18));
  const push = 1 + 0.02 * Math.sin(t * 0.7);
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {t >= domeA && t < domeB && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1214/dome_m.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: t >= domeA && t < domeB ? "none" : `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2a9d8f", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · KNOCK FIRST</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Sahih al-Bukhari 6245</Card>
      <Card font={FONT} t={t} a={L(2).start + 0.1} b={b(2)} top={300} bg="#7b61ff" size={44}>Good manners</Card>
      <Card font={FONT} t={t} a={L(6).start + 0.2} b={b(5) + 1.6} top={300} bg="#ff7a00" size={48}>Your turn!</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.93)" size={58} top={1590} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(1), b(2), b(3), b(4), b(5)].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1214kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
