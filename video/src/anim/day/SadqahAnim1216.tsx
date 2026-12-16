import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timing from "../../day1/d1216sadqah-timing.json";
import { Seeker, Look, interp, blinkAt } from "../qawwali/anim/Seeker";
import { Glow, k } from "../qawwali/anim/QawwaliAnim";
import { Timing, mkT, pop, Captions, Card, Sparkles, Heart, W, H, rn } from "./AnimKit";
import { NightBg, Crescent, Town, Txt, DomeLight, ArCard } from "./SadqahAnim1212";

/* One More Sadqah · 16 Dec 2026 (6 Rajab 1448, Urs of Khwaja Gharib Nawaz Rahmatullahi Alaih)
   Sahih Muslim 2699a (Hazrat Abu Huraira Radi Allahu Anhu): whoever relieves a believer of one of the hardships of
   this world, Allah relieves him of one of the hardships of the Day of Resurrection; Allah helps the servant as long as
   the servant helps his brother. Ordinary modern people only; Khwaja Sahib is never drawn (real dargah photo).
   When the Prophet ﷺ is mentioned: REAL Green Dome photo (d1214/dome_m). No music. */
const TL = timing as unknown as Timing;
const { L, wt } = mkT(TL);
export const SADQAH1216_DUR = TL.total;
const FONT = "'Montserrat', sans-serif";
const GOLD = "#f2c46b";
const MAN: Look = { beard: true, cap: "#f8f4eb", top: "#35607a", topD: "#284a5f", pants: "#1a1f36", shawl: false, skin: ["#e3b58e", "#c99a72", "#a77850"] };
const YNG: Look = { beard: true, cap: null, top: "#8a4b3a", topD: "#6e3a2c", pants: "#2c3446", shawl: false, hair: "#1d120b", skin: ["#d9ab84", "#bd8f69", "#9a6f4c"] };

