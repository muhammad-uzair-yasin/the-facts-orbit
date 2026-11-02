import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, Battery, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  tired: 17, sleep: 76, notsleep: 139, else: 188,
  waves: 236, dip: 312, fuel: 375,
  dehydrated: 473, foggy: 521,
  sitting: 631, movement: 685, stillness: 751,
  biggest: 800, mentalload: 840, drain1: 875,
  blame: 1007, dowater: 1061, notmore: 1163, lessdrain: 1247, sub: 1293,
};
const HOST = { ...CAST[8], skin: "#f8dcc0" }; // Doctor, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1500, s = 0.78, wave = 0, mood = "neutral" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={8} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Zzz: React.FC<{ f: number; x: number; y: number; at: number }> = ({ f, x, y, at }) => (
  <g>{[0, 1, 2].map((i) => <text key={i} x={x + i * 36} y={y - i * 36} fontFamily={FONT} fontWeight={800} fontSize={44 - i * 8} fill={MUT} opacity={clamp01(pop(f, at + i * 6, 10))}>z</text>)}</g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} mood="surprised" />
    <Zzz f={f} x={660} y={1200} at={F.tired + 20} />
  </g>
);
const S1_Waves: React.FC<{ f: number }> = ({ f }) => {
  const prog = clamp01((f - F.waves) / 180);
  return (
    <g><Sky />
      {/* energy wave with dips */}
      <path d={`M120 900 ${[...Array(40)].map((_, i) => `L${120 + i * 20} ${900 - Math.sin(i * 0.5) * 120}`).join(" ")}`} stroke={BLU} strokeWidth={8} fill="none" opacity={clamp01(pop(f, F.waves, 14))} />
      {/* fuel flame at a dip */}
      {f >= F.fuel && <g transform="translate(720 1000)"><path d="M0 -60 Q 34 -20 20 20 Q 40 0 40 30 A 40 40 0 1 1 -40 30 Q -40 0 -20 20 Q -34 -20 0 -60 Z" fill={RED} opacity={0.85} /></g>}
      <PenText f={f} at={F.waves} dur={18} x={540} y={520} text="90-MIN WAVES" fs={64} fill={INK} under={YEL} />
      {f >= F.fuel && <Chip x={560} y={1200} w={560} label="A DIP BURNS EXTRA FUEL" hue={RED} p={pop(f, F.fuel, 12)} fs={30} />}
      <Narr f={f} />
    </g>
  );
};
const S2_Water: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(700 940)" opacity={clamp01(pop(f, F.dehydrated, 14))}>
      <path d="M-70 -120 L70 -120 L54 150 L-54 150 Z" fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-56 96 L56 96 L50 148 L-50 148 Z" fill={BLU} opacity={0.5} />
    </g>
    <PenText f={f} at={F.dehydrated} dur={16} x={540} y={520} text="DEHYDRATION" fs={62} fill={BLU} stroke={INKC} sw={6} under={BLU} />
    {f >= F.foggy && <Chip x={560} y={1200} w={540} label="FOGGY & DRAINED" hue={BLU} p={pop(f, F.foggy, 12)} fs={32} />}
    <Narr f={f} mood="neutral" />
  </g>
);
const S3_Move: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    {/* sitting (down) vs moving (up) */}
    <g transform="translate(430 940)" opacity={clamp01(pop(f, F.sitting, 14))}><rect x={-60} y={-20} width={120} height={16} fill={INK} /><rect x={-60} y={-20} width={16} height={120} fill={INK} /><rect x={44} y={-20} width={16} height={120} fill={INK} /><path d="M0 60 l0 60 m-26 -22 l26 22 l26 -22" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    {f >= F.movement && <g transform="translate(760 940)" opacity={clamp01(pop(f, F.movement, 12))}><circle cx={0} cy={-60} r={30} fill={INK} /><path d="M0 -30 l0 50 l-30 40 m30 -40 l30 40 m-30 -30 l-34 -20 m34 20 l40 -14" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M0 -120 l0 -40 m-24 18 l24 -22 l24 22" stroke={GRN} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
    <PenText f={f} at={F.sitting} dur={16} x={540} y={520} text="MOVE MORE" fs={64} fill={GRN} stroke={INKC} sw={6} under={GRN} />
    {f >= F.stillness && <Chip x={560} y={1210} w={560} label="STILLNESS DRAINS YOU" hue={RED} p={pop(f, F.stillness, 12)} fs={30} />}
    <Narr f={f} />
  </g>
);
const S4_Mental: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    {/* brain under heavy weight */}
    <g transform="translate(700 920)" opacity={clamp01(pop(f, F.mentalload, 14))}>
      <path d="M-70 0 Q -90 -70 -30 -80 Q -10 -110 30 -90 Q 90 -90 80 -20 Q 100 30 50 50 Q 20 80 -20 60 Q -80 60 -70 0 Z" fill={PINKish()} stroke={INK} strokeWidth={8} />
      <g transform="translate(0 120)"><rect x={-90} y={0} width={180} height={50} rx={10} fill={INK} /><rect x={-130} y={-20} width={44} height={90} rx={10} fill={INK} /><rect x={86} y={-20} width={44} height={90} rx={10} fill={INK} /></g>
    </g>
    <PenText f={f} at={F.mentalload} dur={16} x={540} y={500} text="MENTAL LOAD" fs={62} fill={RED} stroke={INKC} sw={6} under={RED} />
    {f >= F.drain1 && <Chip x={560} y={1210} w={620} label="WORRY TIRES YOU LIKE WORK" hue={RED} p={pop(f, F.drain1, 12)} fs={28} />}
    <Narr f={f} mood="surprised" />
  </g>
);
const S5_Fix: React.FC<{ f: number }> = ({ f }) => {
  const recharge = eio(ramp(f, F.dowater, F.notmore));
  return (
    <g><Sky />
      <g opacity={clamp01(pop(f, F.blame, 16))}><Battery x={840} y={980} s={0.9} level={lerp(0.2, 1, recharge)} /></g>
      {/* 3 fix icons */}
      {[["💧", F.dowater], ["⏸", F.dowater + 14], ["🏃", F.dowater + 28]].map(([icon, at], i) => <text key={i} x={300 + i * 110} y={940} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={70} opacity={clamp01(pop(f, at as number, 10))}>{icon as string}</text>)}
      <PenText f={f} at={F.blame} dur={18} x={540} y={520} text="LESS DRAIN" fs={68} fill={GRN} stroke={INKC} sw={7} under={GRN} />
      {f >= F.notmore && <Stamp f={f} at={F.notmore} x={540} y={1200} text="NOT MORE SLEEP" hue={YEL} fs={52} rot={-5} />}
      <Narr f={f} x={300} y={1510} s={0.74} mood="happy" />
    </g>
  );
};
const S6_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} mood="happy" /></g>
);
function PINKish() { return "#ffd7df"; }

