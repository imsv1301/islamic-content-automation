import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/kamli-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Stars, Glow, PETAL, burst, k, flick } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";

/* Mehfil-e-Sama qawwali · 1 Dec 2026 · "Kamli Wale Muhammad To Sadqe Main Jaan" (Ustad Nusrat Fateh Ali Khan; tumvKqIj8Jc,
   clip 143.0–211.8 s: "Kamli wale Muhammad to sadqe main jaan" twice, "jinne aa ke ghareeban di baanh pharr lai", the refrain,
   the line again, the long "sadqe jaan" repetitions, and the line once more; starts right after the previous verse ends and
   ends on "baanh pharr lai" before "Meri bakhshish wasila...").
   Modern kalam -> NO lyric lines on screen, only the clearly heard refrain words + credits; the animation acts out the meaning.
   The Prophet ﷺ is NEVER drawn or shown as a figure: only his blessed name in gold calligraphy and warm light. Ordinary people
   with faces only. No halo behind any head; no spinning text. Silent render; audio is added in naat.yml. */
export const KAMLI_DUR = 68.8;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const SEEK: Look = { beard: false, cap: "#2f4a6b", top: "#3f6e8c", topD: "#30566e", pants: "#1d2333", shawl: false, hair: "#1f1510" };  /* an ordinary YOUNG listener (no beard, no white robe, no shawl) so he can never be read as the one praised */
const POOR: Look[] = [
  { beard: true, cap: null, top: "#6e604b", topD: "#55493a", pants: "#3a3228", shawl: false, hair: "#bdb6aa", beardC: "#d8d2c8", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] },
  { beard: false, cap: null, hijab: "#5a4a5a", top: "#7a6a6a", topD: "#5f5252", shawl: false, long: true, skin: ["#d9a77f", "#bd8a63", "#9a6a45"] },
  { kid: true, beard: false, cap: null, top: "#6a7a8a", topD: "#52606e", pants: "#3a4250", shawl: false, hair: "#1a120c" },
];
const GROUPS: G[] = [
  { a: 1.8, b: 8.9, words: [{ w: "KAMLI WALE", t: 2.05, big: true }, { w: "MUHAMMAD", t: 5.06, big: true, gold: true }, { w: "SADQE MAIN JAAN", t: 6.72, hold: 8.7 }] },
  { a: 8.85, b: 14.6, words: [{ w: "KAMLI WALE", t: 8.85 }, { w: "MUHAMMAD", t: 10.64, big: true, gold: true }, { w: "SADQE MAIN JAAN", t: 12.32, hold: 14.4 }] },
  { a: 20.6, b: 25.0, words: [{ w: "GHAREEBAN DI", t: 21.44, big: true }, { w: "BAANH PHARR LAI", t: 23.74, gold: true, hold: 24.9 }] },
  { a: 25.0, b: 30.5, words: [{ w: "KAMLI WALE", t: 25.04 }, { w: "MUHAMMAD", t: 26.96, big: true, gold: true }, { w: "SADQE MAIN JAAN", t: 28.7, hold: 30.4 }] },
  { a: 30.5, b: 35.0, words: [{ w: "JINNE AA KE", t: 30.54 }, { w: "GHAREEBAN DI", t: 32.28, gold: true, hold: 34.8 }] },
];
const CREDIT: Credit = { title: ["Kamli Wale Muhammad", "To Sadqe Main Jaan"], kalam: "QAWWALI", artist: "USTAD NUSRAT FATEH ALI KHAN", rights: "AUDIO © ORIGINAL PUBLISHER · SHARED WITH CREDIT" };

