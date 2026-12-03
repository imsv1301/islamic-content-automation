import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/saarenabian-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Stars, Glow, PETAL, burst, k, flick } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";

/* Mehfil-e-Sama qawwali · 2 Dec 2026 · "Saare Nabiyan Da Nabi" (Ustad Nusrat Fateh Ali Khan; vXWKT22zv-8, clip 108.9-169.8 s:
   the refrain "Saare nabiyan da nabi tu, imam sohniyan / tere duroodan de salam sohniyan" twice, the verse "kinne aaye, aaya
   koi tere ni misaal da / lab kholiya ... tere naal da", the refrain once more; starts after the instrumental break and ends
   on the refrain before the next verse).
   Modern kalam (Punjabi) -> NO lyric lines on screen, only clearly heard refrain words (p >= 0.5) + credits; the animation acts
   out the meaning. The Prophet ﷺ is NEVER drawn or shown as a figure, light-figure or star: only his blessed name in gold
   calligraphy high in the sky. No other prophet is depicted or symbolised. Ordinary people with faces only, kept small and
   to the side, never under the name. No halo behind any head; no spinning text. Silent render; audio is added in naat.yml. */
export const SAARE_DUR = 60.9;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
export const SEEK: Look = { beard: false, cap: "#2f4a6b", top: "#3f6e8c", topD: "#30566e", pants: "#1d2333", shawl: false, hair: "#1f1510" };
export const POOR: Look[] = [
  { beard: true, cap: "#f4efe6", top: "#7a4a3a", topD: "#5e392c", pants: "#2a2420", shawl: false, hair: "#1a120c", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] },
  { beard: false, cap: null, hijab: "#2e6b4a", top: "#4a8a6a", topD: "#3a6e54", shawl: false, long: true, skin: ["#f0c9a4", "#d9a982", "#b8865f"] },
  { kid: true, beard: false, cap: "#ffffff", top: "#c0563a", topD: "#9b4430", pants: "#3a4250", shawl: false, hair: "#1a120c" },
  { beard: false, cap: null, top: "#6b4a8a", topD: "#52386b", pants: "#1d2333", shawl: false, hair: "#2a1d14", skin: ["#8a5d3a", "#6e4a2e", "#553820"] },
  { beard: false, cap: null, hijab: "#8a3b4f", top: "#c0788a", topD: "#9b5a6b", shawl: false, long: true, skin: ["#c99a72", "#ad7c55", "#8a5d3a"] },
];
const GROUPS: G[] = [
  { a: 11.6, b: 14.0, words: [{ w: "SALAAM", t: 11.9, big: true, gold: true }, { w: "SOHNIYAN", t: 13.0, hold: 13.9 }] },
  { a: 14.05, b: 21.5, words: [{ w: "SAARE NABIYAN", t: 14.1 }, { w: "DA NABI", t: 15.5, big: true, gold: true }, { w: "IMAAM", t: 16.8, big: true }, { w: "SOHNIYAN", t: 17.3, gold: true, hold: 21.2 }] },
  { a: 23.4, b: 28.6, words: [{ w: "NABIYAN", t: 23.6 }, { w: "TU IMAAM", t: 25.3, big: true, gold: true }, { w: "SOHNIYAN", t: 26.2, hold: 28.4 }] },
  { a: 31.4, b: 36.4, words: [{ w: "AAYA KOI", t: 31.6, big: true }, { w: "MISAAL DA?", t: 33.7, gold: true, hold: 36.2 }] },
  { a: 45.8, b: 50.6, words: [{ w: "NABI", t: 46.0, big: true, gold: true }, { w: "IMAAM", t: 47.1, big: true }, { w: "SOHNIYAN", t: 47.5, hold: 50.4 }] },
  { a: 52.2, b: 55.2, words: [{ w: "SOHNIYAN", t: 52.4, gold: true, hold: 55.0 }] },
];
const CREDIT: Credit = { title: ["Saare Nabiyan", "Da Nabi"], kalam: "QAWWALI", artist: "USTAD NUSRAT FATEH ALI KHAN", rights: "AUDIO © ORIGINAL PUBLISHER · SHARED WITH CREDIT" };

