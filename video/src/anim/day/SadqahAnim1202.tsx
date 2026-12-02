import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1202sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, Stars, k, flick, PETAL } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";

/* One More Sadqah · 2 Dec 2026 · Short 25 "Ghar walon ke liye Allah aur Rasool" Jami' at-Tirmidhi 3675 (Hazrat Umar
   Radi Allahu Anhu: the Prophet ﷺ ordered us to give sadqah; I brought half my wealth; Abu Bakr Radi Allahu Anhu brought
   everything he had: "What did you leave for your family?" "I left them Allah and His Messenger." Umar: "I will never
   outdo him in anything." Imam Tirmidhi: Hasan Sahih). Timed for Urs Siddiq-e-Akbar, 22 Jumada al-Akhirah.
   NEVER drawn: the Prophet ﷺ, Hazrat Umar, Hazrat Abu Bakr (Radi Allahu Anhuma): their part is told only with objects
   (coins, bags, a scale, an empty room, lamplight) and text. Ordinary modern people appear only in the hook and the
   "do it today" scene. When the Prophet ﷺ is mentioned: REAL Green Dome photos (Pixabay 112360 frame d1110/dome_b1,
   Pixabay 112361 frame d1109/dome_n2). Warm cinematic palette. No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1202_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: "#f8f4eb", top: "#5a3d6b", topD: "#45304f", pants: "#1a1f36", shawl: false, skin: ["#e3b58e", "#c99a72", "#a77850"] };
const WOMAN: Look = { beard: false, cap: null, hijab: "#2f5d73", top: "#8fb3c4", topD: "#6f93a4", shawl: false, long: true, skin: ["#e6bd98", "#cf9d76", "#ad7b55"] };
const BOY: Look = { kid: true, beard: false, cap: "#ffffff", top: "#c0563a", topD: "#9b4430", pants: "#2b3a67", shawl: false, hair: "#24170f" };
const POOR: Look = { beard: true, cap: "#cfc6b4", top: "#7a6a58", topD: "#5e5144", pants: "#4a4034", shawl: true, hair: "#bdb5a8", beardC: "#d8d2c8", skin: ["#c99a72", "#ad7c55", "#8a5d3a"] };

const handR = (a: [number, number]) => { const A = (a[0] * Math.PI) / 180, E = ((a[0] + a[1]) * Math.PI) / 180; return { x: 136 - 195 * Math.sin(A) - 176 * Math.sin(E), y: -645 + 195 * Math.cos(A) + 176 * Math.cos(E) }; };
const Coin: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number }> = ({ x, y, s = 1, r = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><circle r={30} fill={GOLD} stroke="#b88a2e" strokeWidth={5} /><circle r={17} fill="none" stroke="#b88a2e" strokeWidth={3} /></g>
);
/* a cloth money bag */
const Bag: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#8a5a2a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 0 Q -110 -90 -40 -130 L 40 -130 Q 110 -90 80 0 Z" fill={c} stroke="#00000033" strokeWidth={4} />
    <path d="M -40 -130 Q 0 -150 40 -130 L 30 -160 Q 0 -175 -30 -160 Z" fill={c} /><rect x={-44} y={-140} width={88} height={12} rx={6} fill="#5a3b1a" />
    <Coin x={0} y={-60} s={0.8} />
  </g>
);
/* night room with a lamp; empty = how bare the shelves are */
const Room: React.FC<{ t: number; id: string; empty?: number; lamp?: number }> = ({ t, id, empty = 0, lamp = 1 }) => (
  <g>
    <defs><linearGradient id={`rm${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1d1420" /><stop offset="100%" stopColor="#3a2416" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#rm${id})`} />
    <path d="M 120 1480 L 120 520 Q 300 340 480 520 L 480 1480 Z" fill="#120b10" />
    <path d="M 150 1480 L 150 540 Q 300 390 450 540 L 450 1480 Z" fill="#0b1026" />
    <Stars t={t} o={0.6} />
    {[0, 1, 2].map((r) => <g key={r}><rect x={600} y={620 + r * 230} width={380} height={18} rx={6} fill="#5a3b22" />
      {Array.from({ length: 4 }, (_, j) => { const gone = empty > (r * 4 + j) / 12; return gone ? null : <rect key={j} x={620 + j * 90} y={540 + r * 230} width={66} height={80} rx={8} fill={["#8a5a2a", "#a0442c", "#2f5d73", "#6b4a8a"][(r + j) % 4]} />; })}</g>)}
    <rect y={1480} width={W} height={440} fill="#2a1a10" />
    <g transform="translate(540 1100)"><line x1={0} y1={-1100} x2={0} y2={-120} stroke="#4a3020" strokeWidth={4} /><path d="M -50 -120 L 50 -120 L 36 0 L -36 0 Z" fill="#8a5a2a" /><path d="M -32 -104 L 32 -104 L 24 -14 L -24 -14 Z" fill="#ffe2a0" opacity={0.3 + 0.7 * lamp * flick(t, 3)} /><Glow id={`lm${id}`} cx={0} cy={-60} r={600} c="#ffb547" o={0.45 * lamp} /></g>
  </g>
);

