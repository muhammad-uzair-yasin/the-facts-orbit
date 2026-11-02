import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, Heart, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 94, values: 128, feelright: 259,
  s2: 327, inside: 363, matter: 426,
  s3: 549, protect: 586, energy: 646,
  s4: 737, growth: 773, calling: 890,
  s5: 940, yourself: 977, always: 1092,
  quiet: 1157, sub: 1324,
};
const HOST = { ...CAST[22], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={22} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Lone: React.FC<{ x: number; y: number; s?: number; core?: string }> = ({ x, y, s = 1, core }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round"><circle cx={0} cy={-80} r={30} fill={YEL} /><line x1={0} y1={-50} x2={0} y2={34} /><line x1={0} y1={-24} x2={-30} y2={4} /><line x1={0} y1={-24} x2={30} y2={4} /><line x1={0} y1={34} x2={-26} y2={92} /><line x1={0} y1={34} x2={26} y2={92} /></g>{core && <circle cx={0} cy={-12} r={16} fill={core} />}</g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f < F.s1 && <Lone x={540} y={840} s={1.5} core={RED} />}
  </g>
);
const S1_Values: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.values} n={1} text="YOUR VALUES" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.values, 14))} transform="translate(700 880)">
      <circle r={100} fill="#fff" stroke={INK} strokeWidth={7} /><circle r={100} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="4 12" />
      <g transform={`rotate(${Math.sin(f * 0.1) * 10})`}><path d="M0 -70 L18 0 L0 18 L-18 0 Z" fill={RED} stroke={INK} strokeWidth={4} /><path d="M0 70 L18 0 L-18 0 Z" fill={YLW} stroke={INK} strokeWidth={4} /></g>
      <circle r={10} fill={INK} /><text y={-120} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={RED}>WITHIN</text>
    </g>
    {f >= F.feelright && <Chip x={560} y={1250} w={560} label="NOT FOR APPROVAL" hue={GRN} p={pop(f, F.feelright, 12)} fs={30} />}
  </g>
);
const S2_Inside: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.inside} n={2} text="INNER DRIVE" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.inside, 14))}>
      <circle cx={700} cy={880} r={130} fill={YEL} opacity={0.25 + Math.sin(f * 0.15) * 0.08} />
      <Lone x={700} y={940} s={1.1} core={RED} />
      <Heart x={700} y={830} s={0.9 + Math.sin(f * 0.14) * 0.1} c={RED} o={clamp01(pop(f, F.inside + 12, 10))} />
    </g>
    {f >= F.matter && <Chip x={560} y={1250} w={540} label="NOT FOR SHOW" hue={BLU} p={pop(f, F.matter, 12)} fs={30} />}
  </g>
);
const S3_Protect: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.protect} n={3} text="PROTECT TIME" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.protect, 14))}>
      <path d="M700 760 l120 44 v120 q0 110 -120 160 q-120 -50 -120 -160 v-120 z" fill={BLU} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <g transform="translate(700 910)"><circle r={60} fill="#fff" stroke={INK} strokeWidth={7} /><line x1={0} y1={0} x2={0} y2={-38} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 2})`} /><line x1={0} y1={0} x2={26} y2={0} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 0.8})`} /><circle r={6} fill={INK} /></g>
    </g>
    {f >= F.energy && <Chip x={560} y={1250} w={560} label="ENERGY IS FINITE" hue={GRN} p={pop(f, F.energy, 12)} fs={30} />}
  </g>
);
const S4_Growth: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.growth} n={4} text="CHOOSE GROWTH" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.growth, 14))}>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={540 + i * 70} y={1000 - i * 60} width={70} height={60 + i * 60} fill={mix(GRN, YLW, i / 3)} stroke={INK} strokeWidth={5} />)}
      <g transform="translate(560 940)"><path d="M0 0 l80 -120 M44 -120 l44 0 l0 44" stroke={BLU} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
    {f >= F.calling && <Chip x={560} y={1260} w={560} label="THE HARD PATH CALLS" hue={GRN} p={pop(f, F.calling, 12)} fs={28} />}
  </g>
);
const S5_Yourself: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.yourself} n={5} text="MORE YOURSELF" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.yourself, 14))}>
      <circle cx={700} cy={860} r={150} fill={YEL} opacity={0.22} />
      <Lone x={700} y={930} s={1.2} core={RED} />
      <g transform="translate(820 760)"><circle r={44} fill={GRN} /><path d="M-20 0 l14 16 l28 -34" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>
    {f >= F.always && <Chip x={560} y={1250} w={600} label="WHO YOU ALWAYS WERE" hue={GRN} p={pop(f, F.always, 12)} fs={26} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["YOUR VALUES", "INNER DRIVE", "PROTECT TIME", "CHOOSE GROWTH", "MORE YOURSELF"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={22} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.quiet + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(190 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>{it}</text></g>; })}
      {f >= F.quiet + 50 && <Stamp f={f} at={F.quiet + 50} x={450} y={1250} text="YOUR BEST SELF" hue={YEL} fs={50} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const BestSelfFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Values f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.feelright, { x: 560, y: 950, z: 1.08 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Inside f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.matter, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Protect f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.energy, { x: 560, y: 950, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Growth f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.calling, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.quiet, tr: "push", render: () => <S5_Yourself f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.always, { x: 560, y: 950, z: 1.08 }], [F.quiet, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.quiet, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.quiet, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.values, 0.08], [F.inside, 0.08], [F.protect, 0.08], [F.growth, 0.08], [F.yourself, 0.08], [F.quiet + 50, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 SIGNS" sub="YOUR BEST SELF" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="bestself" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
