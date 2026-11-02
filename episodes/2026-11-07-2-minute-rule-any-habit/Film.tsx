import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

// cue frames (gen_words, TOTAL 1279)
const F = {
  rule: 17, big: 102, run5: 174, med30: 216, panic: 263, quits: 308,
  shrink: 344, scale: 380, read: 446, page: 485, runq: 527, shoes: 557,
  works: 607, start: 648, begin: 717, easy: 757,
  studies: 815, twomin: 931, twohours: 985, master: 1038, size: 1087, sub: 1141,
};
const HOST = { ...CAST[4], skin: "#f8dcc0" }; // Teacher, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 320, y = 1500, s = 0.8, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={5} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);

const S0_Big: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky />
    {/* a big mountain of a task */}
    <g opacity={clamp01(pop(f, F.big, 16))}>
      <path d="M160 1180 L540 560 L920 1180 Z" fill="#e7d49a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M470 660 L540 560 L610 660 L560 700 L540 670 L520 700 Z" fill="#fff" />
    </g>
    {f >= F.run5 && <g transform="translate(370 980)" opacity={clamp01(pop(f, F.run5, 10))}><rect x={-90} y={-34} width={180} height={64} rx={12} fill={RED} /><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#fff">RUN 5 MI</text></g>}
    {f >= F.med30 && <g transform="translate(720 980)" opacity={clamp01(pop(f, F.med30, 10))}><rect x={-100} y={-34} width={200} height={64} rx={12} fill={RED} /><text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill="#fff">MEDITATE 30M</text></g>}
    {f >= F.panic && [0, 1, 2, 3].map((i) => <text key={i} x={540 + Math.cos(i * 1.6) * 90} y={500 + Math.sin(i * 1.6) * 60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={RED} opacity={clamp01(pop(f, F.panic + i * 3, 8))}>!</text>)}
    <PenText f={f} at={F.big} dur={18} x={540} y={430} text="START TOO BIG" fs={66} fill={RED} stroke={INKC} sw={7} under={RED} />
    <Narr f={f} mood={f >= F.panic ? "surprised" : "happy"} wave={f > F.rule + 10 && f < F.big ? 1 : 0} />
  </g>
);
const S1_Shrink: React.FC<{ f: number }> = ({ f }) => {
  const sh = eio(ramp(f, F.scale, F.read));
  return (
    <g>
      <Sky />
      {/* big block shrinks to a tiny 2-MIN block */}
      <g transform={`translate(540 ${lerp(820, 820, sh)})`}>
        <g transform={`scale(${lerp(1.6, 0.6, sh)})`}><rect x={-150} y={-90} width={300} height={180} rx={20} fill={mix(RED, GRN, sh)} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={lerp(44, 52, sh)} fill="#fff">{sh > 0.5 ? "2 MIN" : "BIG"}</text></g>
      </g>
      {f >= F.page && <g transform="translate(330 1060)" opacity={clamp01(pop(f, F.page, 12))}><rect x={-60} y={-80} width={120} height={160} rx={10} fill="#fff" stroke={INK} strokeWidth={6} /><line x1={-36} y1={-40} x2={36} y2={-40} stroke={MUT} strokeWidth={5} /><line x1={-36} y1={-10} x2={36} y2={-10} stroke={MUT} strokeWidth={5} /><text y={130} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={INK}>1 PAGE</text></g>}
      {f >= F.shoes && <g transform="translate(760 1080)" opacity={clamp01(pop(f, F.shoes, 12))}><path d="M-70 20 q10 -40 50 -40 l40 0 q40 0 50 40 l0 20 l-190 0 Z" fill={BLU} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><text y={70} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={INK}>SHOES ON</text></g>}
      <PenText f={f} at={F.shrink} dur={16} x={540} y={470} text="SHRINK IT" fs={70} fill={GRN} stroke={INKC} sw={7} under={GRN} />
      <Narr f={f} x={300} y={1510} s={0.74} />
    </g>
  );
};
const S2_Momentum: React.FC<{ f: number }> = ({ f }) => {
  const roll = eio(ramp(f, F.begin, F.easy + 40));
  return (
    <g>
      <Sky />
      {/* a ball: hard to start, then rolls easily */}
      <line x1={200} y1={1080} x2={940} y2={1080} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <g transform={`translate(${lerp(320, 820, roll)} ${1020 - Math.abs(Math.sin(roll * 6)) * 0})`}>
        <circle r={60} fill={YEL} stroke={INK} strokeWidth={8} />
        <g transform={`rotate(${roll * 360})`}><line x1={-40} y1={0} x2={40} y2={0} stroke={INK} strokeWidth={5} /><line x1={0} y1={-40} x2={0} y2={40} stroke={INK} strokeWidth={5} /></g>
      </g>
      {f < F.begin && <g transform="translate(230 1020)"><path d="M0 0 L60 0 M40 -16 L64 0 L40 16" stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
      {f >= F.easy && <Chip x={560} y={760} w={500} label="THEN IT'S EASY" hue={GRN} p={pop(f, F.easy, 12)} fs={34} />}
      <PenText f={f} at={F.start} dur={18} x={540} y={470} text="STARTING IS HARD" fs={58} fill={INK} under={YEL} />
      <Narr f={f} x={300} y={1500} s={0.74} />
    </g>
  );
};
const S3_Studies: React.FC<{ f: number }> = ({ f }) => {
  const fill66 = Math.min(66, Math.floor(clamp01((f - F.studies) / 70) * 66));
  return (
    <g>
      <Sky />
      {/* calendar ~66 days filling */}
      <g transform="translate(540 820)">
        {[...Array(66)].map((_, i) => { const c = i % 11, r = Math.floor(i / 11); return <rect key={i} x={-275 + c * 50} y={-130 + r * 50} width={42} height={42} rx={8} fill={i < fill66 ? GRN : "#fff"} stroke={INK} strokeWidth={3} />; })}
      </g>
      {f >= F.twomin && <g transform="translate(540 1180)" opacity={clamp01(pop(f, F.twomin, 12))}><text textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={GRN}>2 MIN DAILY &gt; 2 HRS ONCE</text></g>}
      <PenText f={f} at={F.studies} dur={18} x={540} y={430} text="~2 MONTHS" fs={64} fill={INK} under={YEL} />
      <Narr f={f} x={300} y={1500} s={0.72} />
    </g>
  );
};
const S4_ShowUp: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky />
    {[...Array(6)].map((_, i) => <g key={i} transform={`translate(${260 + i * 110} 900)`} opacity={clamp01(pop(f, F.master + i * 5, 10))}><circle r={40} fill={GRN} /><path d="M-18 0 l12 14 l24 -30" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
    <Narr f={f} x={540} y={1470} s={0.9} wave={f > F.master ? 1 : 0} />
    {f >= F.master && <Stamp f={f} at={F.master} x={540} y={620} text="SHOW UP FIRST" hue={YEL} fs={64} rot={-5} />}
  </g>
);
const S5_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const TwoMinFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.shrink, render: () => <S0_Big f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.big, { x: 540, y: 850, z: 1.1 }], [F.panic, { x: 540, y: 620, z: 1.14 }], [F.shrink, { x: 540, y: 900, z: 1.06 }]] },
    { from: F.shrink, to: F.works, tr: "zoom", render: () => <S1_Shrink f={f} />, cam: [[F.shrink, { x: 540, y: 820, z: 1.12 }], [F.page, { x: 540, y: 950, z: 1.1 }], [F.works, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.works, to: F.studies, tr: "whip", render: () => <S2_Momentum f={f} />, cam: [[F.works, { x: 540, y: 900, z: 1.1 }], [F.begin, { x: 540, y: 1000, z: 1.12 }], [F.studies, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.studies, to: F.master, tr: "wipe", render: () => <S3_Studies f={f} />, cam: [[F.studies, { x: 540, y: 820, z: 1.1 }], [F.twomin, { x: 540, y: 950, z: 1.1 }], [F.master, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.master, to: F.sub, tr: "flash", render: () => <S4_ShowUp f={f} />, cam: [[F.master, { x: 540, y: 850, z: 1.1 }], [F.sub, { x: 540, y: 1000, z: 1.04 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S5_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.big, 0.08], [F.panic, 0.1], [F.shrink, 0.08], [F.begin, 0.08], [F.twomin, 0.08], [F.master, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="2-MIN RULE" sub="TO BUILD ANY HABIT" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="twomin" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