/* S0 hook: an ordinary man empties his whole wallet into a sadqah box, then looks back at his home: GHAR WALE? */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const sab = wt(0, "sab"), gh = wt(0, "ghar"), ba = wt(0, "bacha");
  const ra: [number, number] = t < gh ? [-50, 30] : [-6, 8], h = handR(ra);
  const px = 380, py = 1800, ps = 0.95;
  return (
    <g>
      <Room t={t} id="0" />
      <g transform="translate(760 1480)"><rect x={-120} y={-200} width={240} height={200} rx={16} fill="#2e5b45" stroke="#1d3d2e" strokeWidth={6} /><rect x={-55} y={-206} width={110} height={14} rx={7} fill="#0f241b" /><text y={-80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill={GOLD}>SADQAH</text></g>
      {t > sab - 0.3 && t < gh && Array.from({ length: 7 }, (_, i) => { const d = ((t - sab + 0.3) * 1.3 - i * 0.18); if (d < 0 || d > 1) return null; return <Coin key={i} x={interp(d, [0, 1], [px + ps * h.x, 760])} y={interp(d, [0, 1], [py + ps * h.y, 1290]) - Math.sin(d * Math.PI) * 120} s={0.7} r={d * 300} />; })}
      <g transform={`translate(${px} ${py}) scale(${ps})`}><Seeker uid="h02" t={t} look={MAN} blink={blinkAt(t, 1)} smile={t < gh ? 0.4 : 0} brow={t > gh ? 0.8 : 0.2} gazeX={t < gh ? 0.7 : -0.7} gazeY={t < gh ? 0.3 : 0} tilt={t > gh ? -4 : 0} rArm={ra} lArm={[-6, 8]} /></g>
      {t < gh && <rect x={px + ps * h.x - 30} y={py + ps * h.y - 24} width={60} height={40} rx={6} fill="#4a2e1a" transform={`rotate(-30 ${px + ps * h.x} ${py + ps * h.y})`} />}
      {pop(t, gh - 0.1) > 0 && <text x={300} y={760} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110 * pop(t, gh - 0.1)} fill={GOLD} stroke="#140d1c" strokeWidth={10} paintOrder="stroke">GHAR?</text>}
      {pop(t, ba - 0.1) > 0 && <text x={700} y={1080} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84 * pop(t, ba - 0.1)} fill="#fff" stroke="#140d1c" strokeWidth={8} paintOrder="stroke">KYA BACHA?</text>}
    </g>
  );
};
const DomeLight: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#2a1408" opacity={0.14} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${80 + i * 130} -40 L ${150 + i * 130} -40 L ${250 + i * 140} 1920 L ${30 + i * 120} 1920 Z`} fill="#ffe8b0" opacity={0.04 + 0.03 * Math.sin(t * 1.3 + i)} />)}
  </g>
);
/* S2: "Abu Bakr Siddiq brought ALL his wealth": a balance; first a half pile on the left (AADHA), then the room's
   shelves empty one by one into a huge pile on the right (SAARA); the right pan sinks. Nobody is drawn. */
