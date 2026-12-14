import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/khajgan-beats.json";
import { Words, EndCard, pulseAt, G, Credit } from "../qawwali/QawwaliStory";
import { interp } from "../qawwali/anim/Seeker";
import { Glow, PETAL, burst, k, ease } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";
import { POOR, Night, Man } from "./Qawwali1202";
import { Name, Diya, Ground } from "./Qawwali1212";
import { Door, Lantern } from "./Qawwali1213";

/* Mehfil-e-Sama qawwali · 14 Dec 2026 (Urs of Khwaja Gharib Nawaz rahmatullahi alaih, 6 Rajab) · "Khawaja-e-Khawajgan, Hami-e-Bekasan"
   (Ustad Nusrat Fateh Ali Khan; 0FWk6AUDlyk, clip 111-193 s). Kalam of unverified author -> only the title words on the refrain
   ("helper of the helpless"), no lyric lines. Story: a tired, helpless traveller is helped, and then helps others. Khwaja sahib is
   NEVER drawn and no grave is drawn; ordinary people only; dua under the open sky. No halo, no spinning text. Silent render. */
export const KHAJGAN_DUR = 82;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const kj = (a: number, t1: number, t2: number, b: number): G => ({ a, b, words: [{ w: "KHAWAJA-E", t: t1, big: true, gold: true }, { w: "KHAWAJGAN", t: t1 + 0.55, big: true, gold: true }, { w: "HAMI-E", t: t2, big: true }, { w: "BEKASAN", t: t2 + 0.8, big: true }] });
const GROUPS: G[] = [kj(1.4, 1.7, 3.0, 9.0), kj(50.5, 50.7, 52.45, 57.4), kj(60.8, 60.9, 63.4, 66.0), kj(66.1, 66.2, 68.8, 75.0)];
const CREDIT: Credit = { title: ["Khawaja-e-", "Khawajgan"], kalam: "QAWWALI · MANQABAT", artist: "USTAD NUSRAT FATEH ALI KHAN", rights: "AUDIO © ORIENTAL STAR AGENCIES · SHARED WITH CREDIT" };

const Roti: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><ellipse rx={44} ry={28} fill="#e0a860" stroke="#a8703a" strokeWidth={5} /><circle cx={-13} cy={-4} r={6} fill="#a8703a" /><circle cx={11} cy={7} r={5} fill="#a8703a" /></g>
);
const Cup: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><path d="M -34 -40 L 34 -40 L 24 40 L -24 40 Z" fill="#b06a3a" stroke="#7a4424" strokeWidth={6} /><ellipse cy={-40} rx={34} ry={10} fill="#9fd3ff" /></g>
);
const Sky: React.FC<{ t: number }> = () => (<><circle cx={985} cy={160} r={48} fill="#f4ecd8" /><circle cx={1005} cy={148} r={45} fill="#0a0c20" /></>);

