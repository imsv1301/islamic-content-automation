import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1216kids-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, W, H, rn } from "./AnimKit";
import { KID, SIS, Bubble } from "./KidsAnim1212";

/* Islam for Little Ones · 16 Dec 2026 "Yawning manners" (Sahih Muslim 2995a, Hazrat Abu Sa'id al-Khudri Radi Allahu
   Anhu: when one of you yawns, keep a hand over the mouth, for Shaytan enters). Shaytan is never drawn. When He ﷺ is
   mentioned: REAL Green Dome photo only (d1214/dome_s, Wikimedia CC0). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const KIDS1216_DUR = TL.total;
const FONT = "'Baloo 2', 'Montserrat', sans-serif";
/* the hand drawn over the face (the rig draws arms behind the head): sleeve rising from the side, fingers across the mouth */
const CoverHand: React.FC<{ x: number; y?: number; s: number; p: number; look?: Look }> = ({ x, y = 1800, s, p, look = KID }) => p <= 0.02 ? null : (() => {
  const skin = look.skin?.[1] ?? "#c48d66", line = look.skin?.[2] ?? "#a06d4b";
  const hx = interp(p, [0, 1], [190, 18]), hy = interp(p, [0, 1], [-330, -566]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M 150 -440 L ${hx + 62} ${hy + 14}`} stroke={look.topD ?? "#21867a"} strokeWidth={66} strokeLinecap="round" />
      <path d={`M 150 -440 L ${hx + 66} ${hy + 16}`} stroke={look.top ?? "#2a9d8f"} strokeWidth={52} strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(8)`}>
        <rect x={-26} y={-34} width={92} height={68} rx={28} fill={skin} />
        {[-32, -13, 6, 25].map((yy, i) => <rect key={yy} x={-78 + (i === 3 ? 12 : 0)} y={yy} width={74} height={18} rx={9} fill={skin} stroke={line} strokeWidth={2.5} />)}
        <rect x={6} y={-54} width={22} height={50} rx={11} fill={skin} stroke={line} strokeWidth={2.5} transform="rotate(-38 17 -30)" />
      </g>
    </g>
  );
})();

