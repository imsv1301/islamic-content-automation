import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/khawajapiya-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { interp, Look } from "../qawwali/anim/Seeker";
import { Glow, PETAL, burst, k, flick, ease } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";
import { SEEK, POOR, Night, Man } from "./Qawwali1202";

/* Mehfil-e-Sama qawwali · 12 Dec 2026 (early Rajab; Urs of Khwaja Gharib Nawaz rahmatullahi alaih is 6 Rajab) · "Kar Do Karam Mere
   Khawaja Piya" (Ustad Nusrat Fateh Ali Khan; SDqMBvh2kPk, clip 59.5-111.0 s: "charagh-e-Chisht, shah-e-auliya, gharib nawaz ...
   bahar-e-anjuman-e-Mustafa ... suno suno mere haajat rawa ... main de raha hoon sada par sada, gharib nawaz"). Modern/unknown
   author -> NO lyric lines on screen, only clearly heard words + credits. Khwaja sahib is NEVER drawn, no grave is drawn: only a
   distant white dome building, his name in gold high in the sky, and an ordinary traveller who acts out the words. Dua is made
   facing the open sky (to Allah), not toward any building. Ordinary people with faces, to the sides. No halo, no spinning text.
   Silent render; audio in naat.yml. */
export const PIYA_DUR = 51.5;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const GROUPS: G[] = [
  { a: 7.8, b: 13.3, words: [{ w: "CHARAGH-E", t: 7.9, big: true, gold: true }, { w: "CHISHT", t: 9.3, big: true, gold: true }, { w: "SHAH-E", t: 10.7, big: true }, { w: "AULIYA", t: 12.42, big: true, hold: 13.1 }] },
  { a: 13.4, b: 17.0, words: [{ w: "GHAREEB", t: 13.55, big: true, gold: true }, { w: "NAWAZ", t: 14.65, big: true, gold: true, hold: 16.8 }] },
  { a: 17.0, b: 22.4, words: [{ w: "CHARAGH-E", t: 17.05, big: true, gold: true }, { w: "CHISHT", t: 19.34, big: true, gold: true }, { w: "SHAH-E", t: 19.94, big: true }, { w: "AULIYA", t: 21.3, big: true, hold: 22.2 }] },
  { a: 22.5, b: 27.2, words: [{ w: "GHAREEB", t: 22.6, big: true, gold: true }, { w: "NAWAZ", t: 25.3, big: true, gold: true, hold: 27.0 }] },
  { a: 27.4, b: 31.9, words: [{ w: "BAHAR-E", t: 27.54, big: true }, { w: "ANJUMAN-E", t: 29.3, big: true }, { w: "MUSTAFA", t: 30.56, big: true, gold: true, hold: 31.7 }] },
  { a: 32.0, b: 34.8, words: [{ w: "GHAREEB", t: 32.1, big: true, gold: true }, { w: "NAWAZ", t: 33.2, big: true, gold: true, hold: 34.599999999999994 }] },
  { a: 34.85, b: 40.1, words: [{ w: "SUNO", t: 34.9, big: true }, { w: "SUNO", t: 36.74, big: true }, { w: "MERE", t: 38.28 }, { w: "HAAJAT", t: 38.94, big: true }, { w: "RAWA", t: 39.72, big: true, gold: true, hold: 40.0 }] },
  { a: 40.2, b: 42.7, words: [{ w: "GHAREEB", t: 40.3, big: true, gold: true }, { w: "NAWAZ", t: 41.36, big: true, gold: true, hold: 42.5 }] },
  { a: 42.75, b: 47.9, words: [{ w: "MAIN DE", t: 42.84 }, { w: "RAHA HOON", t: 44.22 }, { w: "SADA", t: 45.22, big: true }, { w: "PAR", t: 46.0 }, { w: "SADA", t: 46.72, big: true, gold: true, hold: 47.7 }] },
  { a: 48.0, b: 51.0, words: [{ w: "GHAREEB", t: 48.1, big: true, gold: true }, { w: "NAWAZ", t: 49.16, big: true, gold: true, hold: 50.8 }] },
];
const CREDIT: Credit = { title: ["Kar Do Karam", "Khawaja Piya"], kalam: "QAWWALI · MANQABAT", artist: "USTAD NUSRAT FATEH ALI KHAN", rights: "AUDIO © OSA ISLAMIC · SHARED WITH CREDIT" };

