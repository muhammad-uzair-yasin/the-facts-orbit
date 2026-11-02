import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, Heart, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 97, shrink: 132, space: 200, unap: 250,
  s2: 300, chase: 336, respected: 388,
  s3: 483, compare: 520,
  s4: 643, sayyes: 679, protect: 742,
  s5: 825, worth: 862, whotheyare: 955, nothappened: 1018,
  quiet: 1070, prove: 1124, sub: 1185,
};
const HOST = { ...CAST[17], skin: "#f8dcc0" }; // Business, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={18} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const NoSlash: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r} fill="none" stroke={RED} strokeWidth={12} /><line x1={x - r * 0.7} y1={y - r * 0.7} x2={x + r * 0.7} y2={y + r * 0.7} stroke={RED} strokeWidth={12} strokeLinecap="round" /></g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} /></g>
);
const S1_Space: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.shrink} n={1} text="TAKE SPACE" />
    <Narr f={f} />
    {/* expand arrows */}
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.shrink, 14))} stroke={INK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M-30 -30 L-90 -90 M-90 -50 L-90 -90 L-50 -90" /><path d="M30 -30 L90 -90 M50 -90 L90 -90 L90 -50" /><path d="M-30 30 L-90 90 M-90 50 L-90 90 L-50 90" /><path d="M30 30 L90 90 M50 90 L90 90 L90 50" />
      <circle cx={0} cy={0} r={22} fill={YEL} />
    </g>
    {f >= F.unap && <Chip x={560} y={1210} w={540} label="UNAPOLOGETICALLY" hue={GRN} p={pop(f, F.unap, 12)} fs={32} />}
  </g>
);
const S2_Approval: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.chase} n={2} text="NO APPROVAL" />
    <Narr f={f} mood="neutral" />
    {/* thumbs up with slash */}
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.chase, 14))}>
      <g stroke={INK} strokeWidth={8} fill="#fff" strokeLinejoin="round"><path d="M-10 10 l0 60 l70 0 l20 -60 l-40 0 l6 -40 q0 -20 -20 -14 l-22 54 Z" /><rect x={-50} y={10} width={30} height={60} rx={6} /></g>
      <NoSlash x={10} y={30} r={90} o={1} />
    </g>
    {f >= F.respected && <Chip x={560} y={1220} w={520} label="RESPECTED > LIKED" hue={GRN} p={pop(f, F.respected, 12)} fs={32} />}
  </g>
);
const S3_Compare: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.compare} n={3} text="YOUR CHAPTER" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.compare, 14))}>
      <g transform="translate(560 900)"><rect x={-70} y={-90} width={140} height={180} rx={10} fill="#fff" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>CH 1</text></g>
      <g transform="translate(840 900)"><rect x={-70} y={-90} width={140} height={180} rx={10} fill="#fff" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={INK}>CH 20</text></g>
      <NoSlash x={700} y={900} r={46} o={1} />
    </g>
    {f >= F.compare + 60 && <Chip x={560} y={1230} w={580} label="DON'T COMPARE STARTS" hue={GRN} p={pop(f, F.compare + 60, 12)} fs={30} />}
  </g>
);
const S4_No: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.sayyes} n={4} text="A CLEAR NO" />
    <Narr f={f} />
    <g transform={`translate(700 900) scale(${0.9 + Math.sin(f * 0.12) * 0.03})`} opacity={clamp01(pop(f, F.sayyes, 14))}>
      <rect x={-130} y={-80} width={260} height={160} rx={30} fill={RED} /><text y={24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={90} fill="#fff">NO.</text>
    </g>
    {f >= F.protect && <Chip x={560} y={1230} w={540} label="PROTECTS YOUR PEACE" hue={GRN} p={pop(f, F.protect, 12)} fs={30} />}
  </g>
);
const S5_Worth: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.worth} n={5} text="STEADY WORTH" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.worth, 14))}>
      <g transform="translate(430 900)"><path d="M-40 -40 h80 v30 a40 40 0 0 1 -80 0 Z M-40 -40 h80 M0 30 v30 M-30 70 h60" stroke={YLW} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <Heart x={700} y={900} s={2.4} c={GRN} />
      <g transform="translate(970 900)"><line x1={-34} y1={-34} x2={34} y2={34} stroke={RED} strokeWidth={12} strokeLinecap="round" /><line x1={34} y1={-34} x2={-34} y2={34} stroke={RED} strokeWidth={12} strokeLinecap="round" /></g>
    </g>
    {f >= F.nothappened && <Chip x={560} y={1240} w={580} label="NOT ONE WIN OR LOSS" hue={GRN} p={pop(f, F.nothappened, 12)} fs={30} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["TAKE SPACE", "NO APPROVAL", "YOUR CHAPTER", "A CLEAR NO", "STEADY WORTH"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={18} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.quiet + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(220 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={44} fill={INK}>{it}</text></g>; })}
      {f >= F.prove && <Stamp f={f} at={F.prove} x={440} y={1250} text="CONFIDENCE IS QUIET" hue={YEL} fs={52} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const ConfidentFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Space f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.unap, { x: 560, y: 950, z: 1.1 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Approval f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.respected, { x: 560, y: 950, z: 1.1 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Compare f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.compare + 60, { x: 560, y: 950, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_No f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.protect, { x: 560, y: 950, z: 1.1 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.quiet, tr: "push", render: () => <S5_Worth f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.nothappened, { x: 560, y: 950, z: 1.08 }], [F.quiet, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.quiet, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.quiet, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.shrink, 0.08], [F.chase, 0.08], [F.compare, 0.08], [F.sayyes, 0.1], [F.worth, 0.08], [F.prove, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="CONFIDENT" sub="5 THINGS THEY NEVER DO" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="confident" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