const Road: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <NightBg t={t} id={id} warm={1} />
    <Crescent x={860} y={300} s={0.5} id={id} />
    <Town t={t} y={1440} />
    <rect y={1600} width={W} height={320} fill="#24170f" />
  </g>
);
const Load: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -150 70 Q -180 -60 -80 -90 Q -20 -130 60 -96 Q 170 -80 150 40 Q 130 100 0 96 Q -130 100 -150 70 Z" fill="#6b625c" stroke="#3f3833" strokeWidth={10} /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill="#fff">MUSHKIL</text></g>
);
/* S0 hook */
const S_Hook: React.FC<{ t: number }> = ({ t }) => {
  const md = wt(0, "madad"), ek = wt(0, "ek");
  return (
    <g>
      <Road t={t} id="160" />
      <g transform="translate(540 1850) scale(0.85)"><Seeker uid="m16a" t={t} look={MAN} blink={blinkAt(t, 1)} brow={0.8} smile={t > ek ? 0.9 : 0.3} gazeY={-0.7} rArm={t > ek - 0.2 ? [-125, -10] : [-6, 8]} lArm={[-6, 8]} tilt={4 * Math.sin(t * 2)} /></g>
      <Txt x={540} y={430} s={pop(t, 0.15)} txt="KYA AAP CHAHTE HAIN..." w={840} />
      <Txt x={540} y={590} s={pop(t, md - 0.4)} txt="ALLAH AAP KI MADAD KARE?" w={920} c="#8fe0b0" />
      <Txt x={540} y={750} s={pop(t, ek - 0.2)} txt="EK KAAM!" w={420} />
      <Sparkles t={t} at={ek} cx={540} cy={750} n={18} c={GOLD} />
    </g>
  );
};
/* S2: lift another's burden in this world; a burden is lifted on the Day of Resurrection */
const S_Lift: React.FC<{ t: number }> = ({ t }) => {
  const mo = wt(2, "momin"), mu = wt(2, "mushkil"), dr = wt(2, "door"), al = wt(2, "allah"), qy = wt(2, "qayamat"), dr2 = wt(2, "door", 1);
  if (t < al - 0.15) {
    const come = k(t, L(2).start, mu), lift = k(t, dr - 0.3, dr + 0.7);
    const ly = interp(lift, [0, 1], [1120, 830]);
    return (
      <g>
        <Road t={t} id="162" />
        <g transform="translate(700 1850) scale(0.72)"><Seeker uid="y16b" t={t} look={YNG} blink={blinkAt(t, 2)} smile={0.05 + 0.9 * lift} brow={lift > 0.5 ? 0.3 : -0.8} tilt={8 * (1 - lift)} nod={14 * (1 - lift)} rArm={[-30, 100]} lArm={[-30, 100]} gazeX={-0.6 * lift} /></g>
        <g transform={`translate(${interp(come, [0, 1], [80, 340])} ${1850 - (come > 0 && come < 1 ? 16 * Math.abs(Math.sin(t * 8)) : 0)}) scale(0.72)`}><Seeker uid="m16b" t={t} look={MAN} blink={blinkAt(t, 3)} smile={1} gazeX={0.8} rArm={lift > 0 ? [interp(lift, [0, 1], [-40, -110]), 30] : [-6, 8]} lArm={[-6, 8]} /></g>
        <Load x={interp(lift, [0, 1], [700, 560])} y={ly} />
        <Txt x={540} y={380} s={pop(t, mo - 0.3)} txt="EK MOMIN KI" w={520} />
        <Txt x={540} y={530} s={pop(t, dr - 0.2)} txt="EK MUSHKIL DOOR" w={680} c="#8fe0b0" />
        <Sparkles t={t} at={dr + 0.5} cx={560} cy={850} n={16} c={GOLD} />
      </g>
    );
  }
  const go = k(t, dr2 - 0.6, dr2 + 0.6);
  return (
    <g>
      <NightBg t={t} id="162q" warm={1} />
      <rect y={1100} width={W} height={820} fill={GOLD} opacity={0.08} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${40 + i * 125} 1920 L ${520 + i * 6} 760 L ${560 + i * 6} 760 L ${140 + i * 125} 1920 Z`} fill="#ffd88a" opacity={0.05 + 0.03 * Math.sin(t * 2 + i)} />)}
      <g opacity={1 - go}><Load x={540} y={interp(go, [0, 1], [1220, 700])} s={1.25} /></g>
      <Txt x={540} y={430} s={pop(t, qy - 0.3)} txt="QAYAMAT KE DIN" w={660} />
      <Txt x={540} y={590} s={pop(t, dr2 - 0.4)} txt="US KI MUSHKIL DOOR" w={780} c="#8fe0b0" />
      <Sparkles t={t} at={dr2 + 0.3} cx={540} cy={1000} n={24} c={GOLD} />
    </g>
  );
};
/* S3: Allah helps the servant as long as he helps his brother */
const S_Brother: React.FC<{ t: number }> = ({ t }) => {
  const al = wt(3, "allah"), md = wt(3, "madad"), jb = wt(3, "jab"), bh = wt(3, "bhai");
  const walk = k(t, L(3).start, L(3).end);
  const y = 1850, step = (p: number) => 10 * Math.abs(Math.sin(t * 6 + p));
  return (
    <g>
      <Road t={t} id="163" />
      {Array.from({ length: 46 }, (_, i) => { const r = rn(i + 163), x = r() * W, yy = ((r() * 1500 + t * (90 + r() * 80)) % 1500); return <circle key={i} cx={x} cy={yy} r={3 + r() * 4} fill="#ffd88a" opacity={0.7 * k(t, al - 0.2, al + 0.6)} />; })}
      <g transform={`translate(${interp(walk, [0, 1], [270, 340])} ${y - step(0)}) scale(0.7)`}><Seeker uid="m16c" t={t} look={MAN} blink={blinkAt(t, 4)} smile={1} gazeX={0.8} rArm={[-35, 40]} lArm={[-6, 8]} /></g>
      <g transform={`translate(${interp(walk, [0, 1], [660, 730])} ${y - step(1.6)}) scale(0.7)`}><Seeker uid="y16c" t={t} look={YNG} blink={blinkAt(t, 5)} smile={0.9} gazeX={-0.8} lArm={[-35, 40]} rArm={[-6, 8]} /></g>
      <Txt x={540} y={520} s={pop(t, md - 0.3)} txt="BANDE KI MADAD" w={680} />
      <Txt x={540} y={690} s={pop(t, jb - 0.2)} txt="JAB TAK WOH" w={520} c="#8fe0b0" />
      <Txt x={540} y={860} s={pop(t, bh - 0.3)} txt="BHAI KI MADAD MEIN" w={780} c="#8fe0b0" />
      <Sparkles t={t} at={bh + 0.2} cx={540} cy={1200} n={16} c={GOLD} />
    </g>
  );
};
/* S5: three kinds of worry to lighten */
const Ring: React.FC<{ x: number; y: number; s: number; label: string; children: React.ReactNode }> = ({ x, y, s, label, children }) => s <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={150} fill="rgba(251,243,226,0.14)" stroke={GOLD} strokeWidth={6} />{children}<text y={215} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#fff">{label}</text></g>
);
const S_Task: React.FC<{ t: number }> = ({ t }) => {
  const ha = wt(5, "halki"), qz = wt(5, "qarz"), sf = wt(5, "safar"), dw = wt(5, "dawa");
  const paid = pop(t, qz + 0.35);
  return (
    <g>
      <Road t={t} id="165" />
      <g transform="translate(540 1870) scale(0.66)"><Seeker uid="m16t" t={t} look={MAN} blink={blinkAt(t, 6)} smile={1} gazeY={-0.6} brow={0.4} rArm={t > qz - 0.3 ? [-60, 60 + 8 * Math.sin(t * 7)] : [-6, 8]} lArm={[-6, 8]} /></g>
      <Txt x={540} y={400} s={pop(t, ha - 0.3)} txt="PARESHANI HALKI KAREIN" w={880} />
      <Ring x={220} y={740} s={pop(t, qz - 0.15)} label="QARZ">
        <rect x={-62} y={-88} width={124} height={170} rx={10} fill="#fbf3e2" />{[-55, -25, 5, 35].map((yy) => <line key={yy} x1={-40} y1={yy} x2={40} y2={yy} stroke="#b9a582" strokeWidth={9} />)}
        {paid > 0 && <g transform={`scale(${paid}) rotate(-18)`}><rect x={-90} y={-36} width={180} height={72} rx={10} fill="rgba(251,243,226,0.9)" stroke="#2ec27e" strokeWidth={10} /><text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#2ec27e">PAID</text></g>}
      </Ring>
      <Ring x={540} y={740} s={pop(t, sf - 0.15)} label="SAFAR">
        <rect x={-95} y={-62} width={190} height={110} rx={28} fill="#2a9d8f" />{[-66, -18, 30].map((xx) => <rect key={xx} x={xx} y={-42} width={36} height={34} rx={6} fill="#dff4f1" />)}<circle cx={-55} cy={52} r={22} fill="#1d1420" stroke="#fff" strokeWidth={6} /><circle cx={55} cy={52} r={22} fill="#1d1420" stroke="#fff" strokeWidth={6} />
      </Ring>
      <Ring x={860} y={740} s={pop(t, dw - 0.15)} label="DAWA">
        <rect x={-60} y={-62} width={120} height={150} rx={22} fill="#fff" /><rect x={-40} y={-94} width={80} height={34} rx={8} fill="#2a9d8f" /><path d="M -12 -22 h 24 v 24 h 24 v 24 h -24 v 24 h -24 v -24 h -24 v -24 h 24 Z" fill="#2a9d8f" />
      </Ring>
    </g>
  );
};
/* S6: if nothing big: just listen */
const S_Listen: React.FC<{ t: number }> = ({ t }) => {
  const bt = wt(6, "baat"), tw = wt(6, "tawajjuh"), sn = wt(6, "sun");
  const happy = k(t, sn, sn + 0.8);
  return (
    <g>
      <Road t={t} id="166" />
      <rect x={120} y={1560} width={840} height={44} rx={20} fill="#8a5a2a" /><rect x={160} y={1600} width={30} height={220} fill="#6e452c" /><rect x={890} y={1600} width={30} height={220} fill="#6e452c" />
      <g transform="translate(330 1830) scale(0.66)"><Seeker uid="y16d" t={t} look={YNG} blink={blinkAt(t, 7)} smile={0.1 + 0.8 * happy} brow={-0.6 + happy} gazeX={0.7} mouthOpen={t > bt - 0.3 && t < sn ? 0.15 + 0.14 * Math.sin(t * 13) : 0} rArm={[-30 + 8 * Math.sin(t * 4), 90]} lArm={[-6, 8]} tilt={4 * (1 - happy)} /></g>
      <g transform="translate(750 1830) scale(0.66)"><Seeker uid="m16d" t={t} look={MAN} blink={blinkAt(t, 8)} smile={0.6} gazeX={-0.8} tilt={-8} nod={6 * Math.sin(t * 3) * k(t, tw, tw + 0.3)} lArm={[-10, 110]} rArm={[-10, 110]} /></g>
      {pop(t, bt - 0.3) > 0 && <g transform={`translate(330 760) scale(${pop(t, bt - 0.3)})`}><rect x={-200} y={-90} width={400} height={170} rx={70} fill="#fbf3e2" />{[-80, 0, 80].map((xx, i) => <circle key={xx} cx={xx} cy={-5 + 8 * Math.sin(t * 7 + i)} r={22} fill={happy > 0.5 ? GOLD : "#8d8794"} />)}<path d="M -60 75 L -90 150 L 10 78 Z" fill="#fbf3e2" /></g>}
      <Txt x={540} y={420} s={pop(t, tw - 0.3)} txt="TAWAJJUH SE SUNEIN" w={800} />
      <Sparkles t={t} at={sn + 0.2} cx={540} cy={1000} n={14} c={GOLD} />
    </g>
  );
};
const S_Share: React.FC<{ t: number }> = ({ t }) => {
  const a = L(7).start, kl = wt(7, "madad"), cm = wt(7, "video"), bh = wt(7, "bhejein");
  const txt = "Yeh video bhejein...";
  return (
    <g>
      <NightBg t={t} id="16z" />
      <Crescent x={540} y={560} s={0.6} id="16z" />
      <g transform={`translate(540 1040) scale(${pop(t, a + 0.15)})`}>
        <rect x={-430} y={-200} width={860} height={360} rx={44} fill="#fbf3e2" stroke={GOLD} strokeWidth={8} />
        <text y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#4a3020">AAJ KIS KI MADAD KARENGE?</text>
        <rect x={-340} y={-60} width={680} height={130} rx={60} fill="#fff" stroke="#c9b48a" strokeWidth={5} />
        <text x={-300} y={22} fontFamily={FONT} fontWeight={700} fontSize={48} fill="#2a1a10">{txt.slice(0, Math.floor(k(t, kl, cm + 0.8) * txt.length))}{Math.sin(t * 8) > 0 ? "|" : ""}</text>
      </g>
      {Array.from({ length: 5 }, (_, i) => { const on = k(t, bh - 0.8 + i * 0.25, bh - 0.5 + i * 0.25); const x = 140 + i * 200, y = 1500 - (i % 2) * 90; return <g key={i} transform={`translate(${x} ${y})`}><path d="M -40 -90 L 40 -90 L 30 0 L -30 0 Z" fill="#8a5a2a" /><path d="M -26 -78 L 26 -78 L 20 -10 L -20 -10 Z" fill="#ffe2a0" opacity={0.15 + 0.85 * on} /><Glow id={`sl16${i}`} cx={0} cy={-45} r={200} c="#ffb547" o={0.6 * on} /></g>; })}
      {Array.from({ length: 6 }, (_, i) => { const r = rn(i + 616), d = ((t * 0.4 + r()) % 1); return <Heart key={i} x={200 + r() * 680} y={1550 - d * 500} s={0.5 + r() * 0.4} o={0.5 * (1 - d)} c={GOLD} />; })}
    </g>
  );
};
export const SadqahAnim1216: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const b = (i: number) => (L(i).end + (L(i + 1)?.start ?? L(i).end + 0.4)) / 2;
  const SHOTS: { a: number; b: number; r: (t: number) => React.ReactNode; photo?: string }[] = [
    { a: 0, b: b(0), r: (t) => <S_Hook t={t} /> },
    { a: b(0), b: b(1), r: (t) => <DomeLight t={t} />, photo: "d1214/dome_m.jpg" },
    { a: b(1), b: b(2), r: (t) => <S_Lift t={t} /> },
    { a: b(2), b: b(3), r: (t) => <S_Brother t={t} /> },
    { a: b(3), b: b(4), r: () => null, photo: "d1215/ajmer_night.jpg" },
    { a: b(4), b: b(5), r: (t) => <S_Task t={t} /> },
    { a: b(5), b: b(6), r: (t) => <S_Listen t={t} /> },
    { a: b(6), b: SADQAH1216_DUR + 1, r: (t) => <S_Share t={t} /> },
  ];
  const fade = Math.max(interp(t, [0, 0.25], [1, 0]), interp(t, [SADQAH1216_DUR - 0.7, SADQAH1216_DUR], [0, 1]));
  const dip = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => 1 - Math.abs(t - b(i)) / 0.16));
  const push = 1 + 0.035 * ((t % 7) / 7);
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
      <Card font={FONT} t={t} a={L(1).start + 0.3} b={b(1)} top={260} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={38}>Abu Huraira (Radi Allahu Anhu)</Card>
      <Card font={FONT} t={t} a={L(1).start + 0.7} b={b(1)} top={420} bg={GOLD} fg="#1d1420" size={44}>Sahih Muslim 2699</Card>
      <ArCard t={t} a={L(2).start + 0.15} b={wt(2, "allah") - 0.3} top={1180} fs={44} ar="مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا" ro={"\"Jo kisi momin ki dunya ki ek mushkil door kare...\""} ref_="SAHIH MUSLIM 2699" />
      <ArCard t={t} a={L(3).start + 0.15} b={b(3) - 0.2} top={180} fs={42} ar="وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ" ro={"\"Allah bande ki madad mein rehta hai, jab tak banda apne bhai ki madad mein rehta hai.\""} ref_="SAHIH MUSLIM 2699" />
      <Card font={FONT} t={t} a={L(4).start + 0.3} b={b(4) - 0.1} top={260} bg={GOLD} fg="#1d1420" size={48}>6 Rajab · Urs Mubarak</Card>
      <Card font={FONT} t={t} a={L(4).start + 0.8} b={b(4) - 0.1} top={1330} bg="rgba(20,12,24,0.9)" fg="#fff" border={`4px solid ${GOLD}`} size={38}>Khwaja Gharib Nawaz (Rahmatullahi Alaih)<br />Ajmer Sharif</Card>
      <Card font={FONT} t={t} a={L(7).start + 0.3} b={SADQAH1216_DUR} top={260} bg={GOLD} fg="#1d1420" size={44}>Kisi apne ko bhejein</Card>
      <Captions t={t} TL={TL} font={FONT} hi={GOLD} base="#a99b86" done="#ffffff" bg="rgba(20,12,24,0.88)" size={52} top={1640} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(fade, dip) }} />
      {withAudio && <Audio src={staticFile("day1/d1216sadqah-mix.m4a")} />}
    </AbsoluteFill>
  );
};