const Bedroom: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="bd16" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffe3b8" /><stop offset="100%" stopColor="#ffd1dc" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#bd16)" />
    <rect x={650} y={700} width={330} height={380} rx={20} fill="#2b3a67" stroke="#fff" strokeWidth={18} />
    <line x1={815} y1={700} x2={815} y2={1080} stroke="#fff" strokeWidth={12} />
    <circle cx={905} cy={790} r={42} fill="#fff1b8" />
    {Array.from({ length: 8 }, (_, i) => { const r = rn(i + 16); return <circle key={i} cx={680 + r() * 270} cy={730 + r() * 300} r={5} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />; })}
    <rect y={1500} width={W} height={420} fill="#d99a6c" />
    <ellipse cx={540} cy={1780} rx={520} ry={120} fill="#7ac7c4" />
    <g transform="translate(150 960)"><rect x={-90} y={0} width={180} height={20} rx={8} fill="#a86b3c" /><rect x={-70} y={-90} width={34} height={90} rx={6} fill="#ff6b9a" /><rect x={-30} y={-70} width={34} height={70} rx={6} fill="#2a9d8f" /><rect x={10} y={-100} width={34} height={100} rx={6} fill="#ffd23f" /></g>
  </g>
);
type K = { uid: string; look: Look; x: number; y?: number; s?: number; t: number; smile?: number; brow?: number; closed?: number; mouth?: number; tilt?: number; nod?: number; l?: [number, number]; r?: [number, number]; gazeX?: number };
const C: React.FC<K> = ({ uid, look, x, y = 1800, s = 0.9, t, smile = 0.8, brow = 0.2, closed = 0, mouth = 0, tilt = 0, nod = 0, gazeX = 0, l = [-6, 8], r = [-6, 8] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Seeker uid={uid} t={t} look={look} blink={blinkAt(t, uid.length + Math.round(x / 90))} smile={smile} brow={brow} closed={closed} gazeX={gazeX} tilt={tilt} nod={nod} mouthOpen={mouth} lArm={l} rArm={r} /></g>
);
/* a kid yawning: eyes shut, head back, mouth wide (a big oval drawn over the rig's mouth) */
const Yawner: React.FC<{ uid: string; x: number; y?: number; s?: number; t: number; y01: number; cover?: number; look?: Look }> = ({ uid, x, y = 1800, s = 0.95, t, y01, cover = 0, look = KID }) => (
  <g>
    <C uid={uid} look={look} x={x} y={y} s={s} t={t} closed={y01} brow={0.8 * y01} smile={0.8 - 0.8 * y01} tilt={-6 * y01} nod={-8 * y01} l={y01 > 0.3 && cover < 0.5 ? [-60 * y01, -20] : [-6, 8]} />
    {cover < 0.6 && y01 > 0.05 && <g transform={`translate(${x} ${y}) scale(${s}) translate(0 ${-640 - 8 * y01}) rotate(${-6 * y01}) scale(1.3)`}><ellipse cx={0} cy={58} rx={12 + 14 * y01} ry={6 + 26 * y01} fill="#3a1a12" /><ellipse cx={0} cy={58 + 18 * y01} rx={10 * y01} ry={6 * y01} fill="#e2566a" /></g>}
    <CoverHand x={x} y={y} s={s} p={cover} look={look} />
  </g>
);
const YawnWord: React.FC<{ x: number; y: number; t: number; at: number }> = ({ x, y, t, at }) => (
  <g transform={`translate(${x} ${y}) scale(${pop(t, at)}) rotate(${4 * Math.sin(t * 5)})`}><text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill="#7b61ff" stroke="#fff" strokeWidth={14} paintOrder="stroke">YAAAWN!</text></g>
);
/* S0 hook */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const hc = wt(0, "comes"), yw = wt(0, "yawn"), wh = wt(0, "what");
  const y01 = k(t, hc - 0.3, yw + 0.3) * (1 - 0.3 * k(t, wh, wh + 0.5));
  return (
    <g>
      <Bedroom t={t} />
      <Yawner uid="h16" x={540} t={t} y01={y01} s={1.05} />
      <YawnWord x={540} y={560} t={t} at={yw - 0.1} />
      <Bubble x={540} y={720} s={pop(t, wh - 0.1)} txt="WHAT SHOULD YOU DO?" w={860} c="#ff7a00" />
    </g>
  );
};
const S_Dome: React.FC<{ t: number }> = ({ t }) => (
  <g>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${100 + i * 120} -40 L ${170 + i * 120} -40 L ${260 + i * 130} 1920 L ${40 + i * 110} 1920 Z`} fill="#fff6d0" opacity={0.05 + 0.04 * Math.sin(t * 1.5 + i)} />)}</g>
);
/* S1b: yawn -> hand over the mouth */
const S_Rule: React.FC<{ t: number }> = ({ t }) => {
  const yw = wt(1, "yawns"), ho = wt(1, "hold"), mo = wt(1, "mouth");
  const cov = k(t, ho - 0.1, ho + 0.6);
  return (
    <g>
      <Bedroom t={t} />
      <Yawner uid="r16k" x={540} t={t} y01={k(t, yw - 0.6, yw)} cover={cov} s={1.05} />
      <YawnWord x={540} y={540} t={t} at={yw - 0.1} />
      <Bubble x={540} y={700} s={pop(t, ho - 0.1)} txt="HAND OVER YOUR MOUTH ✋" w={900} c="#2a9d8f" />
      <Sparkles t={t} at={mo} cx={540} cy={1200} n={14} c="#ffd23f" />
    </g>
  );
};
/* S2: because Shaytan gets in: a locked "door": the covered mouth keeps him out; Shaytan is never drawn */
const S_Why: React.FC<{ t: number }> = ({ t }) => {
  const sh = wt(2, "shaytan"), gin = wt(2, "gets");
  return (
    <g>
      <Bedroom t={t} />
      <C uid="w16k" look={KID} x={540} s={1.05} t={t} smile={0.3} brow={-0.4} />
      <CoverHand x={540} s={1.05} p={1} />
      <Bubble x={540} y={540} s={pop(t, sh - 0.5)} txt="BECAUSE SHAYTAN GETS IN" w={920} c="#7b61ff" fs={52} />
      <g transform={`translate(540 700) scale(${pop(t, gin - 0.1)})`}><circle r={110} fill="#fff" stroke="#e5383b" strokeWidth={14} /><rect x={-46} y={-8} width={92} height={70} rx={14} fill="#e5383b" /><path d="M -28 -8 V -34 A 28 28 0 0 1 28 -34 V -8" stroke="#e5383b" strokeWidth={14} fill="none" /></g>
      <Bubble x={540} y={850} s={pop(t, gin + 0.2)} txt="NO ENTRY!" w={440} c="#e5383b" />
    </g>
  );
};
/* S3: hold it back first */
const S_Hold: React.FC<{ t: number }> = ({ t }) => {
  const tr = wt(3, "try"), hd = wt(3, "hold"), bk = wt(3, "back");
  const puff = k(t, tr, hd) * (1 - k(t, bk + 0.3, bk + 0.7));
  return (
    <g>
      <Bedroom t={t} />
      <C uid="d16k" look={KID} x={540} s={1.05} t={t} closed={0.8 * puff} brow={-0.7 * puff} smile={puff > 0.4 ? 0 : 1} tilt={3 * Math.sin(t * 20) * puff} />
      {puff > 0.3 && [-1, 1].map((d) => <ellipse key={d} cx={540 + d * 92} cy={1800 - 640 * 1.05 + 34} rx={34 * puff} ry={30 * puff} fill="#f2a58c" opacity={0.75} />)}
      <Bubble x={540} y={560} s={pop(t, tr - 0.1)} txt="HOLD IT IN..." w={560} c="#ff7a00" />
      <g transform={`translate(540 760) scale(${pop(t, hd - 0.1)})`}>
        <rect x={-260} y={-40} width={520} height={80} rx={40} fill="#fff" stroke="#2a9d8f" strokeWidth={10} />
        <rect x={-248} y={-28} width={496 * k(t, hd, bk + 0.5)} height={56} rx={28} fill="#2a9d8f" />
      </g>
      <Sparkles t={t} at={bk + 0.4} cx={540} cy={1100} n={14} c="#ffd23f" />
    </g>
  );
};
/* S4: if it still comes: cover */
const S_Cover: React.FC<{ t: number }> = ({ t }) => {
  const st = wt(4, "still"), cm = wt(4, "comes"), cv = wt(4, "cover"), hn = wt(4, "hand");
  return (
    <g>
      <Bedroom t={t} />
      <Yawner uid="c16k" x={320} s={0.82} t={t} y01={k(t, st, cm + 0.2)} cover={k(t, cv - 0.1, cv + 0.4)} />
      <Yawner uid="c16s" x={790} s={0.82} t={t} look={SIS} y01={k(t, st + 0.2, cm + 0.4)} cover={k(t, cv + 0.1, hn + 0.2)} />
      <Bubble x={540} y={540} s={pop(t, st - 0.1)} txt="STILL COMING?" w={620} c="#7b61ff" />
      <Bubble x={540} y={700} s={pop(t, cv - 0.1)} txt="COVER YOUR MOUTH!" w={760} c="#2a9d8f" />
      <Sparkles t={t} at={hn} cx={320} cy={1230} n={12} c="#ffd23f" />
      <Sparkles t={t} at={hn + 0.2} cx={790} cy={1230} n={12} c="#ffd23f" />
    </g>
  );
};
/* S5: no loud noises, no big open mouth */
const Stop: React.FC<{ x: number; y: number; s: number; label: string; children: React.ReactNode }> = ({ x, y, s, label, children }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={170} fill="#fff" />{children}<circle r={170} fill="none" stroke="#e5383b" strokeWidth={28} /><line x1={-118} y1={-118} x2={118} y2={118} stroke="#e5383b" strokeWidth={28} /><rect x={-190} y={200} width={380} height={90} rx={45} fill="#e5383b" /><text y={262} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#fff">{label}</text></g>
);
const S_Quiet: React.FC<{ t: number }> = ({ t }) => {
  const lo = wt(5, "loud"), bg = wt(5, "big"), mo = wt(5, "mouth");
  return (
    <g>
      <Bedroom t={t} />
      <C uid="q16k" look={KID} x={540} s={0.82} t={t} smile={1} />
      <Stop x={290} y={760} s={pop(t, lo - 0.2)} label="LOUD NOISE">
        <path d="M -80 -30 h 40 l 60 -50 v 160 l -60 -50 h -40 Z" fill="#2b2d42" />{[40, 80].map((r) => <path key={r} d={`M ${40 + r * 0.3} ${-r * 0.7} q ${r * 0.5} ${r * 0.7} 0 ${r * 1.4}`} stroke="#2b2d42" strokeWidth={12} fill="none" />)}
      </Stop>
      <Stop x={790} y={760} s={pop(t, Math.min(bg, mo) - 0.2)} label="WIDE OPEN"><ellipse rx={62} ry={84} fill="#3a1a12" /><ellipse cy={48} rx={38} ry={26} fill="#e2566a" /></Stop>
    </g>
  );
};
/* S6: your turn */
const S_Turn: React.FC<{ t: number }> = ({ t }) => {
  const nx = wt(6, "next"), sm = wt(6, "show"), hu = wt(6, "hand"), cv = wt(6, "covered"), wd = wt(6, "well");
  const cov = k(t, hu - 0.1, hu + 0.3) * (1 - k(t, wd - 0.1, wd + 0.3));
  const wave = Math.sin(t * 8) * 18, all = t > wd;
  const arm = (): [number, number] => all ? [-150, -30 + wave] : [-6, 8];
  return (
    <g>
      <Bedroom t={t} />
      <C uid="z16k" look={KID} x={310} s={0.82} t={t} smile={1} r={arm()} />
      <C uid="z16s" look={SIS} x={780} s={0.82} t={t} smile={1} r={arm()} />
      <CoverHand x={310} s={0.82} p={cov} />
      <CoverHand x={780} s={0.82} p={cov} look={SIS} />
      <Bubble x={540} y={520} s={pop(t, nx - 0.1)} txt="NEXT TIME YOU YAWN..." w={860} c="#7b61ff" />
      <Bubble x={540} y={680} s={pop(t, sm - 0.1)} txt="SHOW ME! ✋" w={520} c="#ff7a00" />
      <Bubble x={540} y={840} s={pop(t, cv - 0.1)} txt="MOUTH COVERED!" w={660} c="#2a9d8f" />
      <Sparkles t={t} at={wd} cx={540} cy={900} n={20} c="#ffd23f" />
    </g>
  );
};
export const KidsAnim1216: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const domeA = b(0), domeB = wt(1, "when") - 0.15;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode }[] = [
    { a: 0, b: domeA, r: (t) => <S_Hook t={t} /> },
    { a: domeA, b: domeB, r: (t) => <S_Dome t={t} /> },
    { a: domeB, b: b(1), r: (t) => <S_Rule t={t} /> },
    { a: b(1), b: b(2), r: (t) => <S_Why t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Hold t={t} /> },
    { a: b(3), b: b(4), r: (t) => <S_Cover t={t} /> },
    { a: b(4), b: b(5), r: (t) => <S_Quiet t={t} /> },
    { a: b(5), b: KIDS1216_DUR + 1, r: (t) => <S_Turn t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [KIDS1216_DUR - 0.6, KIDS1216_DUR], [0, 1]));
  const dip = Math.max(0, ...[domeA, domeB].map((x) => 1 - Math.abs(t - x) / 0.18));
  const push = 1.022 + 0.02 * Math.sin(t * 0.7);
  const dome = t >= domeA && t < domeB;
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {dome && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile("d1214/dome_s.jpg")} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.02 + 0.1 * k(t, domeA, domeB)})` }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, transform: dome ? "none" : `scale(${push})` }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "#2a9d8f", color: "#fff", borderRadius: 40, padding: "12px 28px", fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: "0.08em" }}>ISLAM FOR LITTLE ONES · YAWNING</span>
      </div>
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={300}>Sahih Muslim 2995</Card>
      <Card font={FONT} t={t} a={L(6).start + 0.2} b={b(5) + 1.6} top={300} bg="#ff7a00" size={48}>Your turn!</Card>
      <Captions t={t} TL={TL} font={FONT} hi="#ff7a00" base="#9aa0b5" done="#2b2d42" bg="rgba(255,255,255,0.93)" size={58} top={1590} />
      <AbsoluteFill style={{ background: "#fff6e8", opacity: Math.max(0, ...[b(1), b(2), b(3), b(4), b(5)].map((x) => 1 - Math.abs(t - x) / 0.16)) }} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1216kids-mix.m4a")} />}
    </AbsoluteFill>
  );
};