/* 0-12 a tired traveller walks alone at night with his bundle; the wind throws dust */
const S_Road: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const x = interp(t, [0, 12], [80, 520]);
  return (
    <g>
      <Night t={t} id="kj1" /><Sky t={t} />
      <Door x={900} y={1330} s={0.2} t={t} id="kj1d" />
      <Ground y={1330} c="#241c2a" />
      <path d="M 870 1340 Q 640 1560 60 1920 L 760 1920 Q 900 1580 950 1340 Z" fill="#4a3a3a" opacity={0.75} />
      {Array.from({ length: 26 }, (_, i) => { const r = rn(i + 6100), d = (t * (0.18 + r() * 0.2) + r()) % 1; return <circle key={i} cx={1150 - d * 1250} cy={1350 + r() * 500 + 20 * Math.sin(t * 3 + i)} r={3 + r() * 5} fill="#b9a58a" opacity={0.4} />; })}
      <Man t={t} pulse={pulse} uid="kj1" x={x} y={1885 + 8 * Math.abs(Math.sin(t * 3.5))} s={0.64} gazeY={0.5} brow={1} smile={-0.1} nod={8} walk={t * 0.8} rArm={[40, 120]} lArm={[-6, 8]} />
      <g transform={`translate(${x - 90} ${1520 + 8 * Math.sin(t * 3.5)})`}><path d="M -60 0 Q -80 90 0 100 Q 80 90 60 0 Q 20 -30 0 -10 Q -20 -30 -60 0 Z" fill="#8a3b4f" stroke="#5c2435" strokeWidth={7} /><line x1={10} y1={-12} x2={150} y2={-60} stroke="#8a5a2a" strokeWidth={14} strokeLinecap="round" /></g>
    </g>
  );
};
/* 12-24 he sinks down, helpless; an ordinary man comes with a lantern and offers water */
const S_Help: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const sit = ease((t - 12.4) / 1.6), come = ease((t - 14.5) / 4), give = k(t, 19, 20.5), up = ease((t - 21.5) / 1.4);
  const hx = interp(come, [0, 1], [1220, 700]);
  return (
    <g>
      <Night t={t} id="kj2" /><Sky t={t} />
      <Ground y={1540} c="#241c2a" />
      <Man t={t} pulse={pulse} uid="kj2" x={300} y={1890 + 130 * sit * (1 - up)} s={0.68} gazeY={give > 0.3 ? -0.5 : 0.7} gazeX={give > 0.3 ? 0.8 : 0} brow={1} smile={0.6 * give} tear={k(t, 13, 15) * (1 - give)} nod={8 * sit * (1 - give)} rArm={give > 0.5 ? [30, 100] : [40, 100]} lArm={[40, 100]} />
      <Man t={t} pulse={pulse} uid="kj2b" look={POOR[3]} x={hx} y={1890} s={0.66} gazeX={-0.8} gazeY={0.3} smile={0.7} walk={come < 1 ? t * 1.2 : undefined} rArm={[-6, 8]} lArm={[60, 60]} />
      {come > 0.05 && <Lantern x={hx + 130} y={1640 + 6 * Math.sin(t * 5)} t={t} id="kj2l" />}
      {t > 18.4 && <Cup x={interp(give, [0, 1], [hx - 130, 420])} y={1600 - 60 * Math.sin(Math.PI * give)} />}
    </g>
  );
};
/* 24-37 they walk together toward a lamp-lit doorway, which opens */
const S_Walk: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => {
  const go = k(t, 24, 33), open = ease((t - 32) / 2.6);
  return (
    <g>
      <Night t={t} id="kj3" /><Sky t={t} />
      <Door x={700} y={1500} s={0.95} open={open} t={t} id="kj3d" />
      <Ground y={1800} c="#241c2a" />
      <Man t={t} pulse={pulse} uid="kj3b" look={POOR[3]} x={interp(go, [0, 1], [380, 470])} y={1960} s={0.56} gazeX={0.8} smile={0.8} walk={go < 1 ? t * 1.1 : undefined} rArm={open > 0.2 ? [-70, 20] : [-6, 8]} lArm={[-6, 8]} />
      <Man t={t} pulse={pulse} uid="kj3" x={interp(go, [0, 1], [170, 240])} y={2000} s={0.6} gazeX={0.8} gazeY={-0.3} wide={0.4 * open} smile={0.3 + 0.5 * open} walk={go < 1 ? t * 1.1 + 1.5 : undefined} rArm={open > 0.5 ? [35, 118] : [-6, 8]} lArm={[-6, 8]} />
      {[33.2, 35.4].map((a, i) => burst(t, a, [700, 820][i], 1250, 14, 6200 + i))}
    </g>
  );
};
/* 37-50 dua under the open sky; lamps come on one by one */
const S_Dua: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="kj4" />
    <Glow id="kjsky" cx={620} cy={220} r={650} c="#9fb7ff" o={0.2 + 0.14 * pulse} />
    <Ground y={1560} c="#1e1824" />
    <Man t={t} pulse={pulse} uid="kj4" x={300} y={1930} s={0.74} gazeY={t < 44 ? -0.8 : -0.2} closed={t > 44 ? 0.85 : 0} brow={1} smile={t > 46 ? 0.35 : 0} tear={k(t, 39.5, 41.5)} nod={t > 44 ? 4 : 0} rArm={[-22, 148]} lArm={[-22, 148]} />
    {Array.from({ length: 6 }, (_, i) => <Diya key={i} x={620 + (i % 3) * 160} y={1680 + Math.floor(i / 3) * 110} s={1.1} on={k(t, 39 + i * 1.2, 39.6 + i * 1.2)} t={t} i={40 + i} />)}
    {Array.from({ length: 18 }, (_, i) => { const r = rn(i + 6300), d = ((t - 37) * 0.18 + r()) % 1; return <circle key={i} cx={240 + r() * 640} cy={1420 - d * 850} r={2 + r() * 4} fill="#ffe2a0" opacity={0.6 * (1 - d)} />; })}
  </g>
);
/* 50-62 the refrain: the name in gold in the night sky, petals fall around him as he looks up */
const S_Name: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="kj5" />
    <Door x={780} y={1500} s={0.62} open={1} t={t} id="kj5d" />
    <Name o={k(t, 54.5, 56) * (1 - k(t, 60.4, 61))} pulse={pulse} y={870} />
    <Ground y={1520} c="#2b2130" />
    <Man t={t} pulse={pulse} uid="kj5" x={260} y={1900} s={0.7} gazeY={-0.7} gazeX={0.4} smile={0.7} brow={0.5} rArm={t > 56 ? [-22, 148] : [35, 118]} lArm={[-6, 8]} />
    {Array.from({ length: 34 }, (_, i) => { const r = rn(i + 6400), d = ((t - 50) * (0.14 + r() * 0.12) + r()) % 1; return <path key={i} d={PETAL} transform={`translate(${r() * 1080 + Math.sin(t * 2 + i) * 24} ${200 + d * 1600}) rotate(${t * 60 + i * 40}) scale(1.2)`} fill={["#c9184a", "#ff4d6d", "#ffb3c1"][i % 3]} opacity={0.85} />; })}
  </g>
);
/* 62-end dawn: the one who was helpless now gives bread and water to others */
const S_Give: React.FC<{ t: number; pulse: number }> = ({ t, pulse }) => (
  <g>
    <Night t={t} id="kj6" dawn={1} />
    <Door x={540} y={1380} s={0.66} open={1} t={t} id="kj6d" />
    <Ground y={1390} c="#8a6a4a" />
    <Man t={t} pulse={pulse} uid="kj6" x={200} y={1900} s={0.6} gazeX={0.8} smile={0.9} rArm={[-6, 8]} lArm={[70, 40]} />
    {[{ l: POOR[1], x: 560, a: 64 }, { l: POOR[2], x: 760, a: 68 }, { l: POOR[4], x: 960, a: 72 }].map((p, i) => <g key={i}>
      <Man t={t} pulse={pulse} uid={`kj7${i}`} look={p.l} x={p.x} y={1900} s={0.54} gazeX={-0.7} smile={0.3 + 0.6 * k(t, p.a, p.a + 0.4)} rArm={t > p.a ? [30, 100] : [-6, 8]} lArm={t > p.a ? [30, 100] : [-6, 8]} />
      {t > p.a - 1 && <Roti x={interp(t, [p.a - 1, p.a], [380, p.x])} y={1690 - 120 * Math.sin(Math.PI * Math.min(1, Math.max(0, t - p.a + 1)))} />}
    </g>)}
    {[70.5, 74.5].map((a, i) => burst(t, a, [300, 780][i], 1000, 14, 6500 + i))}
  </g>
);
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 12, r: (t, p) => <S_Road t={t} pulse={p} /> },
  { a: 12, b: 24, r: (t, p) => <S_Help t={t} pulse={p} /> },
  { a: 24, b: 37, r: (t, p) => <S_Walk t={t} pulse={p} /> },
  { a: 37, b: 50, r: (t, p) => <S_Dua t={t} pulse={p} /> },
  { a: 50, b: 62, r: (t, p) => <S_Name t={t} pulse={p} /> },
  { a: 62, b: KHAJGAN_DUR + 1, r: (t, p) => <S_Give t={t} pulse={p} /> },
];
const XF = 0.3;

export const Qawwali1214: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.5], [1, 0]), interp(t, [KHAJGAN_DUR - 0.6, KHAJGAN_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.025 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      {t > 62 && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(30,12,30,0.78) 0%, rgba(30,12,30,0.7) 36%, rgba(30,12,30,0) 48%)", opacity: Math.min(1, t - 62) }} />}
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-560px)" }}><Words t={t} pulse={pulse} groups={GROUPS} /></div>
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-430px)" }}><EndCard t={t} start={78.6} credit={CREDIT} /></div>
      <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.8)", textShadow: "0 2px 10px rgba(0,0,0,0.9)", opacity: t > 78.6 ? 0 : 1 }}>KHAWAJA-E-KHAWAJGAN · NUSRAT FATEH ALI KHAN</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