const Night: React.FC<{ t: number; dawn?: number; id: string }> = ({ t, dawn = 0, id }) => (
  <g>
    <defs><linearGradient id={`km${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dawn > 0.5 ? "#e89a64" : "#080a1e"} /><stop offset="65%" stopColor={dawn > 0.5 ? "#ffe0b0" : "#1f2244"} /><stop offset="100%" stopColor="#16141c" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#km${id})`} />
    <Stars t={t} o={1 - dawn} />
  </g>
);
/* a narrow old lane: two rows of houses, lamp brackets; lit = 0..1 how many lamps are burning */
const Lane: React.FC<{ t: number; lit: number; id: string; dawn?: number }> = ({ t, lit, id, dawn = 0 }) => (
  <g>
    <Night t={t} id={id} dawn={dawn} />
    {[[0, 640, 260, 900], [820, 600, 260, 940], [230, 820, 170, 700], [680, 800, 170, 720]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill={dawn > 0.5 ? "#8a6a4a" : "#1a1424"} /><rect x={x + w * 0.3} y={y + 120} width={w * 0.4} height={110} rx={w * 0.2} fill="#ffcf7a" opacity={0.08 + 0.4 * lit * flick(t, i)} /></g>)}
    <path d="M 0 1500 L 1080 1500 L 1080 1920 L 0 1920 Z" fill={dawn > 0.5 ? "#7a5a3a" : "#14111a"} />
    {[150, 930, 330, 750].map((x, i) => { const on = lit > i / 4 ? 1 : 0; return <g key={i} transform={`translate(${x} ${i < 2 ? 900 : 1020})`}><path d="M -24 0 L 24 0 L 18 60 L -18 60 Z" fill="#5a3b22" /><path d="M -14 8 L 14 8 L 10 52 L -10 52 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i + 5)} />{on > 0 && <Glow id={`ll${id}${i}`} cx={0} cy={30} r={220} c="#ffb547" o={0.45} />}</g>; })}
  </g>
);
const Calli: React.FC<{ x: number; y: number; o: number; pulse: number; size?: number }> = ({ x, y, o, pulse, size = 170 }) => o <= 0 ? null : (
  <text x={x} y={y} textAnchor="middle" fontFamily="Amiri" fontSize={size} fill="#f2c46b" opacity={o} style={{ filter: `drop-shadow(0 0 ${10 + 16 * pulse}px #ffcf6a)` }}>مُحَمَّد ﷺ</text>
);
const Man: React.FC<{ t: number; pulse: number; uid: string; x?: number; y?: number; s?: number; closed?: number; gazeY?: number; gazeX?: number; smile?: number; brow?: number; tear?: number; nod?: number; lArm?: [number, number]; rArm?: [number, number]; wide?: number; walk?: number; look?: Look; shawlLift?: number }> = ({ t, pulse, uid, x = 540, y = 1860, s = 0.62, closed = 0, gazeY = 0, gazeX = 0, smile = 0.3, brow = 0, tear = 0, nod = 0, lArm = [-6, 8], rArm = [-6, 8], wide = 0, walk, look = SEEK, shawlLift }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Seeker uid={uid} t={t} look={look} blink={blinkAt(t, uid.length + 3)} closed={closed} wide={wide} gazeX={gazeX} gazeY={gazeY} smile={smile} brow={brow} tear={tear} nod={nod + 2 * pulse + 2 * Math.sin(t * 1.6)} lArm={lArm} rArm={rArm} walk={walk} shawlLift={shawlLift} /></g>
);
const Blanket: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M -120 -60 Q 0 -90 120 -60 L 110 70 Q 0 90 -110 70 Z" fill="#2e6b4a" stroke="#1f4a33" strokeWidth={6} />{[-60, 0, 60].map((dx) => <line key={dx} x1={dx} y1={-70} x2={dx} y2={78} stroke="#f2c46b" strokeWidth={5} opacity={0.6} />)}</g>
);

/* A 0–14.6 "kamli wale Muhammad to sadqe main jaan" x2: night; the blessed name rises in gold above the seeker (to the side, never behind his head);
   on "sadqe main jaan" he places his hand on his heart and bows; petals on the beat */
const S_Name: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const nm = Math.max(k(t, 4.8, 6.0), 0), bow = Math.max(k(t, 6.7, 7.6) * (1 - k(t, 8.6, 9.4)), k(t, 12.3, 13.2));
  return (
    <g>
      <Night t={t} id="a" />
      <Glow id="nmA" cx={540} cy={560} r={340} c="#ffcf6a" o={0.3 * nm} />
      <Calli x={540} y={620} o={nm} pulse={pulse} />
      <path d="M 0 1500 Q 300 1460 540 1480 T 1080 1470 L 1080 1920 L 0 1920 Z" fill="#14111a" />
      <Man t={t} pulse={pulse} uid="km1" x={250} y={1880} s={0.5} gazeX={0.5} gazeY={-0.6 + 0.9 * bow} closed={bow > 0.5 ? 0.7 : 0} smile={0.5} nod={10 * bow} rArm={[-20, 140]} lArm={[-20, 140]} />
      {burst(t, 5.1, 540, 600, 14, 501)}
      {burst(t, 10.7, 540, 600, 14, 777)}
      {burst(t, 12.4, 250, 1500, 12, 913)}
    </g>
  );
};
/* B 14.6–25 "jinne aa ke ghareeban di baanh pharr lai": a cold lane, three poor people shiver in the dark; warm light spreads from the side
   (nothing drawn in it, nobody acts the line), the lamps come on, a ray of light reaches the old man's open hand and he rises, smiling */
const S_Poor: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const light = k(t, 19.6, 22.0), help = k(t, 23.4, 24.8), shiver = Math.sin(t * 38) * 2 * (1 - light);
  return (
    <g>
      <Lane t={t} lit={light} id="b" />
      <Glow id="sideB" cx={1080} cy={1100} r={900} c="#ffcf6a" o={0.4 * light} />
      <g transform={`translate(${shiver} 0)`}>
        <Man t={t} pulse={0} uid="kp0" look={POOR[0]} x={interp(help, [0, 1], [430, 470])} y={interp(help, [0, 1], [1900, 1860])} s={0.6} gazeX={0.6} gazeY={-0.2} smile={-0.1 + 0.9 * light} brow={0.7 - 0.5 * light} closed={light < 0.3 ? 0.4 : 0} lArm={[-20, 120]} rArm={help > 0.2 ? [-70, 40] : [-20, 120]} />
        <Man t={t} pulse={0} uid="kp1" look={POOR[1]} x={230} y={1880} s={0.56} gazeX={0.4} smile={-0.1 + 0.8 * light} brow={0.6 - 0.4 * light} lArm={[-20, 120]} rArm={[-20, 120]} />
        <Man t={t} pulse={0} uid="kp2" look={POOR[2]} x={130} y={1890} s={0.5} gazeX={0.6} smile={0.9 * light} lArm={[-20, 120]} rArm={[-6, 8]} />
      </g>
      {light > 0 && <path d={`M 1080 ${1000 - 40 * pulse} Q 820 1080 ${interp(help, [0, 1], [900, 620])} 1330`} stroke="#ffe8b0" strokeWidth={26 + 8 * pulse} fill="none" opacity={0.35 * light} strokeLinecap="round" />}
      {Array.from({ length: 10 }, (_, i) => { const r = rn(i + 1200), d = ((t - 19.6) * 0.3 + r()) % 1; return light > 0 && <path key={i} d={PETAL} transform={`translate(${1080 - d * 900 * r()} ${900 + r() * 700 - d * 200}) rotate(${t * 60 + i * 40}) scale(0.8)`} fill={i % 2 ? "#ff8fa8" : "#e0546e"} opacity={0.8 * light * (1 - d)} />; })}
    </g>
  );
};
/* C 25–30.5 refrain: close on the seeker, hand on heart, a tear of love; the name glows to his side; petal bursts on each word */
const S_Heart: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="c" />
    <Glow id="nmC" cx={540} cy={560} r={320} c="#ffcf6a" o={0.35} />
    <Calli x={540} y={620} o={k(t, 26.6, 27.4)} pulse={pulse} size={150} />
    <path d="M 0 1500 Q 300 1460 540 1480 T 1080 1470 L 1080 1920 L 0 1920 Z" fill="#14111a" />
    {[{ l: POOR[1], x: 200, s: 0.5 }, { l: SEEK, x: 420, s: 0.54 }, { l: POOR[0], x: 660, s: 0.54 }, { l: POOR[2], x: 880, s: 0.46 }].map((p, i) => (
      <Man key={i} t={t} pulse={pulse} uid={`kc${i}`} look={p.l} x={p.x} y={1890} s={p.s} gazeY={-0.5} gazeX={(1.5 - i) * 0.2} closed={t > 28.6 ? 0.7 : 0} smile={0.6} tear={i === 1 ? k(t, 28.6, 29.6) : 0} rArm={[-20, 140]} lArm={[-20, 140]} />
    ))}
    {burst(t, 25.1, 540, 620, 12, 1301)}
    {burst(t, 27.0, 540, 620, 16, 1302)}
    {burst(t, 28.8, 540, 1350, 12, 1303)}
  </g>
);
/* D 30.5–35 "jinne aa ke ghareeban di": the warm light flows along the whole lane over the poor (nobody acts the line); they lift
   their faces and open hands; the seeker watches from the side, hand on heart */