export const Name: React.FC<{ o: number; pulse: number; y?: number }> = ({ o, pulse, y = 420 }) => o <= 0 ? null : (
  <g opacity={o} style={{ filter: `drop-shadow(0 0 ${8 + 14 * pulse}px #ffcf6a)` }} fontFamily="Amiri" fill="#f2c46b" textAnchor="middle">
    <text x={540} y={y} fontSize={118} direction="rtl">خواجہ غریب نوازؒ</text>
  </g>
);
/* the far white dome: a building only */
const Dargah: React.FC<{ x: number; y: number; s?: number; lit?: number; t: number }> = ({ x, y, s = 1, lit = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={`dg${Math.round(x)}${Math.round(y)}`} cx={0} cy={-140} r={320} c="#ffcf7a" o={0.28 * lit} />
    <rect x={-170} y={-120} width={340} height={120} fill="#cfc6dc" />
    <path d="M -110 -120 C -130 -200 -70 -240 0 -290 C 70 -240 130 -200 110 -120 Z" fill="#e8e1ef" />
    <line x1={0} y1={-290} x2={0} y2={-340} stroke="#f2c46b" strokeWidth={8} /><circle cx={0} cy={-346} r={9} fill="#f2c46b" />
    {[-190, 190].map((dx) => <g key={dx}><rect x={dx - 16} y={-240} width={32} height={240} fill="#bdb3cc" /><path d={`M ${dx - 26} -240 Q ${dx} -300 ${dx + 26} -240 Z`} fill="#e8e1ef" /></g>)}
    {[-110, -40, 40, 110].map((dx, i) => <path key={dx} d={`M ${dx - 22} 0 L ${dx - 22} -52 Q ${dx} -86 ${dx + 22} -52 L ${dx + 22} 0 Z`} fill="#ffd58a" opacity={(0.35 + 0.55 * lit) * flick(t, i)} />)}
  </g>
);
/* clay oil lamp */
export const Diya: React.FC<{ x: number; y: number; s?: number; on: number; t: number; i: number }> = ({ x, y, s = 1, on, t, i }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <Glow id={`dy${i}`} cx={10} cy={-46} r={110} c="#ffb547" o={0.45 * on} />}
    <path d="M -44 -18 Q 0 -8 50 -30 Q 40 16 0 18 Q -40 16 -44 -18 Z" fill="#b06a3a" />
    <path d="M -30 -8 Q 0 0 32 -14" stroke="#e8a266" strokeWidth={5} fill="none" />
    <path d="M 36 -30 Q 20 -58 40 -90 Q 60 -56 36 -30 Z" fill="#ffd36a" opacity={on * flick(t, i)} />
    <path d="M 38 -36 Q 30 -52 40 -68 Q 50 -52 38 -36 Z" fill="#fff3c4" opacity={on * flick(t, i + 2)} />
  </g>
);
export const Ground: React.FC<{ y?: number; c?: string }> = ({ y = 1500, c = "#1b1520" }) => (<path d={`M 0 ${y + 30} Q 300 ${y - 40} 620 ${y + 10} T 1080 ${y - 10} L 1080 1920 L 0 1920 Z`} fill={c} />);

