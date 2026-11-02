import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";

// cue frames (gen_words, TOTAL 1363)
const F = {
  title: 17, soft: 99, isnt: 143, staying: 172, selfcontrol: 255, discipline: 309,
  studies: 390, spend: 476, heart: 635, nerve: 715, spine: 809, boundaries: 870,
  help: 958, used: 989, nice: 1057, hard: 1132, power: 1186, sub: 1225,
};
const BG0 = "#fff6e2", BG1 = "#ffe6b0", INK = "#23252e", GRN = "#2fae5f", RED = "#ef5a4f", BLU = "#3a7afe", PINK = "#ff5a7a", YLW = "#ffcf3a", MUT = "#8a8674";
const HOST = { ...CAST[27], skin: "#f8dcc0" }; // Nurse, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);

const Sky: React.FC = () => (
  <g><defs><radialGradient id="sky" cx="50%" cy="32%" r="92%"><stop offset="0" stopColor={BG0} /><stop offset="1" stopColor={BG1} /></radialGradient></defs><rect width={VW} height={VH} fill="url(#sky)" /></g>
);
const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.14 }) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill="#000" opacity={o} />;
const PenText: React.FC<{ f: number; at: number; dur?: number; x: number; y: number; text: string; fs: number; fill?: string; stroke?: string; sw?: number; anchor?: "start" | "middle" | "end"; under?: string }> = ({ f, at, dur = 16, x, y, text, fs, fill = INK, stroke, sw = 0, anchor = "middle", under }) => {
  if (f < at) return null;
  const w = text.length * fs * 0.62;
  const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  const p = eout(clamp01((f - at) / dur));
  const id = `pen_${Math.round(x)}_${Math.round(y)}_${at}`;
  const nibX = left + (w + 14) * p, writing = p < 1;
  return (
    <g>
      <defs><clipPath id={id}><rect x={left - 8} y={y - fs} width={Math.max(0.001, (w + 16) * p)} height={fs * 1.7} /></clipPath></defs>
      <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={fs} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round" clipPath={`url(#${id})`}>{text}</text>
      {under && <line x1={left} y1={y + fs * 0.26} x2={left + w * p} y2={y + fs * 0.26} stroke={under} strokeWidth={Math.max(3, fs * 0.07)} strokeLinecap="round" />}
      {writing && <g transform={`translate(${nibX} ${y - fs * 0.34}) rotate(32)`}><rect x={-6} y={-78} width={18} height={70} rx={4} fill="#2b2b33" /><rect x={-6} y={-94} width={18} height={18} rx={2} fill="#f3c42e" /><path d="M-6 -8 L12 -8 L3 16 Z" fill="#2b2b33" /><circle cx={3} cy={11} r={3.2} fill="#111" /></g>}
    </g>
  );
};
const Cover: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {f < 104 && <g opacity={1 - ramp(f, 80, 100)}><PenText f={f} at={6} dur={30} x={VW / 2} y={VH * 0.4} text="STRONGEST" fs={150} fill={YEL} stroke={INKC} sw={14} /><PenText f={f} at={34} dur={24} x={VW / 2} y={VH * 0.4 + 110} text="WHY KIND PEOPLE WIN" fs={48} fill={INK} /></g>}
    <PenText f={f} at={100} dur={20} x={VW / 2} y={300} text="STRONGEST" fs={60} fill={YEL} stroke={INKC} sw={9} />
  </g>
);
const Heart: React.FC<{ x: number; y: number; s: number; c?: string; o?: number }> = ({ x, y, s, c = PINK, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 14 C -18 -4 -34 -8 -34 -24 C -34 -36 -20 -40 -10 -32 C -4 -27 0 -20 0 -20 C 0 -20 4 -27 10 -32 C 20 -40 34 -36 34 -24 C 34 -8 18 -4 0 14 Z" fill={c} opacity={o} />
);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 540, y = 1450, s = 0.9, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={28} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky />
    {/* an armored heart: soft but strong */}
    {f >= F.isnt && <g transform={`translate(540 860) scale(${clamp01(pop(f, F.isnt, 14))})`} opacity={clamp01(pop(f, F.isnt, 14))}>
      <Heart x={0} y={0} s={3.4} c={PINK} />
      <path d="M-70 -30 a70 70 0 0 1 140 0 l0 40 a70 50 0 0 1 -140 0 Z" fill="none" stroke={INK} strokeWidth={10} opacity={0.0} />
      <g transform="translate(0 -14)"><path d="M0 -70 L54 -46 L54 10 Q54 54 0 78 Q-54 54 -54 10 L-54 -46 Z" fill="none" stroke="#9aa3b8" strokeWidth={10} /><path d="M-26 2 l16 18 l32 -40" stroke="#9aa3b8" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>}
    <PenText f={f} at={F.soft} dur={18} x={540} y={620} text="SOFT? NO." fs={70} fill={RED} stroke={INKC} sw={7} under={RED} />
    <Narr f={f} wave={f > F.title + 10 && f < F.soft ? 1 : 0} />
  </g>
);
const S1_Control: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky />
    {/* dumbbell = mental muscle / discipline */}
    <g transform={`translate(540 900) scale(${clamp01(pop(f, F.selfcontrol, 14))}) rotate(-12)`}>
      <rect x={-130} y={-20} width={260} height={40} rx={12} fill={INK} />
      <rect x={-185} y={-66} width={62} height={132} rx={16} fill={INK} /><rect x={123} y={-66} width={62} height={132} rx={16} fill={INK} />
      <rect x={-230} y={-50} width={48} height={100} rx={14} fill={INK} /><rect x={182} y={-50} width={48} height={100} rx={14} fill={INK} />
      <circle cx={0} cy={0} r={22} fill={YEL} />
    </g>
    <PenText f={f} at={F.selfcontrol} dur={18} x={540} y={560} text="SELF-CONTROL" fs={66} fill={INK} under={YEL} />
    {f >= F.discipline && <Chip x={540} y={1180} w={600} label="SAME MUSCLE AS DISCIPLINE" hue={INK} p={pop(f, F.discipline, 12)} fs={30} />}
    <Narr f={f} x={340} y={1430} s={0.82} mood="neutral" />
  </g>
);
const S2_Give: React.FC<{ f: number }> = ({ f }) => {
  const give = clamp01((f - F.spend) / 60);
  const meter = eio(ramp(f, F.spend + 20, F.heart - 20));
  return (
    <g>
      <Sky />
      <Narr f={f} x={330} y={1430} s={0.82} />
      {/* give a heart/coin to another; their happiness meter rises */}
      {give > 0 && <Heart x={lerp(430, 720, give)} y={lerp(980, 940, give)} s={1.6} o={1 - ramp(f, F.spend + 60, F.spend + 90)} />}
      <g transform="translate(800 1020)"><circle r={60} fill={YEL} stroke={INK} strokeWidth={8} /><circle cx={-18} cy={-8} r={6} fill={INK} /><circle cx={18} cy={-8} r={6} fill={INK} /><path d="M-22 16 q22 24 44 0" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      <g transform="translate(940 1020)"><rect x={-22} y={-180} width={44} height={180} rx={12} fill="#efe3c0" stroke={INK} strokeWidth={4} /><rect x={-22} y={lerp(0, -174, meter)} width={44} height={174 * meter} rx={12} fill={GRN} /></g>
      <PenText f={f} at={F.spend} dur={18} x={520} y={560} text="GIVING WINS" fs={70} fill={GRN} stroke={INKC} sw={7} under={GRN} />
    </g>
  );
};
const S3_Calm: React.FC<{ f: number }> = ({ f }) => {
  const pulse = 1 + Math.sin(f * (f < F.nerve ? 0.3 : 0.12)) * 0.08;
  return (
    <g>
      <Sky />
      <Narr f={f} x={340} y={1440} s={0.82} mood="happy" />
      <g transform={`translate(720 900) scale(${pulse})`}><Heart x={0} y={0} s={3.2} c={PINK} /></g>
      {/* calming nerve line */}
      <path d={`M470 900 q 40 -40 80 0 t 80 0 t 80 0`} stroke={BLU} strokeWidth={8} fill="none" opacity={clamp01(pop(f, F.nerve, 14))} />
      {f >= F.nerve && <Chip x={560} y={1120} w={540} label="CALMS YOUR WHOLE BODY" hue={BLU} p={pop(f, F.nerve, 12)} fs={30} />}
      <PenText f={f} at={F.heart} dur={18} x={540} y={560} text="GOOD FOR YOUR HEART" fs={54} fill={PINK} stroke={INKC} sw={6} under={PINK} />
    </g>
  );
};
const S4_Boundary: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky />
    <Narr f={f} x={340} y={1440} s={0.85} mood="neutral" />
    {/* helping hand + a STOP boundary */}
    <g transform="translate(720 960)" opacity={clamp01(pop(f, F.spine, 14))}>
      <circle r={90} fill="#fff" stroke={RED} strokeWidth={12} /><line x1={-54} y1={0} x2={54} y2={0} stroke={RED} strokeWidth={12} strokeLinecap="round" />
      <text y={150} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={RED}>BOUNDARY</text>
    </g>
    <PenText f={f} at={F.boundaries} dur={18} x={520} y={560} text="KIND, NOT WEAK" fs={60} fill={INK} under={YEL} />
    {f >= F.used && <Chip x={540} y={1210} w={620} label="HELP — BUT DON'T BE USED" hue={RED} p={pop(f, F.used, 12)} fs={30} />}
  </g>
);
const S5_Power: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky />
    {/* radiating power lines behind a standing strong figure */}
    <g transform="translate(540 980)" opacity={clamp01(pop(f, F.power, 14))}>
      {[...Array(12)].map((_, i) => <rect key={i} x={-6} y={-300} width={12} height={90} rx={6} fill={YEL} opacity={0.7} transform={`rotate(${i * 30})`} />)}
    </g>
    <Narr f={f} x={540} y={1440} s={0.95} wave={f > F.power ? 1 : 0} mood="happy" />
    {f >= F.power && <Stamp f={f} at={F.power} x={540} y={720} text="THAT'S POWER" hue={YEL} fs={74} rot={-5} />}
  </g>
);
const S6_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky />
    <Outro f={f} at={F.sub} light />
    <Narr f={f} x={540} y={1510} s={0.82} wave={1} />
  </g>
);