const S_All: React.FC<{ t: number }> = ({ t }) => {
  const a = L(2).start, sa = wt(2, "saara");
  const fill = k(t, a + 0.4, sa + 0.8);
  const tilt = interp(fill, [0, 1], [-8, 14]);
  return (
    <g>
      <Room t={t} id="2" empty={fill} lamp={0.8} />
      <rect width={W} height={H} fill="#000" opacity={0.25} />
      <g transform="translate(540 1420)">
        <rect x={-14} y={-560} width={28} height={560} fill="#b88a2e" /><path d="M -120 0 L 120 0 L 60 -40 L -60 -40 Z" fill="#8a6420" />
        <g transform={`translate(0 -560) rotate(${tilt})`}>
          <rect x={-380} y={-10} width={760} height={20} rx={10} fill={GOLD} />
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 360} 0) rotate(${-tilt})`}>
            <line x1={-110} y1={0} x2={-90} y2={240} stroke="#b88a2e" strokeWidth={4} /><line x1={110} y1={0} x2={90} y2={240} stroke="#b88a2e" strokeWidth={4} />
            <path d="M -140 240 L 140 240 Q 120 300 0 300 Q -120 300 -140 240 Z" fill="#b88a2e" />
            {d < 0 ? <Bag x={0} y={240} s={0.75} c="#6b4a8a" /> : Array.from({ length: Math.round(fill * 5) }, (_, i) => <Bag key={i} x={(i % 3 - 1) * 70} y={240 - Math.floor(i / 3) * 90} s={0.6 + 0.08 * (i % 2)} c={["#8a5a2a", "#a0442c", "#2f5d73", "#5a7a3a", "#8a3b4f"][i]} />)}
          </g>)}
        </g>
      </g>
      <text x={180} y={1300} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill="#cdb4ff" opacity={pop(t, a)}>AADHA</text>
      <text x={900} y={1300} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70 * (0.8 + 0.2 * pop(t, sa - 0.1))} fill={GOLD} opacity={pop(t, sa - 0.1)}>SAARA!</text>
      {t > sa && <Sparkles t={t} at={sa} cx={900} cy={1100} n={14} c={GOLD} />}
    </g>
  );
};
/* S3: "What did you leave for your family?": the now EMPTY room, door ajar, one lamp, a question in gold */
const S_Empty: React.FC<{ t: number }> = ({ t }) => {
  const gh = wt(3, "ghar"), ch = wt(3, "chhoda");
  return (
    <g>
      <g transform={`translate(540 960) scale(${1 + 0.05 * k(t, L(3).start, L(3).end)}) translate(-540 -960)`}><Room t={t} id="3" empty={1} lamp={0.6 + 0.2 * Math.sin(t * 2)} /></g>
      {Array.from({ length: 12 }, (_, i) => { const r = rn(i + 77), d = ((t * 0.15 + r()) % 1); return <circle key={i} cx={200 + r() * 700} cy={1400 - d * 700} r={3 + r() * 4} fill="#ffe2a0" opacity={0.5 * (1 - d)} />; })}
      {pop(t, gh - 0.2) > 0 && <g transform={`translate(540 700) scale(${pop(t, gh - 0.2)})`}><rect x={-420} y={-80} width={840} height={150} rx={40} fill="rgba(20,12,24,0.9)" stroke={GOLD} strokeWidth={5} /><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill={GOLD}>GHAR WALON KE LIYE?</text></g>}
      {t > ch && <text x={540} y={960} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={130 * pop(t, ch)} fill="#fff" opacity={0.9}>?</text>}
    </g>
  );
};
/* S5: Hazrat Umar's words: "I can never outdo him": two lamps on a long road, one far ahead and brighter; a gold title
   SIDDIQ-E-AKBAR rises (text only; nobody drawn) */
const S_Ahead: React.FC<{ t: number }> = ({ t }) => {
  const a = L(5).start, ka = wt(5, "kabhi"), ni = wt(5, "nikal");
  const fwd = k(t, a + 0.5, ni + 0.5);
  return (
    <g>
      <defs><linearGradient id="ah02" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#120b1a" /><stop offset="70%" stopColor="#3a2416" /><stop offset="100%" stopColor="#5a3b22" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#ah02)" />
      <Stars t={t} />
      <path d="M 300 1920 L 520 900 L 560 900 L 780 1920 Z" fill="#6b4a2e" />
      <path d="M 540 1920 L 540 900" stroke="#f2c46b" strokeWidth={6} strokeDasharray="40 40" strokeDashoffset={-t * 120} opacity={0.5} />
      {[{ y: interp(fwd, [0, 1], [1500, 1000]), s: interp(fwd, [0, 1], [1, 0.45]), o: 1 }, { y: 1580, s: 1.05, o: 0.75 }].map((l, i) => (
        <g key={i} transform={`translate(540 ${l.y}) scale(${l.s})`} opacity={l.o}><line x1={0} y1={-180} x2={0} y2={-110} stroke="#5a3b22" strokeWidth={6} /><path d="M -40 -110 L 40 -110 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -96 L 26 -96 L 20 -12 L -20 -12 Z" fill="#ffe2a0" opacity={0.8 * flick(t, i + 5)} /><Glow id={`ah${i}`} cx={0} cy={-55} r={i === 0 ? 320 : 200} c="#ffb547" o={i === 0 ? 0.7 : 0.4} /></g>
      ))}
      <g transform={`translate(540 ${700 - 30 * k(t, ka, ka + 1)}) scale(${pop(t, ka - 0.2)})`}>
        <text textAnchor="middle" fontFamily="Amiri" fontSize={120} fill={GOLD}>صدیقِ اکبر</text>
        <text y={90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#fff" letterSpacing={6}>SIDDIQ-E-AKBAR</text>
        <text y={150} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={32} fill="#cbb98f">Radi Allahu Anhu</text>
      </g>
    </g>
  );
};
/* S6: the Urs: a calendar page 22 JUMADA AL-AKHIR, rose petals, lamps glowing in a row */
const S_Urs: React.FC<{ t: number }> = ({ t }) => {
  const a = L(6).start, ur = wt(6, "urs");
  return (
    <g>
      <defs><linearGradient id="ur02" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1a0f1c" /><stop offset="100%" stopColor="#3d2416" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#ur02)" />
      <Stars t={t} />
      {Array.from({ length: 7 }, (_, i) => { const on = k(t, a + 0.2 + i * 0.3, a + 0.5 + i * 0.3); const x = 100 + i * 147; return <g key={i} transform={`translate(${x} 1420)`}><ellipse cx={0} cy={0} rx={50} ry={16} fill="#8a5a2a" /><path d="M -40 0 Q 0 -30 40 0 Z" fill="#b8893a" />{on > 0 && <><path d={`M 0 ${-30 - 22 * on} Q 12 -24 0 -16 Q -12 -24 0 ${-30 - 22 * on} Z`} fill="#ffcf6a" /><Glow id={`ul${i}`} cx={0} cy={-30} r={160} c="#ffb547" o={0.6 * on * flick(t, i)} /></>}</g>; })}
      <g transform={`translate(540 860) scale(${pop(t, a + 0.1)}) rotate(${-2 + Math.sin(t) * 1.5})`}>
        <rect x={-260} y={-260} width={520} height={520} rx={30} fill="#fbf3e2" /><rect x={-260} y={-260} width={520} height={120} rx={30} fill="#2e5b45" /><rect x={-260} y={-170} width={520} height={30} fill="#2e5b45" />
        <text y={-180} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#fff" letterSpacing={4}>JUMADA AL-AKHIR</text>
        <text y={110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={230} fill="#2e5b45">22</text>
        <text y={200} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill="#8a5a2a">1448 HIJRI</text>
      </g>
      {pop(t, ur - 0.2) > 0 && <g transform={`translate(540 1220) scale(${pop(t, ur - 0.2)})`}><rect x={-380} y={-60} width={760} height={110} rx={50} fill={GOLD} /><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#1d1420">URS SIDDIQ-E-AKBAR</text></g>}
      {t > ur - 0.2 && Array.from({ length: 22 }, (_, i) => { const r = rn(i + 222), d = ((t - ur + 0.2) * (0.25 + r() * 0.2) + r() * 0.4) % 1; return <path key={i} transform={`translate(${r() * W + 60 * Math.sin(t + i)} ${-50 + d * 2000}) rotate(${t * 80 + i * 40}) scale(${0.8 + r() * 0.6})`} d={PETAL} fill={i % 3 ? "#e63950" : "#ff8fa3"} opacity={0.85} />; })}
    </g>
  );
};
/* S7: today, in his memory: an ordinary family gives food to a poor neighbour; the boy drops a coin in the box */
const S_Today: React.FC<{ t: number }> = ({ t }) => {
  const ya = wt(7, "yaad"), sa = wt(7, "sadqah"), za = wt(7, "zaroor");
  const give = k(t, ya - 0.2, ya + 0.6), coin = k(t, sa - 0.1, sa + 0.4);
  const ra: [number, number] = [interp(give, [0, 1], [-6, -60]), interp(give, [0, 1], [8, 30])], h = handR(ra);
  const mx = 360, my = 1820, ms = 0.85;
  return (
    <g>
      <defs><linearGradient id="td02" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2a1a2e" /><stop offset="60%" stopColor="#8a4a2a" /><stop offset="100%" stopColor="#3a2414" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#td02)" />
      {[[0, 760, 300, 760], [760, 700, 320, 820]].map(([x, y, w, hh], i) => <g key={i}><rect x={x} y={y} width={w} height={hh} fill="#2a1a14" /><rect x={x + 60} y={y + 100} width={70} height={90} rx={34} fill="#ffcf7a" opacity={0.5 * flick(t, i + 2)} /></g>)}
      <rect y={1500} width={W} height={420} fill="#3a2414" />
      <Glow id="td02g" cx={540} cy={1300} r={700} c="#ffb547" o={0.3} />
      <g transform="translate(860 1820) scale(0.82)"><Seeker uid="p02" t={t} look={POOR} blink={blinkAt(t, 7)} smile={0.2 + 0.7 * give} gazeX={-0.6} brow={0.4} lArm={give > 0.6 ? [-40, 60] : [-6, 8]} rArm={[-6, 8]} /></g>
      <g transform={`translate(${mx} ${my}) scale(${ms})`}><Seeker uid="m02" t={t} look={MAN} blink={blinkAt(t, 8)} smile={0.7} gazeX={0.6} rArm={ra} lArm={[-6, 8]} /></g>
      <g transform={`translate(${interp(give, [0, 1], [mx + ms * h.x, 690])} ${interp(give, [0, 1], [my + ms * h.y, 1310])})`}><rect x={-60} y={-50} width={120} height={90} rx={14} fill="#c8a06a" /><path d="M -60 -50 L 0 -80 L 60 -50 Z" fill="#b08a55" /><circle cx={-20} cy={-56} r={14} fill="#e63946" /><circle cx={16} cy={-60} r={14} fill="#f4a261" /></g>
      <g transform="translate(150 1860) scale(0.62)"><Seeker uid="w02" t={t} look={WOMAN} blink={blinkAt(t, 9)} smile={0.8} gazeX={0.6} lArm={[-6, 8]} rArm={[-6, 8]} /></g>
      <g transform="translate(560 1880) scale(0.6)"><Seeker uid="b02" t={t} look={BOY} blink={blinkAt(t, 10)} smile={0.9} gazeX={0.3} gazeY={0.4} rArm={t > sa - 0.5 && t < sa + 0.4 ? [-40, 30] : [-6, 8]} lArm={[-6, 8]} /></g>
      <g transform="translate(560 1720)"><rect x={-70} y={-110} width={140} height={110} rx={12} fill="#2e5b45" /><rect x={-34} y={-116} width={68} height={10} rx={5} fill="#0f241b" /></g>
      {t > sa - 0.1 && t < sa + 0.5 && <Coin x={560 + 30 * (1 - coin)} y={interp(coin, [0, 1], [1560, 1615])} s={0.5} />}
      {t > sa + 0.3 && <Sparkles t={t} at={sa + 0.3} cx={560} cy={1610} n={10} c={GOLD} />}
      {pop(t, za - 0.1) > 0 && <g transform={`translate(540 700) scale(${pop(t, za - 0.1)})`}><rect x={-330} y={-70} width={660} height={130} rx={50} fill="rgba(20,12,24,0.9)" stroke={GOLD} strokeWidth={5} /><text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill={GOLD}>AAJ HI, ZAROOR</text></g>}
    </g>
  );
};
/* S8: share = another sadqah: lamps light one after another, a share icon pops */
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(8).start;
  return (
    <g>
      <defs><linearGradient id="sh02" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#120b1a" /><stop offset="100%" stopColor="#2f1d14" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sh02)" />
      <Stars t={t} />
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, a + 0.3 + i * 0.45, a + 0.6 + i * 0.45); const x = 140 + i * 200, y = 1250 - (i % 2) * 140; return <g key={i} transform={`translate(${x} ${y})`}><line x1={0} y1={-500} x2={0} y2={-90} stroke="#5a3b22" strokeWidth={4} /><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on * flick(t, i)} /><Glow id={`sl02${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      <g transform={`translate(540 760) scale(${1.5 * pop(t, a + 0.2)})`}><circle r={110} fill={GOLD} /><path d="M -40 30 Q -30 -40 30 -40 L 30 -70 L 80 -20 L 30 30 L 30 0 Q -20 -5 -40 30 Z" fill="#1d1420" /></g>
      {Array.from({ length: 6 }, (_, i) => { const r = rn(i + 600), d = ((t * 0.4 + r()) % 1); return <Heart key={i} x={200 + r() * 680} y={1500 - d * 600} s={0.5 + r() * 0.4} o={0.5 * (1 - d)} c={GOLD} />; })}
    </g>
  );
};

