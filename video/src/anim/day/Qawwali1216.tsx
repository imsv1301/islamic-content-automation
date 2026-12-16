import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import beats from "../qawwali/jawab-beats.json";
import { Words, LineCaption, EndCard, pulseAt, G, Credit, QL } from "../qawwali/QawwaliStory";
import { interp } from "../qawwali/anim/Seeker";
import { Glow, PETAL, burst, k, ease } from "../qawwali/anim/QawwaliAnim";
import { rn } from "./AnimKit";
import { POOR, Night, Man } from "./Qawwali1202";
import { Diya, Ground } from "./Qawwali1212";

/* Mehfil-e-Sama qawwali · 16 Dec 2026 · Allama Iqbal, "Jawab-e-Shikwa" (1913; the closing band "Misl-e-bu qaid hai ghunche
   mein"), sung by Aziz Mian (LLGxT3Nklxw, clip 1783-1845 s). Pre-1929 poetry -> lyric lines on screen. Story: the seeker
   opens like a bud, carries his load into the garden, grows from a grain, rides the wave, lifts a fallen man, and the town
   lights up with the Name; the real Green Dome for the last line. Ordinary people only, no halo, no spinning text. Silent. */
export const JAWAB_DUR = 62;
const BEATS = (beats as { beats: number[] }).beats;
const W = 1080, H = 1920;
const w = (s: string, t: number, gold = false, hold?: number) => ({ w: s, t, big: true, gold, hold });
const l1 = (a: number, b: number, t: number[]): G => ({ a, b, words: [w("MISL-E-BU", t[0]), w("QAID", t[1]), w("HAI", t[1] + 0.6), w("GHUNCHE", t[2]), w("MEIN", t[2] + 2.3), w("PARESHAN", t[3], true), w("HO JA", t[3] + 1.2, true)] });
const GROUPS: G[] = [
  l1(0.5, 8.4, [0.7, 1.6, 2.4, 4.9]),
  l1(8.9, 16.3, [9.1, 10.5, 12.0, 14.8]),
  { a: 16.7, b: 23.0, words: [w("RAKHT", 16.9), w("BAR-DOSH", 18.6), w("HAWA-E", 20.3), w("CHAMANISTAN", 21.2, true), w("HO JA", 22.5)] },
  { a: 23.3, b: 34.7, words: [w("HAI", 23.5), w("TUNUK-MAYA", 24.0), w("TO ZARRE SE", 26.1), w("BAYABAN", 28.5, true), w("HO JA", 29.4)] },
  { a: 34.9, b: 41.0, words: [w("NAGHMA-E-MAUJ", 35.2), w("SE", 37.8), w("HANGAMA-E", 38.2), w("TOOFAN", 39.3, true), w("HO JA", 40.2)] },
  { a: 41.2, b: 47.6, words: [w("QUWWAT-E-ISHQ", 41.3), w("SE", 44.5), w("HAR PAST KO", 44.9), w("BALA KAR DE", 46.2, true)] },
  { a: 47.7, b: 53.3, words: [w("QUWWAT-E-ISHQ", 47.9), w("SE", 50.1), w("HAR PAST KO", 50.5), w("BALA KAR DE", 52.0, true)] },
  { a: 53.6, b: 59.4, words: [w("DAHAR MEIN", 54.0), w("ISM-E-MUHAMMAD", 55.5, true), w("SE UJALA", 56.8), w("KAR DE", 57.7, true)] },
];
const line = (id: string, start: number, ur: string, en: string): QL => ({ id, start, end: start + 5, ur, roman: "", en });
const LINES: QL[] = [
  line("1", 0.8, "مثلِ بُو قید ہے غنچے میں، پریشاں ہو جا", "Like fragrance you are shut inside the bud: spread out!"),
  line("2", 17.0, "رخت بردوش ہوائے چمَنِستاں ہو جا", "Take up your load and become the garden's breeze"),
  line("3", 23.7, "ہے تنک مایہ تو ذرّے سے بیاباں ہو جا", "If you have little, grow from a grain into a desert"),
  line("4", 35.3, "نغمۂ موج سے ہنگامۂ طُوفاں ہو جا", "From the song of a wave, become the roar of a storm"),
  line("5", 41.5, "قوّتِ عشق سے ہر پست کو بالا کر دے", "With the power of love, raise up all that is low"),
  line("6", 54.0, "دہر میں اسمِ محمّدؐ سے اُجالا کر دے", "Light up the world with the name of Muhammad"),
];
const CREDIT: Credit = { title: ["Jawab-e-", "Shikwa"], kalam: "KALAM · ALLAMA IQBAL", artist: "AZIZ MIAN", rights: "AUDIO © ORIENTAL STAR AGENCIES · SHARED WITH CREDIT" };