const S_Wrap: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const flow = k(t, 30.6, 33.6);
  return (
    <g>
      <Lane t={t} lit={1} id="d" />
      <rect x={0} y={0} width={W * flow} height={H} fill="#ffcf6a" opacity={0.12} />
      <Glow id="flD" cx={W * flow} cy={1200} r={600} c="#ffcf6a" o={0.35} />
      {POOR.map((l, i) => { const on = k(t, 30.8 + i * 0.7, 31.6 + i * 0.7); return <Man key={i} t={t} pulse={0} uid={`kd${i}`} look={l} x={[520, 720, 900][i]} y={1880} s={[0.6, 0.56, 0.5][i]} gazeX={-0.3} gazeY={-0.7 * on} smile={0.1 + 0.9 * on} brow={0.6 * (1 - on)} lArm={on > 0.5 ? [-20, 140] : [-20, 120]} rArm={on > 0.5 ? [-20, 140] : [-20, 120]} />; })}
      <Man t={t} pulse={pulse} uid="kmD" x={220} y={1880} s={0.5} gazeX={0.7} gazeY={-0.2} smile={0.8} tear={k(t, 33, 34)} rArm={[-20, 140]} lArm={[-20, 140]} />
      {burst(t, 33.8, 720, 1300, 14, 1401)}
    </g>
  );
};
/* E 35–50 long "sadqe jaan": along the lane, ordinary people come out with blankets and bread for the poor; lamps light one by one on the beat */
const S_Share: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const lit = k(t, 35.5, 44);
  const PEOPLE = [
    { l: { beard: true, cap: "#f4efe6", top: "#3d5a80", topD: "#2c4260", pants: "#1a1f36", shawl: false, hair: "#1a120c" } as Look, x0: -150, x1: 260, at: 36 },
    { l: { beard: false, cap: null, hijab: "#6b3b5a", top: "#8a5a7a", topD: "#6b4560", shawl: false, long: true } as Look, x0: 1230, x1: 820, at: 38.5 },
    { l: POOR[0], x0: 540, x1: 540, at: 0 },
  ];
  return (
    <g>
      <Lane t={t} lit={lit} id="e" />
      {PEOPLE.map((p, i) => { const w = k(t, p.at, p.at + 3); const x = interp(w, [0, 1], [p.x0, p.x1]); return <g key={i}>
        <Man t={t} pulse={i === 2 ? pulse : 0} uid={`ke${i}`} look={p.l} x={x} y={1860} s={0.58} gazeX={i === 0 ? 0.6 : i === 1 ? -0.6 : 0} smile={i === 2 ? 0.3 + 0.6 * k(t, 42, 44) : 0.7} walk={w > 0 && w < 1 ? t * 3 : undefined} lArm={i === 2 ? (t > 44 ? [-20, 140] : [-20, 120]) : w >= 1 ? [-60, 50] : [-6, 8]} />
        {i < 2 && (w < 1 ? <Blanket x={x + (i === 0 ? 90 : -90)} y={1640} s={0.45} /> : <Blanket x={interp(k(t, p.at + 3, p.at + 4.5), [0, 1], [x, 540 + (i === 0 ? -60 : 60)])} y={interp(k(t, p.at + 3, p.at + 4.5), [0, 1], [1640, 1660])} s={0.6} />)}
      </g>; })}
      {[37.2, 40.0, 43.0, 46.0, 48.5].map((a, i) => burst(t, a, 540, 1250, 10, 1500 + i))}
    </g>
  );
};
/* F 50–68.8 dawn: the lane at sunrise, all of them together, hands on hearts; the name in gold to the side; petals on the beat; end card from 63.6 */
const S_Dawn: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const dawn = k(t, 50, 55);
  return (
    <g>
      <Lane t={t} lit={1 - dawn} id="f" dawn={dawn} />
      <circle cx={880} cy={interp(dawn, [0, 1], [1500, 980])} r={110} fill="#ffcf6a" opacity={0.9} />
      <Calli x={540} y={560} o={k(t, 52, 54) * (1 - k(t, 62.8, 63.6))} pulse={pulse} size={140} />
      {[{ l: POOR[1], x: 170, s: 0.5 }, { l: POOR[0], x: 400, s: 0.56 }, { l: SEEK, x: 640, s: 0.6 }, { l: POOR[2], x: 860, s: 0.48 }].map((p, i) => (
        <Man key={i} t={t} pulse={pulse} uid={`kf${i}`} look={p.l} x={p.x} y={1880} s={p.s} gazeX={i < 2 ? 0.4 : -0.3} gazeY={-0.4} smile={0.9} closed={t > 58 && i === 2 ? 0.7 : 0} rArm={t > 54 + i * 0.6 ? [40, 115] : [-6, 8]} lArm={[-6, 8]} />
      ))}
      {i2(t).map((a, i) => burst(t, a, 540, 560, 12, 1600 + i))}
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 1700), dd = ((t - 50) * 0.22 + r()) % 1; return t > 50 && <path key={i} d={PETAL} transform={`translate(${r() * W + Math.sin(t + i) * 40} ${dd * 1600}) rotate(${t * 50 + i * 30})`} fill={i % 3 ? "#c8143c" : "#ff6f8e"} opacity={0.8} />; })}
    </g>
  );
};
const i2 = (t: number) => [54.2, 57.0, 60.2, 63.0].filter((a) => t > a - 0.05);
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 15.0, r: (t, p) => <S_Name t={t} pulse={p} /> },
  { a: 15.0, b: 25.0, r: (t, p) => <S_Poor t={t} pulse={p} /> },
  { a: 25.0, b: 30.5, r: (t, p) => <S_Heart t={t} pulse={p} /> },
  { a: 30.5, b: 35.2, r: (t, p) => <S_Wrap t={t} pulse={p} /> },
  { a: 35.2, b: 50.0, r: (t, p) => <S_Share t={t} pulse={p} /> },
  { a: 50.0, b: KAMLI_DUR + 1, r: (t, p) => <S_Dawn t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1201: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.6], [1, 0]), interp(t, [KAMLI_DUR - 1.0, KAMLI_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.02 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
        <defs><radialGradient id="vig01" cx="50%" cy="46%" r="75%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.5} /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#vig01)" />
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <EndCard t={t} start={63.6} credit={CREDIT} />
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>USTAD NUSRAT FATEH ALI KHAN · KAMLI WALE MUHAMMAD</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