const HadithCard: React.FC<{ t: number }> = ({ t }) => {
  const a = L(2).start + 0.3, b = L(4).start - 0.1;
  if (t < a || t > b + 0.2) return null;
  const p = pop(t, a, 0.5), o = interp(t, [b - 0.2, b + 0.2], [1, 0]);
  return <div style={{ position: "absolute", left: 50, right: 50, top: 230, opacity: o * p, transform: `translateY(${(1 - p) * 40}px)`, background: "rgba(20,12,24,0.9)", border: `4px solid ${GOLD}`, borderRadius: 36, padding: "22px 24px 18px", textAlign: "center" }}>
    <div style={{ fontFamily: "Amiri", fontSize: 46, color: GOLD, direction: "rtl", lineHeight: 1.55 }}>أَمَرَنَا رَسُولُ اللَّهِ ﷺ أَنْ نَتَصَدَّقَ<br />أَبْقَيْتُ لَهُمُ اللَّهَ وَرَسُولَهُ</div>
    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: "#fff", marginTop: 8, lineHeight: 1.3 }}>"Humein sadqe ka hukm diya gaya... Main un ke liye Allah aur us ke Rasool ko chhod aaya hoon."</div>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#cbb98f", marginTop: 10, letterSpacing: "0.08em" }}>JAMI' AT-TIRMIDHI 3675 · HASAN SAHIH</div>
  </div>;
};

