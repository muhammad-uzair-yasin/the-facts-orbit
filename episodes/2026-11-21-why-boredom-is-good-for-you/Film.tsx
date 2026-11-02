import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  why: 17, good: 59, phones: 110, needsit: 203, wander: 257, dmn: 318, ideas: 420,
  studies: 523, moreideas: 617, reflect: 703, process: 780,
  line: 886, dontreach: 948, bebored: 994, hiding: 1047, sub: 1135,
};
const HOST = { ...CAST[8], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={8} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);

const Phone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-48} y={-86} width={96} height={172} rx={18} fill="#fff" stroke={INK} strokeWidth={7} />
    <rect x={-36} y={-64} width={72} height={116} rx={6} fill={YLW} opacity={0.55} />
    <circle cy={68} r={7} fill={INK} />
  </g>
);
const NoSign: React.FC<{ x: number; y: number; r?: number; p?: number }> = ({ x, y, r = 78, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${clamp01(p)})`} stroke={RED} strokeWidth={12} fill="none" strokeLinecap="round">
    <circle r={r} /><line x1={-r * 0.7} y1={-r * 0.7} x2={r * 0.7} y2={r * 0.7} />
  </g>
);
const Brain: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={120} fill={YEL} opacity={0.18 * clamp01(glow)} />
    <path d="M-70 10 a34 34 0 0 1 22 -54 a30 30 0 0 1 48 -6 a30 30 0 0 1 48 6 a34 34 0 0 1 22 54 a30 30 0 0 1 -22 48 a34 34 0 0 1 -48 10 a34 34 0 0 1 -48 -10 a30 30 0 0 1 -22 -48 z"
      fill={mix("#ffd9a8", YLW, clamp01(glow))} stroke={INK} strokeWidth={7} />
    <path d="M0 -58 q-16 28 0 54 q16 26 0 56" stroke={INK} strokeWidth={5} fill="none" opacity={0.6} />
    <path d="M-34 -20 q18 10 0 24" stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
    <path d="M34 -20 q-18 10 0 24" stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
  </g>
);
const Bulb: React.FC<{ x: number; y: number; s?: number; p?: number }> = ({ x, y, s = 1, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * clamp01(p)})`}>
    {[...Array(8)].map((_, i) => <line key={i} x1={0} y1={-52} x2={0} y2={-66} stroke={YLW} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
    <circle r={34} fill={YLW} stroke={INK} strokeWidth={6} />
    <rect x={-15} y={28} width={30} height={20} rx={5} fill="#cdb15f" stroke={INK} strokeWidth={5} />
  </g>
);
const Mirror: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={40} width={20} height={120} rx={6} fill={INK} />
    <ellipse rx={78} ry={100} fill="#eaf3ff" stroke={INK} strokeWidth={8} />
    <ellipse cx={-22} cy={-24} rx={22} ry={40} fill="#fff" opacity={0.7} transform="rotate(-18)" />
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.why + 10 && f < F.phones ? 1 : 0} /></g>
);
const S1_Phones: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(540 850)"><Phone x={0} y={0} s={1.2} /><NoSign x={0} y={0} r={96} p={pop(f, F.phones + 24, 14)} /></g>
    <PenText f={f} at={F.phones} dur={18} x={540} y={500} text="KILL BOREDOM?" fs={60} fill={RED} stroke={INKC} sw={6} under={RED} />
    {f >= F.needsit && <Chip x={560} y={1180} w={520} label="YOUR BRAIN NEEDS IT" hue={GRN} p={pop(f, F.needsit, 12)} fs={30} />}
    <Narr f={f} mood="neutral" />
  </g>
);
const S2_Wander: React.FC<{ f: number }> = ({ f }) => {
  const t = clamp01((f - F.wander) / 160);
  const pts = [...Array(40)].map((_, i) => `${180 + i * 18} ${760 + Math.sin(i * 0.5) * 70}`);
  const dotI = Math.floor(t * 39);
  const [dx, dy] = pts[dotI].split(" ").map(Number);
  return (
    <g><Sky />
      <path d={`M${pts.join(" L")}`} stroke={BLU} strokeWidth={6} fill="none" strokeDasharray="4 14" strokeLinecap="round" opacity={clamp01(pop(f, F.wander, 14))} />
      <circle cx={dx} cy={dy} r={14} fill={BLU} stroke={INK} strokeWidth={5} />
      <Brain x={540} y={1060} s={0.8} glow={ramp(f, F.dmn, F.dmn + 60)} />
      <PenText f={f} at={F.wander} dur={18} x={540} y={470} text="MIND WANDERS" fs={60} fill={INK} under={YEL} />
      {f >= F.dmn && <Chip x={560} y={1230} w={600} label="DEFAULT MODE NETWORK" hue={BLU} p={pop(f, F.dmn, 12)} fs={28} />}
      {f >= F.ideas && [["CREATE", -300], ["PLAN", 0], ["IDEAS", 300]].map(([w, ox], k) => (
        <g key={k} opacity={clamp01(pop(f, F.ideas + k * 8, 10))}><Bulb x={540 + (ox as number)} y={1420} s={0.62} /><text x={540 + (ox as number)} y={1500} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={INK}>{w}</text></g>
      ))}
    </g>
  );
};
const S3_Studies: React.FC<{ f: number }> = ({ f }) => {
  const burst = ramp(f, F.moreideas, F.moreideas + 50);
  return (
    <g><Sky />
      <g transform="translate(360 880)" opacity={clamp01(1 - burst)}><rect x={-80} y={-80} width={160} height={160} rx={14} fill={MUT} stroke={INK} strokeWidth={7} /><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#fff">BORING</text></g>
      <g transform="translate(720 880)"><path d="M-70 0 L30 0 M10 -18 L36 0 L10 18" stroke={GRN} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp01(pop(f, F.moreideas - 10, 14))} /></g>
      {[[760, 760], [880, 900], [800, 1020]].map(([bx, by], k) => <Bulb key={k} x={bx} y={by} s={0.7} p={pop(f, F.moreideas + k * 10, 12)} />)}
      <PenText f={f} at={F.studies} dur={18} x={540} y={470} text="BORING TASK FIRST" fs={50} fill={INK} under={YEL} />
      {f >= F.moreideas && <Chip x={560} y={1220} w={600} label="MORE CREATIVE AFTER" hue={GRN} p={pop(f, F.moreideas, 12)} fs={30} />}
      <Narr f={f} x={300} y={1510} s={0.72} />
    </g>
  );
};
const S4_Reflect: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <Mirror x={540} y={860} s={1.0} />
    <PenText f={f} at={F.reflect} dur={18} x={540} y={470} text="SELF-REFLECTION" fs={54} fill={BLU} stroke={INKC} sw={6} under={BLU} />
    {f >= F.process && <Chip x={560} y={1200} w={600} label="YOU PROCESS YOUR LIFE" hue={BLU} p={pop(f, F.process, 12)} fs={28} />}
    <Narr f={f} x={300} y={1510} s={0.72} mood="neutral" />
  </g>
);
const S5_Line: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g opacity={clamp01(1 - ramp(f, F.bebored, F.bebored + 30))}><Phone x={720} y={860} s={1.0} /><NoSign x={720} y={860} r={84} p={pop(f, F.dontreach, 14)} /></g>
    <PenText f={f} at={F.line} dur={18} x={540} y={470} text="WAITING IN LINE" fs={54} fill={INK} under={YEL} />
    {f >= F.bebored && <Stamp f={f} at={F.bebored} x={540} y={880} text="LET YOURSELF BE BORED" hue={YEL} fs={40} rot={-5} />}
    {f >= F.hiding && <Chip x={560} y={1200} w={640} label="IDEAS HIDE IN EMPTY SPACE" hue={GRN} p={pop(f, F.hiding, 12)} fs={26} />}
    <Narr f={f} x={300} y={1510} s={0.74} wave={f > F.bebored ? 1 : 0} />
  </g>
);
const S6_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const BoredomFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.phones, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.phones, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.phones, to: F.wander, tr: "push", render: () => <S1_Phones f={f} />, cam: [[F.phones, { x: 540, y: 820, z: 1.1 }], [F.needsit, { x: 560, y: 950, z: 1.08 }], [F.wander, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.wander, to: F.studies, tr: "whip", render: () => <S2_Wander f={f} />, cam: [[F.wander, { x: 540, y: 820, z: 1.08 }], [F.dmn, { x: 540, y: 950, z: 1.06 }], [F.ideas, { x: 540, y: 1080, z: 1.04 }], [F.studies, { x: 540, y: 1000, z: 1.04 }]] },
    { from: F.studies, to: F.reflect, tr: "wipe", render: () => <S3_Studies f={f} />, cam: [[F.studies, { x: 540, y: 820, z: 1.08 }], [F.moreideas, { x: 560, y: 920, z: 1.06 }], [F.reflect, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.reflect, to: F.line, tr: "zoom", render: () => <S4_Reflect f={f} />, cam: [[F.reflect, { x: 540, y: 820, z: 1.1 }], [F.process, { x: 540, y: 950, z: 1.06 }], [F.line, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.line, to: F.sub, tr: "flash", render: () => <S5_Line f={f} />, cam: [[F.line, { x: 540, y: 820, z: 1.08 }], [F.bebored, { x: 540, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S6_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.phones, 0.08], [F.wander, 0.08], [F.studies, 0.08], [F.reflect, 0.08], [F.line, 0.08], [F.bebored, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="BOREDOM" sub="IS GOOD FOR YOU" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="boredom" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