export const KindStrongFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.staying, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.2 }], [F.soft, { x: 540, y: 900, z: 1.12 }], [F.staying, { x: 540, y: 980, z: 1.1 }]] },
    { from: F.staying, to: F.studies, tr: "push", render: () => <S1_Control f={f} />, cam: [[F.staying, { x: 540, y: 820, z: 1.1 }], [F.selfcontrol, { x: 560, y: 880, z: 1.14 }], [F.studies, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.studies, to: F.heart, tr: "whip", render: () => <S2_Give f={f} />, cam: [[F.studies, { x: 540, y: 820, z: 1.1 }], [F.spend, { x: 560, y: 940, z: 1.12 }], [F.heart, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.heart, to: F.spine, tr: "wipe", render: () => <S3_Calm f={f} />, cam: [[F.heart, { x: 540, y: 820, z: 1.1 }], [F.nerve, { x: 560, y: 920, z: 1.12 }], [F.spine, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.spine, to: F.nice, tr: "push", render: () => <S4_Boundary f={f} />, cam: [[F.spine, { x: 540, y: 850, z: 1.1 }], [F.used, { x: 560, y: 950, z: 1.12 }], [F.nice, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.nice, to: F.sub, tr: "flash", render: () => <S5_Power f={f} />, cam: [[F.nice, { x: 540, y: 1000, z: 1.12 }], [F.power, { x: 540, y: 920, z: 1.08 }], [F.sub, { x: 540, y: 1000, z: 1.04 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S6_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.soft, 0.08], [F.selfcontrol, 0.08], [F.spend, 0.08], [F.heart, 0.08], [F.spine, 0.08], [F.power, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="kindstrong" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
