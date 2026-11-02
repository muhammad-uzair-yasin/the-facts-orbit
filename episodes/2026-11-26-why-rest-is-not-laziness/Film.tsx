import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, Battery, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  why: 17, notlazy: 56, taught: 99, disagree: 177,
  switchoff: 237, modes: 304, dmn: 349, ideas3: 430,
  shower: 514, desk: 585, repair: 630, push: 742, burnout: 826,
  top: 881, resthard: 993, part: 1054, itspart: 1118, sub: 1159,
};
const HOST = { ...CAST[12], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={12} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Brain: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 8 a30 30 0 0 1 18 -46 a26 26 0 0 1 42 -5 a26 26 0 0 1 42 5 a30 30 0 0 1 18 46 a26 26 0 0 1 -18 42 a30 30 0 0 1 -42 8 a30 30 0 0 1 -42 -8 a26 26 0 0 1 -18 -42 z" fill={YLW} stroke={INK} strokeWidth={6} />
    <path d="M0 -50 q-14 24 0 46 q14 22 0 48" stroke={INK} strokeWidth={4} fill="none" opacity={0.6} />
  </g>
);
const Bulb: React.FC<{ x: number; y: number; s?: number; p?: number }> = ({ x, y, s = 1, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * clamp01(p)})`}>
    {[...Array(8)].map((_, i) => <line key={i} x1={0} y1={-50} x2={0} y2={-64} stroke={YLW} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
    <circle r={32} fill={YLW} stroke={INK} strokeWidth={6} /><rect x={-14} y={26} width={28} height={18} rx={5} fill="#cdb15f" stroke={INK} strokeWidth={5} />
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.why + 10 && f < F.taught ? 1 : 0} /></g>
);
const S1_Taught: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(540 870)" opacity={clamp01(pop(f, F.taught, 14))}>
      <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill={MUT}>WASTING</text>
      <text y={80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill={MUT}>TIME</text>
      <line x1={-200} y1={30} x2={200} y2={30} stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={clamp01(pop(f, F.disagree - 20, 12))} />
    </g>
    <Brain x={540} y={1120} s={0.7} />
    <PenText f={f} at={F.taught} dur={18} x={540} y={480} text="“WASTING TIME”?" fs={52} fill={RED} stroke={INKC} sw={6} />
    {f >= F.disagree && <Chip x={560} y={1250} w={560} label="YOUR BRAIN DISAGREES" hue={GRN} p={pop(f, F.disagree, 12)} fs={28} />}
    <Narr f={f} mood="neutral" />
  </g>
);
const S2_Modes: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <Brain x={540} y={840} s={1.1} />
    <g transform="translate(540 1010)" opacity={clamp01(pop(f, F.modes, 14))}><rect x={-80} y={-26} width={160} height={52} rx={26} fill={BLU} stroke={INK} strokeWidth={6} /><circle cx={44} cy={0} r={22} fill="#fff" stroke={INK} strokeWidth={5} /></g>
    <PenText f={f} at={F.modes} dur={18} x={540} y={470} text="SWITCHES MODES" fs={52} fill={INK} under={YEL} />
    {f >= F.dmn && <Chip x={560} y={1140} w={600} label="DEFAULT MODE NETWORK" hue={BLU} p={pop(f, F.dmn, 12)} fs={28} />}
    {f >= F.ideas3 && [["MEMORIES", -300], ["SOLVES", 0], ["IDEAS", 300]].map(([w, ox], k) => (
      <g key={k} opacity={clamp01(pop(f, F.ideas3 + k * 10, 10))}><Bulb x={540 + (ox as number)} y={1320} s={0.6} /><text x={540 + (ox as number)} y={1400} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={INK}>{w}</text></g>
    ))}
    <Narr f={f} x={300} y={1560} s={0.64} />
  </g>
);
const S3_Shower: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(560 760)" opacity={clamp01(pop(f, F.shower, 14))}>
      <rect x={-90} y={-40} width={180} height={34} rx={14} fill={MUT} stroke={INK} strokeWidth={6} />
      <rect x={-10} y={-80} width={20} height={44} fill={MUT} stroke={INK} strokeWidth={6} />
      {[...Array(7)].map((_, i) => <line key={i} x1={-70 + i * 24} y1={10} x2={-80 + i * 24} y2={120 + (f * 4 % 40)} stroke={BLU} strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
    </g>
    <Bulb x={560} y={1050} s={1.0} p={pop(f, F.shower + 30, 14)} />
    <PenText f={f} at={F.shower} dur={18} x={540} y={470} text="SHOWER IDEAS" fs={54} fill={INK} under={YEL} />
    {f >= F.desk && <Chip x={560} y={1240} w={560} label="NOT AT YOUR DESK" hue={GRN} p={pop(f, F.desk, 12)} fs={30} />}
    <Narr f={f} x={300} y={1560} s={0.64} />
  </g>
);
const S4_Repair: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(540 880) scale(1.6)"><Battery x={0} y={0} level={clamp01(ramp(f, F.repair + 10, F.push))} /></g>
    <PenText f={f} at={F.repair} dur={18} x={540} y={470} text="REPAIR + REFILL" fs={52} fill={GRN} stroke={INKC} sw={6} under={GRN} />
    {f >= F.burnout && <Chip x={560} y={1240} w={560} label="OR YOU BURN OUT" hue={RED} p={pop(f, F.burnout, 12)} fs={30} />}
    <Narr f={f} x={300} y={1560} s={0.64} mood="neutral" />
  </g>
);
const S5_WorkRest: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(540 880)" opacity={clamp01(pop(f, F.top, 14))}>
      {[["WORK", RED, -200], ["REST", GRN, 0], ["WORK", RED, 200]].map(([t, c, ox], k) => (
        <g key={k} transform={`translate(${ox} ${Math.sin(f * 0.1 + k) * 8})`}><rect x={-80} y={-70} width={160} height={140} rx={16} fill={c as string} stroke={INK} strokeWidth={6} /><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#fff">{t}</text></g>
      ))}
    </g>
    <PenText f={f} at={F.top} dur={18} x={540} y={470} text="WORK, THEN REST" fs={50} fill={INK} under={YEL} />
    {f >= F.resthard && <Chip x={560} y={1200} w={520} label="ON PURPOSE" hue={GRN} p={pop(f, F.resthard, 12)} fs={30} />}
    <Narr f={f} x={300} y={1560} s={0.64} />
  </g>
);
const S6_Part: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(180 900)" opacity={clamp01(pop(f, F.part, 14))}>
      <path d="M0 0 L560 0 M520 -30 L580 0 L520 30" stroke={GRN} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(300 0)"><circle r={44} fill={BLU} stroke={INK} strokeWidth={6} /><path d="M-18 0 a18 18 0 1 1 18 18" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-18} cy={0} r={5} fill="#fff" /></g>
    </g>
    <PenText f={f} at={F.part} dur={18} x={540} y={520} text="REST = PROGRESS" fs={54} fill={INK} under={YEL} />
    {f >= F.itspart && <Stamp f={f} at={F.itspart} x={540} y={1180} text="PART OF IT" hue={YEL} fs={54} rot={-5} />}
    <Narr f={f} x={300} y={1540} s={0.7} wave={f > F.itspart ? 1 : 0} />
  </g>
);
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const RestFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.taught, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.taught, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.taught, to: F.switchoff, tr: "push", render: () => <S1_Taught f={f} />, cam: [[F.taught, { x: 540, y: 850, z: 1.1 }], [F.disagree, { x: 560, y: 950, z: 1.08 }], [F.switchoff, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.switchoff, to: F.shower, tr: "whip", render: () => <S2_Modes f={f} />, cam: [[F.switchoff, { x: 540, y: 820, z: 1.08 }], [F.dmn, { x: 540, y: 950, z: 1.05 }], [F.ideas3, { x: 540, y: 1050, z: 1.03 }], [F.shower, { x: 540, y: 1000, z: 1.03 }]] },
    { from: F.shower, to: F.repair, tr: "wipe", render: () => <S3_Shower f={f} />, cam: [[F.shower, { x: 540, y: 820, z: 1.08 }], [F.desk, { x: 560, y: 950, z: 1.05 }], [F.repair, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.repair, to: F.top, tr: "zoom", render: () => <S4_Repair f={f} />, cam: [[F.repair, { x: 540, y: 850, z: 1.08 }], [F.burnout, { x: 560, y: 950, z: 1.05 }], [F.top, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.top, to: F.part, tr: "push", render: () => <S5_WorkRest f={f} />, cam: [[F.top, { x: 540, y: 850, z: 1.08 }], [F.resthard, { x: 560, y: 950, z: 1.05 }], [F.part, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.part, to: F.sub, tr: "flash", render: () => <S6_Part f={f} />, cam: [[F.part, { x: 540, y: 880, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.03 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.taught, 0.08], [F.modes, 0.08], [F.shower, 0.08], [F.repair, 0.08], [F.top, 0.08], [F.itspart, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="REST" sub="IS NOT LAZINESS" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="rest" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