export const TiredFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.waves, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1050, z: 1.16 }], [F.waves, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.waves, to: F.dehydrated, tr: "push", render: () => <S1_Waves f={f} />, cam: [[F.waves, { x: 540, y: 850, z: 1.1 }], [F.fuel, { x: 560, y: 950, z: 1.12 }], [F.dehydrated, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.dehydrated, to: F.sitting, tr: "whip", render: () => <S2_Water f={f} />, cam: [[F.dehydrated, { x: 540, y: 850, z: 1.1 }], [F.foggy, { x: 560, y: 950, z: 1.1 }], [F.sitting, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.sitting, to: F.biggest, tr: "wipe", render: () => <S3_Move f={f} />, cam: [[F.sitting, { x: 540, y: 850, z: 1.1 }], [F.stillness, { x: 560, y: 950, z: 1.1 }], [F.biggest, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.biggest, to: F.blame, tr: "zoom", render: () => <S4_Mental f={f} />, cam: [[F.biggest, { x: 540, y: 850, z: 1.1 }], [F.drain1, { x: 560, y: 950, z: 1.12 }], [F.blame, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.blame, to: F.sub, tr: "flash", render: () => <S5_Fix f={f} />, cam: [[F.blame, { x: 540, y: 900, z: 1.08 }], [F.notmore, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S6_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.waves, 0.08], [F.fuel, 0.08], [F.dehydrated, 0.08], [F.sitting, 0.08], [F.mentalload, 0.08], [F.notmore, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="SO TIRED?" sub="IT'S NOT YOUR SLEEP" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="tired" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
