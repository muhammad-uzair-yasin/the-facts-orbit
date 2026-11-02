import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, Heart, Battery, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 109, sting: 143, scar: 209,
  s2: 273, respond: 309, pause: 410,
  s3: 478, alone: 515, peace: 581,
  s4: 666, bound: 702, nosentence: 761,
  s5: 832, past: 870, noruns: 995,
  realize: 1051, sub: 1231,
};
const HOST = { ...CAST[18], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={18} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Lone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round">
    <circle cx={0} cy={-80} r={32} fill={YEL} />
    <line x1={0} y1={-48} x2={0} y2={40} />
    <line x1={0} y1={-20} x2={-34} y2={10} /><line x1={0} y1={-20} x2={34} y2={10} />
    <line x1={0} y1={40} x2={-28} y2={100} /><line x1={0} y1={40} x2={28} y2={100} />
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f < F.s1 && <Heart x={540} y={760} s={2.6 + Math.sin(f * 0.1) * 0.12} c={RED} o={1} />}
  </g>
);
const S1_Sting: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.sting} n={1} text="JUST STINGS" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.sting, 14))}>
      <Heart x={700} y={880} s={2.8} c={RED} o={1} />
      <path d="M700 790 l-26 60 l34 -16 l-20 54" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp01(1 - ramp(f, F.scar, F.scar + 30))} />
      {f >= F.scar && [0, 1, 2].map((i) => <line key={i} x1={672 + i * 20} y1={824 + i * 34} x2={700 + i * 20} y2={840 + i * 34} stroke={MUT} strokeWidth={7} strokeLinecap="round" opacity={clamp01(pop(f, F.scar + i * 6, 10))} />)}
    </g>
    {f >= F.scar && <Chip x={560} y={1220} w={520} label="WOUND -> SCAR" hue={GRN} p={pop(f, F.scar, 12)} fs={32} />}
  </g>
);
const S2_Respond: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.respond} n={2} text="YOU RESPOND" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.respond, 14))}>
      <path d="M430 840 l-34 70 l30 0 l-24 60 l64 -84 l-30 0 l28 -46 z" fill={YLW} stroke={INK} strokeWidth={5} />
      <g transform="translate(560 880)"><rect x={-26} y={-34} width={18} height={68} rx={6} fill={BLU} stroke={INK} strokeWidth={5} /><rect x={8} y={-34} width={18} height={68} rx={6} fill={BLU} stroke={INK} strokeWidth={5} /></g>
      <g transform="translate(730 880)"><circle r={54} fill={GRN} /><path d="M-24 0 l16 18 l32 -40" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
    {f >= F.pause && <Chip x={560} y={1230} w={580} label="PAUSE BEFORE REACTING" hue={BLU} p={pop(f, F.pause, 12)} fs={28} />}
  </g>
);
const S3_Alone: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.alone} n={3} text="ALONE, NOT EMPTY" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.alone, 14))}>
      <circle cx={700} cy={850} r={150} fill={YEL} opacity={0.2} />
      <Lone x={700} y={900} s={1.0} />
      <Heart x={700} y={720} s={1.1 + Math.sin(f * 0.12) * 0.1} c={RED} o={clamp01(pop(f, F.alone + 14, 10))} />
    </g>
    {f >= F.peace && <Chip x={560} y={1230} w={540} label="YOUR PEACE IS YOURS" hue={GRN} p={pop(f, F.peace, 12)} fs={30} />}
  </g>
);
const S4_Bound: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.bound} n={4} text="BOUNDARIES" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.bound, 14))}>
      <path d="M700 760 l120 44 v120 q0 110 -120 160 q-120 -50 -120 -160 v-120 z" fill={BLU} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <text x={700} y={930} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={88} fill="#fff">NO</text>
    </g>
    {f >= F.nosentence && <Chip x={560} y={1240} w={560} label="NO IS A FULL SENTENCE" hue={GRN} p={pop(f, F.nosentence, 12)} fs={28} />}
  </g>
);
const S5_Past: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.past} n={5} text="PAST, NO CHARGE" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.past, 14))}>
      <g transform="translate(620 880)"><rect x={-110} y={-110} width={220} height={220} rx={14} fill="#fff" stroke={INK} strokeWidth={7} /><path d="M-90 70 l60 -80 l44 50 l34 -40 l46 60 z" fill={MUT} opacity={0.6} /><circle cx={44} cy={-56} r={20} fill={YLW} opacity={0.6} /></g>
      <Battery x={850} y={880} level={clamp01(1 - ramp(f, F.past + 10, F.noruns))} />
    </g>
    {f >= F.noruns && <Chip x={560} y={1240} w={600} label="IT NO LONGER RUNS YOU" hue={GRN} p={pop(f, F.noruns, 12)} fs={28} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["JUST STINGS", "YOU RESPOND", "ALONE, NOT EMPTY", "BOUNDARIES", "PAST, NO CHARGE"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={18} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.realize + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(160 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={38} fill={INK}>{it}</text></g>; })}
      {f >= F.realize + 50 && <Stamp f={f} at={F.realize + 50} x={430} y={1250} text="YOU'RE HEALING" hue={YEL} fs={52} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const HealingFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Sting f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.scar, { x: 560, y: 950, z: 1.08 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Respond f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.pause, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Alone f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.peace, { x: 560, y: 950, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Bound f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.nosentence, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.realize, tr: "push", render: () => <S5_Past f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.noruns, { x: 560, y: 950, z: 1.08 }], [F.realize, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.realize, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.realize, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.sting, 0.08], [F.respond, 0.08], [F.alone, 0.08], [F.bound, 0.08], [F.past, 0.08], [F.realize + 50, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 SIGNS" sub="YOU'RE HEALING" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="healing" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