export const SadqahAnim1202: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode; photo?: string }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hook t={t} /> },
    { a: b(0), b: b(1), r: (t) => <DomeLight t={t} />, photo: "d1110/dome_b1.jpg" },
    { a: b(1), b: b(2), r: (t) => <S_All t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Empty t={t} /> },
    { a: b(3), b: b(4), r: (t) => <DomeLight t={t} />, photo: "d1109/dome_n2.jpg" },
    { a: b(4), b: b(5), r: (t) => <S_Ahead t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Urs t={t} /> },
    { a: b(6), b: b(7), r: (t) => <S_Today t={t} /> },
    { a: b(7), b: SADQAH1202_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1202_DUR - 0.7, SADQAH1202_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => 1 - Math.abs(t - b(i)) / 0.16));
  const push = 1 + 0.04 * ((t % 6) / 6);
  const cur = SHOTS.find((s) => t >= s.a && t < s.b);
  return (
    <AbsoluteFill style={{ background: "#140d1c" }}>
      {cur?.photo && (
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <Img src={staticFile(cur.photo)} style={{ width: W, height: H, objectFit: "cover", transformOrigin: "50% 50%", transform: `scale(${1.03 + 0.12 * k(t, cur.a, cur.b)})`, filter: "saturate(1.05) sepia(0.12)" }} />
        </AbsoluteFill>
      )}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {SHOTS.map((s, i) => (t >= s.a && t < s.b ? <g key={i} transform={`translate(540 960) scale(${s.photo ? 1 : push}) translate(-540 -960)`}>{s.r(t)}</g> : null))}
      </svg>
      <div style={{ position: "absolute", top: 110, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: "rgba(20,12,24,0.85)", color: GOLD, border: `3px solid ${GOLD}`, borderRadius: 40, padding: "10px 26px", fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: "0.1em" }}>ONE MORE SADQAH · HADITH</span>
      </div>
      <Card font={FONT} t={t} a={L(0).start + 0.2} b={b(0)} top={260} bg="rgba(20,12,24,0.9)" fg={GOLD} border={`4px solid ${GOLD}`} size={46}>Sab kuch de diya?</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.2} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={40}>Hazrat Umar Farooq (Radi Allahu Anhu)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.6} b={b(1)} top={420} bg={GOLD} fg="#1d1420" size={44}>Jami' at-Tirmidhi 3675</Card>
      <Card font={FONT} t={t} a={wt(1, "aadha")} b={b(1)} top={1180} bg="rgba(20,12,24,0.9)" fg="#cdb4ff" border="4px solid #cdb4ff" size={46}>Aadha maal</Card>
      <HadithCard t={t} />
      <Card font={FONT} t={t} a={L(4).start + 0.2} b={b(4)} top={300} bg="rgba(20,12,24,0.9)" fg={GOLD} border={`4px solid ${GOLD}`} size={44}>Allah aur us ke Rasool ﷺ</Card>
      <Card font={FONT} t={t} a={L(8).start + 0.3} b={SADQAH1202_DUR} top={1000} bg={GOLD} fg="#1d1420" size={48}>Aage bhejein = ek aur sadqah</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.85)" size={54} top={1600} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1202sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
