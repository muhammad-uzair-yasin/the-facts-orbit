import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  intro: 17, start: 105, times37: 240, compound: 325, stack: 380,
  bothways: 457, worse: 505, shrink: 562, pointless: 620, invisible: 673,
  hide: 823, suddenly: 866, leaps: 924, wintoday: 983, read: 1046, walk: 1090, kind: 1128,
  tiny: 1179, built: 1229, sub: 1302,
};
const HOST = { ...CAST[2], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={2} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Curve: React.FC<{ f: number; at: number; dur: number; up: boolean; color: string; cx?: number; cy?: number }> = ({ f, at, dur, up, color, cx = 540, cy = 1040 }) => {
  const n = 40;
  const pts = [...Array(n)].map((_, i) => {
    const x = -340 + i * (680 / (n - 1));
    const g = up ? Math.pow(1.12, i) / Math.pow(1.12, n - 1) : Math.pow(0.9, i);
    return [x, -g * 520] as [number, number];
  });
  const reveal = clamp01((f - at) / dur);
  const di = Math.min(n - 1, Math.floor(reveal * (n - 1)));
  const d = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <line x1={-360} y1={0} x2={360} y2={0} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={-340} y1={20} x2={-340} y2={-540} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={2200} strokeDashoffset={2200 * (1 - reveal)} />
      {reveal > 0.02 && <circle cx={pts[di][0]} cy={pts[di][1]} r={14} fill={color} stroke={INK} strokeWidth={5} />}
    </g>
  );
};

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.intro + 10 && f < F.start ? 1 : 0} />
    {f < F.start && <text x={540} y={800} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={200} fill={YEL} stroke={INK} strokeWidth={6} paintOrder="stroke">1%</text>}
  </g>
);
const S1_Up: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <Curve f={f} at={F.start} dur={170} up color={GRN} />
    <PenText f={f} at={F.start} dur={18} x={540} y={430} text="1% BETTER / DAY" fs={48} fill={GRN} stroke={INKC} sw={6} under={GRN} />
    {f >= F.times37 && <g opacity={clamp01(pop(f, F.times37, 12))} transform={`translate(780 620) scale(${1 + pop(f, F.times37, 10) * 0.1})`}><text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill={INK}>37×</text><text y={56} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={MUT}>IN A YEAR</text></g>}
    <Narr f={f} x={300} y={1540} s={0.7} />
  </g>
);
const S2_Stack: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(540 1120)">{[...Array(7)].map((_, i) => <rect key={i} x={-110} y={-i * 72 - 60} width={220} height={64} rx={10} fill={i % 2 ? YLW : GRN} stroke={INK} strokeWidth={6} opacity={clamp01(pop(f, F.compound + i * 12, 10))} />)}</g>
    <PenText f={f} at={F.compound} dur={18} x={540} y={430} text="COMPOUNDING" fs={56} fill={INK} under={YEL} />
    {f >= F.stack && <Chip x={560} y={1300} w={560} label="SMALL GAINS STACK" hue={GRN} p={pop(f, F.stack, 12)} fs={30} />}
    <Narr f={f} x={300} y={1560} s={0.66} />
  </g>
);
const S3_Down: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <Curve f={f} at={F.worse} dur={130} up={false} color={RED} />
    <PenText f={f} at={F.bothways} dur={18} x={540} y={430} text="BOTH WAYS" fs={56} fill={RED} stroke={INKC} sw={6} under={RED} />
    {f >= F.shrink && <Chip x={560} y={1300} w={560} label="SHRINK TO NOTHING" hue={RED} p={pop(f, F.shrink, 12)} fs={30} />}
    <Narr f={f} x={300} y={1560} s={0.66} mood="neutral" />
  </g>
);
const S4_Invisible: React.FC<{ f: number }> = ({ f }) => {
  const n = 40, jump = 32;
  const pts = [...Array(n)].map((_, i) => { const x = -340 + i * (680 / (n - 1)); const y = i < jump ? -40 - i * 1.5 : -40 - (jump * 1.5) - Math.pow(1.5, i - jump) * 14; return [x, Math.max(y, -520)] as [number, number]; });
  const reveal = clamp01((f - F.invisible) / 180);
  const d = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
  return (
    <g><Sky />
      <g transform="translate(540 1040)">
        <line x1={-360} y1={0} x2={360} y2={0} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <line x1={-340} y1={20} x2={-340} y2={-540} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d={d} stroke={BLU} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={2400} strokeDashoffset={2400 * (1 - reveal)} />
      </g>
      <PenText f={f} at={F.invisible} dur={18} x={540} y={430} text="INVISIBLE" fs={56} fill={INK} under={YEL} />
      {f >= F.suddenly && <Chip x={560} y={1300} w={560} label="UNTIL SUDDENLY" hue={GRN} p={pop(f, F.suddenly, 12)} fs={30} />}
      <Narr f={f} x={300} y={1560} s={0.66} />
    </g>
  );
};
const S5_Win: React.FC<{ f: number }> = ({ f }) => {
  const items: [string, number][] = [["READ 10 PAGES", F.read], ["WALK 10 MINUTES", F.walk], ["SAY ONE KIND THING", F.kind]];
  return (
    <g><Sky />
      <PenText f={f} at={F.wintoday} dur={18} x={540} y={470} text="WIN 1% TODAY" fs={58} fill={GRN} stroke={INKC} sw={6} under={GRN} />
      {items.map(([t, at], i) => <g key={i} opacity={clamp01(pop(f, at, 12))} transform={`translate(230 ${720 + i * 150})`}><rect x={-30} y={-54} width={660} height={108} rx={20} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={30} cy={0} r={32} fill={GRN} /><path d="M16 0 l12 14 l24 -30" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={92} y={14} fontFamily={FONT} fontWeight={800} fontSize={42} fill={INK}>{t}</text></g>)}
      <Narr f={f} x={880} y={1560} s={0.66} wave={0} />
    </g>
  );
};
const S6_Built: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(540 1180)">{[...Array(8)].map((_, i) => <rect key={i} x={-90} y={-i * 60 - 50} width={180} height={54} rx={8} fill={mix(GRN, YLW, i / 7)} stroke={INK} strokeWidth={5} opacity={clamp01(pop(f, F.tiny + i * 8, 10))} />)}</g>
    <PenText f={f} at={F.tiny} dur={18} x={540} y={430} text="TINY, REPEATED" fs={52} fill={INK} under={YEL} />
    {f >= F.built && <Stamp f={f} at={F.built} x={540} y={700} text="BIG GETS BUILT" hue={YEL} fs={52} rot={-5} />}
    <Narr f={f} x={300} y={1560} s={0.66} wave={f > F.built ? 1 : 0} />
  </g>
);
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const OnePercentFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.start, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.start, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.start, to: F.compound, tr: "push", render: () => <S1_Up f={f} />, cam: [[F.start, { x: 540, y: 820, z: 1.08 }], [F.times37, { x: 560, y: 900, z: 1.06 }], [F.compound, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.compound, to: F.bothways, tr: "whip", render: () => <S2_Stack f={f} />, cam: [[F.compound, { x: 540, y: 850, z: 1.08 }], [F.stack, { x: 560, y: 950, z: 1.06 }], [F.bothways, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.bothways, to: F.pointless, tr: "wipe", render: () => <S3_Down f={f} />, cam: [[F.bothways, { x: 540, y: 820, z: 1.08 }], [F.shrink, { x: 560, y: 900, z: 1.06 }], [F.pointless, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.pointless, to: F.leaps, tr: "zoom", render: () => <S4_Invisible f={f} />, cam: [[F.pointless, { x: 540, y: 820, z: 1.08 }], [F.suddenly, { x: 560, y: 900, z: 1.05 }], [F.leaps, { x: 540, y: 950, z: 1.03 }]] },
    { from: F.leaps, to: F.tiny, tr: "push", render: () => <S5_Win f={f} />, cam: [[F.leaps, { x: 540, y: 900, z: 1.06 }], [F.walk, { x: 560, y: 980, z: 1.03 }], [F.tiny, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.tiny, to: F.sub, tr: "flash", render: () => <S6_Built f={f} />, cam: [[F.tiny, { x: 540, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.03 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.start, 0.08], [F.times37, 0.1], [F.compound, 0.08], [F.bothways, 0.08], [F.invisible, 0.08], [F.suddenly, 0.1], [F.built, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="1% RULE" sub="CHANGES EVERYTHING" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="onepercent" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