export const Night: React.FC<{ t: number; dawn?: number; id: string }> = ({ t, dawn = 0, id }) => (
  <g>
    <defs><linearGradient id={`sn${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dawn > 0.5 ? "#e89a64" : "#080a1e"} /><stop offset="65%" stopColor={dawn > 0.5 ? "#ffe0b0" : "#1f2244"} /><stop offset="100%" stopColor="#16141c" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#sn${id})`} />
    <Stars t={t} o={1 - dawn} />
  </g>
);
/* a narrow old lane: two rows of houses, lamp brackets; lit = 0..1 how many lamps are burning */
export const Lane: React.FC<{ t: number; lit: number; id: string; dawn?: number }> = ({ t, lit, id, dawn = 0 }) => (
  <g>
    <Night t={t} id={id} dawn={dawn} />
    {[[0, 640, 260, 900], [820, 600, 260, 940], [230, 820, 170, 700], [680, 800, 170, 720]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill={dawn > 0.5 ? "#8a6a4a" : "#1a1424"} /><rect x={x + w * 0.3} y={y + 120} width={w * 0.4} height={110} rx={w * 0.2} fill="#ffcf7a" opacity={0.08 + 0.4 * lit * flick(t, i)} /></g>)}
    <path d="M 0 1500 L 1080 1500 L 1080 1920 L 0 1920 Z" fill={dawn > 0.5 ? "#7a5a3a" : "#14111a"} />
    {[150, 930, 330, 750].map((x, i) => { const on = lit > i / 4 ? 1 : 0; return <g key={i} transform={`translate(${x} ${i < 2 ? 900 : 1020})`}><path d="M -24 0 L 24 0 L 18 60 L -18 60 Z" fill="#5a3b22" /><path d="M -14 8 L 14 8 L 10 52 L -10 52 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i + 5)} />{on > 0 && <Glow id={`sl2${id}${i}`} cx={0} cy={30} r={220} c="#ffb547" o={0.45} />}</g>; })}
  </g>
);
export const Calli: React.FC<{ x: number; y: number; o: number; pulse: number; size?: number }> = ({ x, y, o, pulse, size = 170 }) => o <= 0 ? null : (
  <text x={x} y={y} textAnchor="middle" fontFamily="Amiri" fontSize={size} fill="#f2c46b" opacity={o} style={{ filter: `drop-shadow(0 0 ${10 + 16 * pulse}px #ffcf6a)` }}>مُحَمَّد ﷺ</text>
);
export const Man: React.FC<{ t: number; pulse: number; uid: string; x?: number; y?: number; s?: number; closed?: number; gazeY?: number; gazeX?: number; smile?: number; brow?: number; tear?: number; nod?: number; lArm?: [number, number]; rArm?: [number, number]; wide?: number; walk?: number; look?: Look; shawlLift?: number }> = ({ t, pulse, uid, x = 540, y = 1860, s = 0.62, closed = 0, gazeY = 0, gazeX = 0, smile = 0.3, brow = 0, tear = 0, nod = 0, lArm = [-6, 8], rArm = [-6, 8], wide = 0, walk, look = SEEK, shawlLift }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Seeker uid={uid} t={t} look={look} blink={blinkAt(t, uid.length + 3)} closed={closed} wide={wide} gazeX={gazeX} gazeY={gazeY} smile={smile} brow={brow} tear={tear} nod={nod + 2 * pulse + 2 * Math.sin(t * 1.6)} lArm={lArm} rArm={rArm} walk={walk} shawlLift={shawlLift} /></g>
);
const Blanket: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M -120 -60 Q 0 -90 120 -60 L 110 70 Q 0 90 -110 70 Z" fill="#2e6b4a" stroke="#1f4a33" strokeWidth={6} />{[-60, 0, 60].map((dx) => <line key={dx} x1={dx} y1={-70} x2={dx} y2={78} stroke="#f2c46b" strokeWidth={5} opacity={0.6} />)}</g>
);

/* A 0-13.6 night mehfil courtyard: lamps come on along the arches on the beat; a young listener sits to the side; on "salaam"
   he places his hand on his heart and bows; petals */
export const Court: React.FC<{ t: number; id: string; lit: number; dawn?: number }> = ({ t, id, lit, dawn = 0 }) => (
  <g>
    <Night t={t} id={id} dawn={dawn} />
    {[0, 1, 2, 3, 4].map((i) => { const x = 20 + i * 215; return <g key={i}><path d={`M ${x} 1500 L ${x} 1020 Q ${x + 100} 900 ${x + 200} 1020 L ${x + 200} 1500 Z`} fill={dawn > 0.5 ? "#c8a27a" : "#1c1626"} stroke={dawn > 0.5 ? "#a8825a" : "#2c2436"} strokeWidth={10} />
      <g transform={`translate(${x + 100} 1060)`}><line x1={0} y1={-60} x2={0} y2={0} stroke="#5a3b22" strokeWidth={3} /><path d="M -18 0 L 18 0 L 13 44 L -13 44 Z" fill="#8a5a2a" /><path d="M -10 6 L 10 6 L 7 38 L -7 38 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * (lit > i / 5 ? 1 : 0) * flick(t, i)} />{lit > i / 5 && <Glow id={`ct${id}${i}`} cx={0} cy={22} r={170} c="#ffb547" o={0.45} />}</g></g>; })}
    <rect y={1500} width={W} height={420} fill={dawn > 0.5 ? "#b08a62" : "#17131d"} />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={0} y1={1540 + i * 70} x2={W} y2={1540 + i * 70} stroke="#000" strokeOpacity={0.15} strokeWidth={3} />)}
  </g>
);
const S_Mehfil: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const lit = k(t, 1.0, 10.0), bow = k(t, 11.7, 12.6);
  return (
    <g>
      <Court t={t} id="a" lit={lit} />
      <Man t={t} pulse={pulse} uid="sn1" x={260} y={1880} s={0.55} gazeX={0.5} gazeY={-0.5 + 0.8 * bow} closed={bow > 0.5 ? 0.7 : 0} smile={0.5} nod={8 * bow} rArm={bow > 0.2 ? [40, 115] : [-20, 140]} lArm={[-20, 140]} />
      <Man t={t} pulse={pulse} uid="sn2" look={POOR[0]} x={820} y={1880} s={0.5} gazeX={-0.4} gazeY={-0.4} smile={0.6} closed={t > 8 ? 0.6 : 0} rArm={[-20, 140]} lArm={[-20, 140]} />
      {burst(t, 4.2, 540, 1100, 12, 2101)}
      {burst(t, 11.9, 260, 1450, 14, 2102)}
    </g>
  );
};
/* B 13.6-28.6 the blessed name in gold high in the sky; ordinary people from many lands in two rows lift their hands to their
   hearts on "imaam" and "salaam"; petal bursts on the words */
const S_Many: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const nm = k(t, 14.0, 15.6);
  const ROW = [{ l: POOR[1], x: 120, s: 0.42 }, { l: POOR[3], x: 330, s: 0.46 }, { l: POOR[0], x: 750, s: 0.46 }, { l: POOR[4], x: 960, s: 0.42 }];
  const ROW2 = [{ l: SEEK, x: 230, s: 0.56 }, { l: POOR[4], x: 540, s: 0.5 }, { l: POOR[3], x: 850, s: 0.56 }];
  return (
    <g>
      <Night t={t} id="b" />
      <Glow id="nmB" cx={540} cy={470} r={360} c="#ffcf6a" o={0.32 * nm} />
      <Calli x={540} y={540} o={nm} pulse={pulse} size={190} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${540 + (i - 4.5) * 40} 620 L ${540 + (i - 4.5) * 190} 1500`} stroke="#ffe8b0" strokeWidth={6} opacity={0.06 * nm * (0.7 + 0.3 * Math.sin(t * 2 + i))} />)}
      <path d="M 0 1420 Q 540 1380 1080 1420 L 1080 1920 L 0 1920 Z" fill="#17131d" />
      {ROW.map((p, i) => <Man key={i} t={t} pulse={pulse} uid={`sb${i}`} look={p.l} x={p.x} y={1640} s={p.s} gazeY={-0.6} gazeX={(1.5 - i) * 0.2} smile={0.6} closed={t > 17 && t < 21 ? 0.6 : 0} rArm={t > 16.6 + i * 0.2 ? [40, 115] : [-20, 140]} lArm={[-6, 8]} />)}
      {ROW2.map((p, i) => <Man key={i} t={t} pulse={pulse} uid={`sc${i}`} look={p.l} x={p.x} y={1890} s={p.s} gazeY={-0.6} gazeX={(1 - i) * 0.3} smile={0.7} tear={i === 0 ? k(t, 25.3, 26.5) : 0} rArm={t > 24.8 + i * 0.3 ? [40, 115] : [-20, 140]} lArm={[-20, 140]} />)}
      {burst(t, 15.5, 260, 760, 14, 2201)}
      {burst(t, 16.8, 820, 760, 12, 2202)}
      {burst(t, 25.3, 540, 820, 14, 2203)}
    </g>
  );
};
/* C 28.6-44.2 "kinne aaye, aaya koi tere ni misaal da": the young seeker walks a long desert road at night past many little
   roadside lamps; he looks from lamp to lamp and shakes his head (none is like it); then the gold name rises high above the
   horizon, brighter than everything, and he stops, hand on heart */
const S_Road: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const walk = k(t, 28.8, 38.5), rise = k(t, 37.0, 40.5);
  const shake = t > 33.6 && t < 36 ? 10 * Math.sin((t - 33.6) * 10) : 0;
  return (
    <g>
      <Night t={t} id="c" />
      <Glow id="nmC" cx={540} cy={interp(rise, [0, 1], [900, 560])} r={380} c="#ffcf6a" o={0.4 * rise} />
      <Calli x={540} y={interp(rise, [0, 1], [980, 640])} o={rise} pulse={pulse} size={170} />
      <path d="M 0 1100 Q 300 1060 540 1080 T 1080 1070 L 1080 1920 L 0 1920 Z" fill="#3a2a1e" />
      <path d="M 470 1085 L 610 1085 L 900 1920 L 180 1920 Z" fill="#2a1f18" />
      {Array.from({ length: 7 }, (_, i) => { const z = ((i / 7 + walk * 0.9) % 1), y = 1100 + z * z * 800, sc = 0.2 + z * 1.1, side = i % 2 ? 1 : -1; const x = 540 + side * (90 + z * 520); return <g key={i} transform={`translate(${x} ${y}) scale(${sc})`} opacity={Math.min(1, z * 4)}><rect x={-6} y={-220} width={12} height={220} fill="#4a3020" /><path d="M -24 -220 L 24 -220 L 18 -170 L -18 -170 Z" fill="#8a5a2a" /><path d="M -14 -214 L 14 -214 L 10 -176 L -10 -176 Z" fill="#ffe2a0" opacity={0.8 * flick(t, i)} /><Glow id={`rl${i}`} cx={0} cy={-195} r={110} c="#ffb547" o={0.35} /></g>; })}
      <Man t={t} pulse={pulse} uid="sr1" x={interp(walk, [0, 1], [180, 280])} y={1880} s={0.62} gazeX={rise > 0.5 ? 0 : Math.sin(t * 0.9) * 0.8} gazeY={-0.3 - 0.5 * rise} nod={shake} smile={0.2 + 0.7 * rise} wide={0.3 * rise} tear={k(t, 41, 42.5)} walk={walk > 0 && walk < 1 ? t * 2.6 : undefined} rArm={rise > 0.6 ? [40, 115] : [-6, 8]} lArm={[-6, 8]} />
      {burst(t, 40.6, 760, 900, 14, 2301)}
    </g>
  );
};
/* D 44.2-60.9 dawn in the courtyard: everyone together, hands on hearts; the name in gold to the top; petals on the beat; end card from 55.5 */
const S_Dawn: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const dawn = k(t, 44.2, 49);
  return (
    <g>
      <Court t={t} id="d" lit={1 - dawn} dawn={dawn} />
      <Calli x={540} y={560} o={k(t, 45, 46.5) * (1 - k(t, 54.8, 55.6))} pulse={pulse} size={150} />
      {[{ l: SEEK, x: 130, s: 0.52 }, { l: POOR[0], x: 330, s: 0.54 }, { l: POOR[1], x: 540, s: 0.5 }, { l: POOR[4], x: 750, s: 0.5 }, { l: POOR[2], x: 940, s: 0.44 }].map((p, i) => (
        <Man key={i} t={t} pulse={pulse} uid={`sd${i}`} look={p.l} x={p.x} y={1890} s={p.s} gazeX={(2 - i) * 0.2} gazeY={-0.4} smile={0.9} closed={t > 50 && i % 2 === 0 ? 0.7 : 0} rArm={t > 46 + i * 0.4 ? [40, 115] : [-6, 8]} lArm={[-6, 8]} />
      ))}
      {[46.0, 47.1, 52.4].map((a, i) => burst(t, a, [260, 820, 540][i], 860, 12, 2400 + i))}
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 2500), dd = ((t - 44) * 0.22 + r()) % 1; return t > 44 && <path key={i} d={PETAL} transform={`translate(${r() * W + Math.sin(t + i) * 40} ${dd * 1600}) rotate(${t * 50 + i * 30})`} fill={i % 3 ? "#c8143c" : "#ff6f8e"} opacity={0.8} />; })}
    </g>
  );
};
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 13.7, r: (t, p) => <S_Mehfil t={t} pulse={p} /> },
  { a: 13.7, b: 28.8, r: (t, p) => <S_Many t={t} pulse={p} /> },
  { a: 28.8, b: 44.2, r: (t, p) => <S_Road t={t} pulse={p} /> },
  { a: 44.2, b: SAARE_DUR + 1, r: (t, p) => <S_Dawn t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1202: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.6], [1, 0]), interp(t, [SAARE_DUR - 1.0, SAARE_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.02 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
        <defs><radialGradient id="vig02" cx="50%" cy="46%" r="75%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.5} /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#vig02)" />
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,6,16,0.2) 0%, rgba(10,6,16,0.82) 32%, rgba(10,6,16,0.82) 58%, rgba(10,6,16,0.2) 80%)", opacity: interp(t, [55.0, 55.8], [0, 1]) }} />
      <EndCard t={t} start={55.5} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>USTAD NUSRAT FATEH ALI KHAN · SAARE NABIYAN DA NABI</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