/* A 0-7.9 instrumental: a lone traveller walks at night with a lantern toward the far dome */
const S_Road: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const x = interp(t, [0, 7.9], [150, 390]);
  return (
    <g>
      <Night t={t} id="kp1" />
      <circle cx={180} cy={330} r={60} fill="#f4ecd8" /><circle cx={205} cy={315} r={56} fill="#0a0c20" />
      <Dargah x={790} y={1360} s={0.9} lit={0.7} t={t} />
      <Ground y={1340} c="#241c2a" />
      <path d="M 700 1370 Q 620 1560 260 1920 L 700 1920 Q 760 1600 800 1370 Z" fill="#4a3a3a" opacity={0.75} />
      <Man t={t} pulse={pulse} uid="kp1" x={x} y={1880} s={0.7} gazeX={0.8} gazeY={-0.3} smile={0.3} walk={t * 1.1} rArm={[-6, 8]} lArm={[20, 70]} />
      <g transform={`translate(${x + 168} ${1620 + 6 * Math.sin(t * 5)})`}><Glow id="kplan" cx={0} cy={30} r={240} c="#ffb547" o={0.4} /><line x1={0} y1={-30} x2={0} y2={0} stroke="#5a3b22" strokeWidth={6} /><path d="M -26 0 L 26 0 L 19 70 L -19 70 Z" fill="#8a5a2a" /><path d="M -15 9 L 15 9 L 11 61 L -11 61 Z" fill="#ffe2a0" opacity={flick(t, 3)} /></g>
    </g>
  );
};
/* B 7.9-17 "charagh-e-Chisht": he kneels to light one lamp; its flame lights a whole row, one by one on the beat; the name appears */
const S_Charagh: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const first = k(t, 8.4, 9.3);
  return (
    <g>
      <Night t={t} id="kp2" />
      <Name o={k(t, 13.4, 14.6)} pulse={pulse} />
      <Ground y={1420} c="#2a1f2c" />
      <Man t={t} pulse={pulse} uid="kp2" x={240} y={1880} s={0.72} gazeX={0.6} gazeY={0.5} smile={0.2 + 0.5 * k(t, 9.3, 11)} wide={0.3 * first} rArm={t > 8 ? [25, 70] : [-6, 8]} lArm={t > 8 ? [45, 40] : [-6, 8]} />
      <Diya x={520} y={1690} s={1.6} on={first} t={t} i={0} />
      {Array.from({ length: 6 }, (_, i) => <Diya key={i} x={680 + (i % 3) * 145} y={1600 + Math.floor(i / 3) * 170 + (i % 3) * 14} s={1.05} on={k(t, 10.7 + i * 0.72, 11.2 + i * 0.72)} t={t} i={i + 1} />)}
      {burst(t, 9.3, 540, 1620, 14, 4101)}
    </g>
  );
};
/* C 17-27.5 the refrain again: ordinary people come, each takes light; lamps fill the ground and rise toward the dome */
const S_Many: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="kp3" />
    <Name o={1} pulse={pulse} />
    <Dargah x={540} y={1150} s={0.75} lit={k(t, 17, 24)} t={t} />
    <Ground y={1130} c="#241b28" />
    {Array.from({ length: 34 }, (_, i) => { const r = rn(i + 4200); const y = 1190 + r() * 260, x = 60 + r() * 960; return <Diya key={i} x={x} y={y} s={0.35 + (y - 1190) / 700} on={k(t, 17.4 + i * 0.24, 18 + i * 0.24)} t={t} i={i + 20} />; })}
    {[{ l: SEEK, x: 150, s: 0.52, a: 17.2 }, { l: POOR[1], x: 370, s: 0.46, a: 18.6 }, { l: POOR[0], x: 720, s: 0.48, a: 20.0 }, { l: POOR[2], x: 930, s: 0.46, a: 21.4 }].map((p, i) => {
      const come = k(t, p.a, p.a + 1.6), px = p.x + (p.x < 540 ? -260 : 260) * (1 - come), walking = come < 1;
      return (
        <g key={i} opacity={k(t, p.a - 0.2, p.a + 0.3)}>
          <Man t={t} pulse={pulse} uid={`kp3${i}`} look={p.l} x={px} y={1900} s={p.s} gazeX={(1.5 - i) * 0.3} gazeY={0.2} smile={0.6} walk={walking ? t * 1.4 : undefined} rArm={walking ? [-6, 8] : [20, 100]} lArm={walking ? [-6, 8] : [20, 100]} />
          {!walking && <Diya x={px} y={1900 - 390 * p.s * 1.15} s={0.8} on={1} t={t} i={i + 60} />}
        </g>
      );
    })}
  </g>
);
const Flower: React.FC<{ x: number; y: number; h: number; g: number; c: string; t: number; i: number }> = ({ x, y, h, g, c, t, i }) => {
  const sway = 8 * Math.sin(t * 1.7 + i), top = y - h * g;
  return g <= 0 ? null : (
    <g>
      <path d={`M ${x} ${y} Q ${x + sway} ${(y + top) / 2} ${x + sway} ${top}`} stroke="#3f7a3a" strokeWidth={9} fill="none" />
      <path d={`M ${x + sway / 2} ${y - h * g * 0.45} q 34 -30 52 -6 q -28 22 -52 6`} fill="#4f9a48" />
      <g transform={`translate(${x + sway} ${top}) scale(${g}) rotate(${sway})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d={PETAL} transform={`rotate(${a}) translate(0 -20) scale(1.25)`} fill={c} />)}<circle r={13} fill="#ffd36a" /></g>
    </g>
  );
};
/* D 27.5-35 "bahar-e-anjuman": morning; a garden blooms around the traveller, petals on the beat */
const S_Bahar: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <defs><linearGradient id="kpd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b4a8a" /><stop offset="55%" stopColor="#f3a873" /><stop offset="100%" stopColor="#ffe0b0" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#kpd)" />
    <circle cx={840} cy={interp(t, [27.5, 35], [700, 520])} r={90} fill="#fff0c0" />
    <Dargah x={270} y={1200} s={0.62} lit={0.3} t={t} />
    <Ground y={1180} c="#3f6a3c" />
    <Ground y={1500} c="#35582f" />
    {Array.from({ length: 30 }, (_, i) => { const r = rn(i + 4300); const x = 40 + r() * 1000, y = 1330 + r() * 560; const side = x > 300 && x < 780 && y > 1500; return <Flower key={i} x={x} y={side ? 1420 + r() * 80 : y} h={90 + r() * 120} g={ease((t - 27.6 - i * 0.14) / 1.1)} c={["#e8476a", "#ff8fab", "#fff1f4", "#c95ad6", "#ff9a3c"][i % 5]} t={t} i={i} />; })}
    <Man t={t} pulse={pulse} uid="kp4" x={200} y={1900} s={0.52} gazeX={0.7 + 0.2 * Math.sin(t * 0.9)} gazeY={-0.1} smile={0.9} wide={0.3} rArm={[-6, 8]} lArm={t > 29.3 ? [20, 95] : [-6, 8]} />
    {[30.6, 32.1, 33.2].map((a, i) => burst(t, a, [250, 830, 540][i], 1150, 14, 4400 + i))}
  </g>
);
/* E 35-43 "suno suno": he kneels under the open night sky, hands raised in dua to Allah, eyes closed, a tear */
const S_Dua: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="kp5" />
    <Glow id="kpsky" cx={540} cy={250} r={700} c="#9fb7ff" o={0.22 + 0.15 * pulse} />
    <Ground y={1620} c="#1e1824" />
    <Man t={t} pulse={pulse} uid="kp5" x={260} y={1900} s={0.66} gazeY={t < 38.2 ? -0.8 : -0.4} closed={t > 40.2 ? 0.8 : 0} brow={0.9} smile={t > 41 ? 0.3 : 0} tear={k(t, 39.7, 41.4)} nod={t > 41 ? 4 : 0} rArm={t > 35.2 ? [-22, 148] : [-6, 8]} lArm={t > 35.2 ? [-22, 148] : [-6, 8]} />
    <Diya x={760} y={1760} s={1.2} on={1} t={t} i={70} /><Diya x={930} y={1700} s={1} on={1} t={t} i={71} />
    {Array.from({ length: 16 }, (_, i) => { const r = rn(i + 4500), dd = ((t - 35) * 0.2 + r()) % 1; return <circle key={i} cx={260 + r() * 560} cy={1350 - dd * 800} r={2 + r() * 4} fill="#ffe2a0" opacity={0.6 * (1 - dd)} />; })}
  </g>
);
/* F 43-end "main de raha hoon sada": he calls out with a raised hand; then "gharib nawaz": he shares bread with those in need */
const Roti: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={48} ry={30} fill="#e0a860" stroke="#a8703a" strokeWidth={5} /><circle cx={-14} cy={-4} r={6} fill="#a8703a" /><circle cx={12} cy={8} r={5} fill="#a8703a" /></g>
);
const S_Share: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const give = k(t, 46.7, 48.1);
  const poor: { l: Look; x: number; a: number; s: number }[] = [{ l: POOR[0], x: 590, a: 48.1, s: 0.6 }, { l: POOR[2], x: 790, a: 48.6, s: 0.62 }, { l: POOR[4], x: 975, a: 49.16, s: 0.56 }];
  return (
    <g>
      <Night t={t} id="kp6" />
      <Dargah x={300} y={1300} s={0.66} lit={1} t={t} />
      <Ground y={1300} c="#2b2130" />
      <Man t={t} pulse={pulse} uid="kp6" x={240} y={1890} s={0.68} gazeX={give > 0.3 ? 0.8 : 0} gazeY={give > 0.3 ? 0 : -0.8} smile={0.3 + 0.6 * give} brow={1 - give} rArm={give > 0.3 ? [-6, 8] : [-165, -15]} lArm={give > 0.3 ? [70, 40] : [-6, 8]} />
      {poor.map((p, i) => <g key={i} opacity={k(t, 45.6 + i * 0.3, 46.4 + i * 0.3)}><Man t={t} pulse={pulse} uid={`kp7${i}`} look={p.l} x={p.x} y={1900} s={p.s} gazeX={-0.7} smile={0.2 + 0.7 * k(t, p.a, p.a + 0.4)} rArm={t > p.a ? [30, 100] : [-6, 8]} lArm={t > p.a ? [30, 100] : [-6, 8]} />
        {t > p.a - 0.5 && <Roti x={interp(t, [p.a - 0.5, p.a], [420, p.x]) } y={1900 - 330 * p.s * 1.2 - 90 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - p.a + 0.5) / 0.5)))} />}</g>)}
      {[48.1, 49.2, 50.2].map((a, i) => burst(t, a, [300, 800, 540][i], 1150, 12, 4600 + i))}
      {Array.from({ length: 14 }, (_, i) => { const r = rn(i + 4700), dd = ((t - 48) * 0.3 + r()) % 1; return t > 48 && <path key={i} d={PETAL} transform={`translate(${r() * W + Math.sin(t + i) * 40} ${dd * 1700}) rotate(${t * 50 + i * 30})`} fill={["#c9184a", "#ff4d6d", "#ffb3c1"][i % 3]} opacity={0.75} />; })}
    </g>
  );
};
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 7.8, r: (t, p) => <S_Road t={t} pulse={p} /> },
  { a: 7.8, b: 17, r: (t, p) => <S_Charagh t={t} pulse={p} /> },
  { a: 17, b: 27.4, r: (t, p) => <S_Many t={t} pulse={p} /> },
  { a: 27.4, b: 34.9, r: (t, p) => <S_Bahar t={t} pulse={p} /> },
  { a: 34.9, b: 42.8, r: (t, p) => <S_Dua t={t} pulse={p} /> },
  { a: 42.8, b: PIYA_DUR + 1, r: (t, p) => <S_Share t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1212: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.6], [1, 0]), interp(t, [PIYA_DUR - 0.6, PIYA_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.025 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      <Words t={t} pulse={pulse} groups={GROUPS} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-430px)" }}><EndCard t={t} start={48.4} credit={CREDIT} /></div>
      <div style={{ position: "absolute", top: 130, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)", opacity: t > 48.4 ? 0 : 1 }}>KHAWAJA PIYA · NUSRAT FATEH ALI KHAN</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
