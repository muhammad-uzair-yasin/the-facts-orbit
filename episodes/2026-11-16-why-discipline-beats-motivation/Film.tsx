import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  why: 17, feeling: 100, comego: 152, firedup: 200, mostdays: 253,
  disc: 305, showsup: 366, secret: 417, after: 481, notbefore: 559, actionmood: 593, otherway: 645,
  stopwait: 700, shrink: 760, momentum: 825, studies: 888, pushthrough: 1024, runsself: 1072,
  dontrely: 1165, system: 1220, sub: 1265,
};
const HOST = { ...CAST[20], skin: "#f8dcc0" }; // Athlete, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={21} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Gears: React.FC<{ f: number; x: number; y: number; s: number }> = ({ f, x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[0, 0, 70, 1], [110, 40, 50, -1.4]].map(([gx, gy, r, dir], k) => <g key={k} transform={`translate(${gx} ${gy}) rotate(${f * (dir as number)})`}><circle r={r as number} fill={k ? BLU : YEL} stroke={INK} strokeWidth={7} />{[...Array(8)].map((_, i) => <rect key={i} x={-9} y={-(r as number) - 14} width={18} height={20} fill={k ? BLU : YEL} stroke={INK} strokeWidth={5} transform={`rotate(${i * 45})`} />)}<circle r={(r as number) * 0.3} fill="#fff" stroke={INK} strokeWidth={5} /></g>)}
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.why + 10 && f < F.feeling ? 1 : 0} /></g>
);
const S1_Feeling: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <path d={`M160 900 ${[...Array(36)].map((_, i) => `L${160 + i * 22} ${900 - Math.sin(i * 0.6) * 130}`).join(" ")}`} stroke={RED} strokeWidth={8} fill="none" opacity={clamp01(pop(f, F.feeling, 14))} />
    <PenText f={f} at={F.feeling} dur={18} x={540} y={540} text="JUST A FEELING" fs={60} fill={RED} stroke={INKC} sw={6} under={RED} />
    {f >= F.comego && <Chip x={560} y={1200} w={520} label="COMES AND GOES" hue={RED} p={pop(f, F.comego, 12)} fs={32} />}
    <Narr f={f} mood="neutral" />
  </g>
);
const S2_ShowsUp: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(540 880)" opacity={clamp01(pop(f, F.disc, 14))}>
      {[...Array(7)].map((_, i) => <g key={i} transform={`translate(${-270 + i * 90} 0)`} opacity={clamp01(pop(f, F.disc + i * 6, 8))}><rect x={-34} y={-34} width={68} height={68} rx={10} fill={GRN} stroke={INK} strokeWidth={4} /><path d="M-16 0 l12 14 l22 -28" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
    </g>
    <PenText f={f} at={F.disc} dur={18} x={540} y={520} text="SHOWS UP ANYWAY" fs={54} fill={GRN} stroke={INKC} sw={6} under={GRN} />
    <Narr f={f} />
  </g>
);
const S3_Action: React.FC<{ f: number }> = ({ f }) => {
  const roll = eio(ramp(f, F.after, F.otherway + 30));
  return (
    <g><Sky />
      <line x1={200} y1={1000} x2={940} y2={1000} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <g transform={`translate(${lerp(320, 820, roll)} 940)`}><circle r={56} fill={YEL} stroke={INK} strokeWidth={8} /><g transform={`rotate(${roll * 360})`}><line x1={-36} y1={0} x2={36} y2={0} stroke={INK} strokeWidth={5} /><line x1={0} y1={-36} x2={0} y2={36} stroke={INK} strokeWidth={5} /></g></g>
      {f < F.after && <g transform="translate(230 940)"><path d="M0 0 L60 0 M40 -16 L64 0 L40 16" stroke={GRN} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
      <PenText f={f} at={F.secret} dur={18} x={540} y={540} text="ACTION FIRST" fs={62} fill={INK} under={YEL} />
      {f >= F.actionmood && <Chip x={560} y={760} w={560} label="MOOD FOLLOWS ACTION" hue={GRN} p={pop(f, F.actionmood, 12)} fs={30} />}
      <Narr f={f} x={300} y={1510} s={0.72} />
    </g>
  );
};
const S4_Small: React.FC<{ f: number }> = ({ f }) => {
  const sh = eio(ramp(f, F.shrink, F.momentum));
  return (
    <g><Sky />
      <g transform="translate(540 900)"><g transform={`scale(${lerp(1.5, 0.6, sh)})`}><rect x={-150} y={-90} width={300} height={180} rx={20} fill={mix(RED, GRN, sh)} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={lerp(42, 54, sh)} fill="#fff">{sh > 0.5 ? "2 MIN" : "BIG"}</text></g></g>
      <PenText f={f} at={F.stopwait} dur={18} x={540} y={520} text="START 2 MIN" fs={62} fill={GRN} stroke={INKC} sw={6} under={GRN} />
      <Narr f={f} x={300} y={1510} s={0.72} />
    </g>
  );
};
const S5_Auto: React.FC<{ f: number }> = ({ f }) => {
  const fill66 = Math.min(66, Math.floor(clamp01((f - F.studies) / 90) * 66));
  return (
    <g><Sky />
      <g transform="translate(540 860)">{[...Array(66)].map((_, i) => { const c = i % 11, r = Math.floor(i / 11); return <rect key={i} x={-275 + c * 50} y={-120 + r * 48} width={42} height={40} rx={7} fill={i < fill66 ? GRN : "#fff"} stroke={INK} strokeWidth={3} />; })}</g>
      <PenText f={f} at={F.studies} dur={18} x={540} y={470} text="~2 MONTHS" fs={60} fill={INK} under={YEL} />
      {f >= F.runsself && <Chip x={560} y={1200} w={560} label="THEN IT RUNS ITSELF" hue={GRN} p={pop(f, F.runsself, 12)} fs={30} />}
      <Narr f={f} x={300} y={1510} s={0.7} />
    </g>
  );
};
const S6_System: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <Gears f={f} x={620} y={900} s={1.0} />
    <PenText f={f} at={F.dontrely} dur={18} x={540} y={520} text="BUILD THE SYSTEM" fs={54} fill={INK} under={YEL} />
    {f >= F.system && <Stamp f={f} at={F.system} x={540} y={1200} text="NOT MOTIVATION" hue={YEL} fs={52} rot={-5} />}
    <Narr f={f} x={300} y={1510} s={0.74} wave={f > F.system ? 1 : 0} />
  </g>
);
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const DisciplineFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.feeling, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.feeling, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.feeling, to: F.disc, tr: "push", render: () => <S1_Feeling f={f} />, cam: [[F.feeling, { x: 540, y: 850, z: 1.1 }], [F.comego, { x: 560, y: 950, z: 1.1 }], [F.disc, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.disc, to: F.secret, tr: "whip", render: () => <S2_ShowsUp f={f} />, cam: [[F.disc, { x: 540, y: 850, z: 1.1 }], [F.showsup, { x: 540, y: 900, z: 1.08 }], [F.secret, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.secret, to: F.stopwait, tr: "wipe", render: () => <S3_Action f={f} />, cam: [[F.secret, { x: 540, y: 880, z: 1.1 }], [F.actionmood, { x: 560, y: 950, z: 1.08 }], [F.stopwait, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.stopwait, to: F.studies, tr: "zoom", render: () => <S4_Small f={f} />, cam: [[F.stopwait, { x: 540, y: 850, z: 1.12 }], [F.momentum, { x: 540, y: 950, z: 1.06 }], [F.studies, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.studies, to: F.dontrely, tr: "push", render: () => <S5_Auto f={f} />, cam: [[F.studies, { x: 540, y: 850, z: 1.1 }], [F.runsself, { x: 540, y: 950, z: 1.08 }], [F.dontrely, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.dontrely, to: F.sub, tr: "flash", render: () => <S6_System f={f} />, cam: [[F.dontrely, { x: 540, y: 880, z: 1.08 }], [F.sub, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.feeling, 0.08], [F.disc, 0.08], [F.secret, 0.08], [F.stopwait, 0.08], [F.studies, 0.08], [F.system, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="DISCIPLINE" sub="BEATS MOTIVATION" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="discipline" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