type P = { t: number; pulse: number };
/* 0-16.6 a closed bud; its fragrance drifts out as it opens, the seeker opens his arms */
const S_Bud: React.FC<P> = ({ t, pulse }) => {
  const open = k(t, 4.6, 7.0) * 0.6 + k(t, 14.4, 16.2) * 0.4, out = k(t, 4.9, 6.5);
  return (
    <g>
      <Night t={t} id="jw1" />
      <Ground y={1620} c="#1f2a22" />
      <path d="M 700 1700 C 690 1500 720 1350 700 1200" stroke="#3f7d4a" strokeWidth={18} fill="none" />
      <path d="M 704 1480 q 110 -60 170 10 q -90 70 -170 -10 Z" fill="#4f9a5c" />
      <g transform={`translate(700 ${1180 + 8 * Math.sin(t * 2)}) scale(${1.5 + 0.12 * pulse})`}>
        {Array.from({ length: 9 }, (_, i) => <path key={i} d="M 0 0 C -46 -30 -40 -96 0 -120 C 40 -96 46 -30 0 0 Z" transform={`rotate(${(i - 4) * (7 + 30 * open)})`} fill={i % 2 ? "#e5486a" : "#c9184a"} stroke="#8f1038" strokeWidth={3} />)}
      </g>
      {Array.from({ length: 40 }, (_, i) => { const r = rn(i + 7100), d = ((t * (0.1 + r() * 0.12)) + r()) % 1; return <path key={i} d={PETAL} transform={`translate(${700 + (r() - 0.5) * 900 * d + 30 * Math.sin(t * 2 + i)} ${1100 - d * 700 + r() * 200}) scale(${0.35 + r() * 0.4})`} fill="#ffc2d1" opacity={out * 0.8 * (1 - d)} />; })}
      <Man t={t} pulse={pulse} uid="jw1m" x={270} y={1880} s={0.68} gazeX={0.7} gazeY={-0.3} closed={t < 4 ? 0.85 : 0} smile={0.2 + 0.6 * out} brow={0.4} rArm={t > 5 ? [-70, 20] : [40, 100]} lArm={t > 5 ? [-70, 20] : [40, 100]} />
    </g>
  );
};
/* 16.6-23.4 bundle on his shoulder, he walks into the garden with the breeze */
const S_Garden: React.FC<P> = ({ t, pulse }) => {
  const x = interp(t, [16.6, 23.4], [120, 700]);
  return (
    <g>
      <Night t={t} id="jw2" dawn={0.7} />
      <Ground y={1560} c="#3d6b45" />
      {Array.from({ length: 30 }, (_, i) => { const r = rn(i + 7200), fx = r() * 1080, fy = 1580 + r() * 300, sw = 10 * Math.sin(t * 3 + i); return <g key={i}><path d={`M ${fx} ${fy} q ${sw / 2} -40 ${sw} -80`} stroke="#2f5a38" strokeWidth={8} fill="none" /><circle cx={fx + sw} cy={fy - 86} r={14 + 3 * pulse} fill={["#ff4d6d", "#ffd23f", "#f4a6c0"][i % 3]} /></g>; })}
      {Array.from({ length: 7 }, (_, i) => { const r = rn(i + 7300), d = (t * 0.35 + r()) % 1; return <path key={i} d={`M ${-300 + d * 1500} ${1000 + i * 110} q 120 -40 240 0 t 240 0`} stroke="#fff5e8" strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" />; })}
      <g transform={`translate(${x - 100} ${1500 + 10 * Math.sin(t * 7)})`}><path d="M -60 0 Q -80 90 0 100 Q 80 90 60 0 Q 20 -30 0 -10 Q -20 -30 -60 0 Z" fill="#8a3b4f" stroke="#5c2435" strokeWidth={7} /><line x1={10} y1={-12} x2={150} y2={-30} stroke="#8a5a2a" strokeWidth={14} strokeLinecap="round" /></g>
      <Man t={t} pulse={pulse} uid="jw2m" x={x} y={1885 + 8 * Math.abs(Math.sin(t * 3.5))} s={0.66} gazeX={0.8} smile={0.8} walk={t * 1.1} rArm={[40, 120]} lArm={[-6, 8]} />
    </g>
  );
};
/* 23.4-34.9 one grain of sand in his palm grows into a whole desert */
const S_Desert: React.FC<P> = ({ t, pulse }) => {
  const g = ease((t - 26.3) / 3.0);
  return (
    <g>
      <Night t={t} id="jw3" dawn={g * 0.8} />
      <path d={`M 0 ${1900 - 460 * g} Q 300 ${1900 - 640 * g} 620 ${1900 - 420 * g} T 1080 ${1900 - 520 * g} V 1920 H 0 Z`} fill="#c99a55" />
      <path d={`M 0 ${1960 - 300 * g} Q 380 ${1960 - 470 * g} 760 ${1960 - 270 * g} T 1080 ${1960 - 330 * g} V 1920 H 0 Z`} fill="#e0b36a" />
      <Ground y={1780} c="#b88a48" />
      <Glow id="jwgrain" cx={620} cy={1330} r={150} c="#ffe2a0" o={(1 - g) * 0.9} />
      <circle cx={620} cy={1330} r={(14 + 4 * pulse) * (1 - g)} fill="#ffe2a0" />
      {Array.from({ length: 90 }, (_, i) => { const r = rn(i + 7400), a = r() * 6.28, d = r() * 700 * g; return <circle key={i} cx={620 + Math.cos(a) * d} cy={1330 + Math.sin(a) * d * 0.5 + 220 * g * r()} r={3 + r() * 5} fill="#ffd890" opacity={g * 0.8} />; })}
      <Man t={t} pulse={pulse} uid="jw3m" x={300} y={1900} s={0.68} gazeX={0.8} gazeY={t < 27 ? 0.4 : -0.2} wide={0.4 * g} smile={0.3 + 0.5 * g} brow={0.5} rArm={t > 29 ? [-70, 20] : [35, 118]} lArm={t > 29 ? [-70, 20] : [-6, 8]} />
    </g>
  );
};
/* 34.9-41.2 a calm wave with notes becomes a storm */
const wave = (t: number, y: number, amp: number, sp: number) => { let d = `M -20 ${y}`; for (let x = -20; x <= 1100; x += 40) d += ` L ${x} ${y + amp * Math.sin(x / 110 + t * sp) + amp * 0.4 * Math.sin(x / 47 - t * sp * 1.7)}`; return d + " L 1100 1940 L -20 1940 Z"; };
const S_Wave: React.FC<P> = ({ t, pulse }) => {
  const s = ease((t - 37.8) / 1.8), amp = 24 + 110 * s;
  return (
    <g>
      <Night t={t} id="jw4" />
      <path d={wave(t, 1420, amp, 2 + 3 * s)} fill="#1f4e79" />
      <Man t={t} pulse={pulse} uid="jw4m" x={340} y={1870 + amp * 0.5 * Math.sin(t * 3)} s={0.66} gazeY={-0.3} brow={s} smile={0.5 - 0.2 * s} wide={0.4 * s} rArm={s > 0.4 ? [-150, -20] : [35, 118]} lArm={[-70, 20]} />
      <path d={wave(t + 1.3, 1700, amp * 0.8, 2.4 + 3 * s)} fill="#163a5c" />
      {Array.from({ length: 9 }, (_, i) => { const d = (t * 0.25 + i / 9) % 1; return <text key={i} x={160 + i * 95} y={1330 - d * 380} fontSize={60} fill="#ffe2a0" opacity={(1 - d) * (1 - s)}>♪</text>; })}
      {s > 0.3 && Array.from({ length: 50 }, (_, i) => { const r = rn(i + 7500), d = (t * (1 + r()) + r()) % 1, y = r() * 1500 + d * 300; return <line key={i} x1={1150 - d * 1300} y1={y} x2={1180 - d * 1300} y2={y - 70} stroke="#cfe6ff" strokeWidth={4} opacity={0.4 * s} />; })}
    </g>
  );
};
/* 41.2-53.6 he lifts a fallen man to his feet; then a second */
const S_Lift: React.FC<P> = ({ t, pulse }) => {
  const up1 = ease((t - 44.6) / 2.4), up2 = ease((t - 50.3) / 2.2);
  return (
    <g>
      <Night t={t} id="jw5" dawn={0.35} />
      <Ground y={1620} c="#3a2f3f" />
      <Man t={t} pulse={pulse} uid="jw5a" look={POOR[3]} x={730} y={1890 + 190 * (1 - up1)} s={0.66} gazeX={-0.8} gazeY={-0.4 * (1 - up1)} brow={1 - up1} smile={0.8 * up1} tear={1 - up1} rArm={[40, 100]} lArm={up1 < 0.8 ? [-70, 20] : [-6, 8]} />
      <Man t={t} pulse={pulse} uid="jw5b" look={POOR[1]} x={930} y={1890 + 230 * (1 - up2)} s={0.58} gazeX={-0.8} smile={0.8 * up2} brow={1 - up2} rArm={[40, 100]} lArm={[40, 100]} />
      <Man t={t} pulse={pulse} uid="jw5m" x={interp(k(t, 48, 50), [0, 1], [320, 460])} y={1890} s={0.68} gazeX={0.8} gazeY={0.3} smile={0.7} brow={0.5} walk={t > 48 && t < 50 ? t * 1.1 : undefined} rArm={[-70, 20]} lArm={[-6, 8]} />
      {[46.6, 52.2].map((a, i) => burst(t, a, [600, 800][i], 1300, 16, 7600 + i))}
    </g>
  );
};
/* 53.6-end the real Green Dome, lamps lighting one by one */
const S_Dome: React.FC<P> = ({ t }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => <Diya key={i} x={90 + (i % 6) * 180} y={1700 + Math.floor(i / 6) * 100} s={0.9} on={k(t, 54.4 + i * 0.28, 54.9 + i * 0.28)} t={t} i={60 + i} />)}
  </g>
);
const SHOTS: { a: number; b: number; r: (t: number, p: number) => React.ReactNode }[] = [
  { a: 0, b: 16.6, r: (t, p) => <S_Bud t={t} pulse={p} /> },
  { a: 16.6, b: 23.4, r: (t, p) => <S_Garden t={t} pulse={p} /> },
  { a: 23.4, b: 34.9, r: (t, p) => <S_Desert t={t} pulse={p} /> },
  { a: 34.9, b: 41.2, r: (t, p) => <S_Wave t={t} pulse={p} /> },
  { a: 41.2, b: 53.6, r: (t, p) => <S_Lift t={t} pulse={p} /> },
  { a: 53.6, b: JAWAB_DUR + 1, r: (t, p) => <S_Dome t={t} pulse={p} /> },
];
const XF = 0.3;
const CAP: React.CSSProperties = { position: "absolute", left: 0, right: 0, textAlign: "center", fontFamily: "Montserrat, sans-serif", textShadow: "0 2px 10px rgba(0,0,0,0.9)" };

export const Qawwali1216: React.FC<{ withAudio?: boolean }> = () => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const pulse = pulseAt(t, BEATS);
  const fade = Math.max(interp(t, [0, 0.4], [1, 0]), interp(t, [JAWAB_DUR - 0.5, JAWAB_DUR], [0, 1]));
  const dip = Math.max(0, ...SHOTS.slice(1).map((s) => 1 - Math.abs(t - s.a) / XF));
  const dome = t >= 53.6;
  return (
    <AbsoluteFill style={{ background: "#07040c" }}>
      {dome && <Img src={staticFile("d1214/dome_m.jpg")} style={{ position: "absolute", width: W, height: H, objectFit: "cover", transform: `scale(${1.02 + 0.008 * (t - 53.6) + 0.006 * pulse})`, transformOrigin: "50% 75%" }} />}
      {dome && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,8,30,0.8) 0%, rgba(10,8,30,0.62) 42%, rgba(10,8,30,0.05) 60%, rgba(10,8,30,0.45) 100%)" }} />}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t < s.a || t >= s.b ? null : <g key={i} transform={`translate(540 960) scale(${1 + 0.006 * pulse + 0.025 * ((t - s.a) / (s.b - s.a))}) translate(-540 -960)`}>{s.r(t, pulse)}</g>))}
      </svg>
      <AbsoluteFill style={{ background: "#07040c", opacity: dip * 0.85 }} />
      {t > 59.4 && <AbsoluteFill style={{ background: "rgba(10,6,20,0.72)", opacity: Math.min(1, (t - 59.4) * 2.5) }} />}
      {t < 59.6 && <div style={{ position: "absolute", inset: 0, transform: "translateY(-530px) scale(0.72)" }}><Words t={t} pulse={pulse} groups={GROUPS} /></div>}
      {t < 59.4 && <div style={{ position: "absolute", left: 0, right: 0, top: 780, height: 330, background: "linear-gradient(180deg, rgba(14,8,26,0) 0%, rgba(14,8,26,0.68) 22%, rgba(14,8,26,0.68) 76%, rgba(14,8,26,0) 100%)" }} />}
      {t < 59.4 && <div style={{ position: "absolute", inset: 0, transform: "translateY(-540px) scale(1.14)" }}><LineCaption t={t} lines={LINES} until={60} /></div>}
      {t >= 55.5 && t < 59.4 && <div style={{ ...CAP, top: 990, fontFamily: "EB Garamond, serif", fontStyle: "italic", fontSize: 34, color: "#fff5e8" }}>Sallallahu Alaihi Wa Alihi Wasallam</div>}
      <EndCard t={t} start={59.4} credit={CREDIT} />
      <div style={{ ...CAP, top: 90, fontWeight: 700, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,245,232,0.85)" }}>@MEHFIL.E_SAMA</div>
      <div style={{ ...CAP, bottom: 60, fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(255,245,232,0.85)", opacity: t > 59.4 ? 0 : 1 }}>JAWAB-E-SHIKWA · ALLAMA IQBAL · AZIZ MIAN</div>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
