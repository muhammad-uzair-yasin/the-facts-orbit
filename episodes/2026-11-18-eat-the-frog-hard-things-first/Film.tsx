import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Cover, Battery, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  why: 17, wholeday: 85, battery: 134, fullest: 192, drains: 242,
  savelater: 316, emptytank: 386,
  anothertrap: 465, hangs: 505, zeigarnik: 586, nagging: 671,
  dofirst: 753, twothings: 804, peakenergy: 847, easyafter: 910,
  eatfrog: 1001, enjoy: 1037, sub: 1101,
};
const HOST = { ...CAST[0], skin: "#f8dcc0" }; // Scientist, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "neutral" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={1} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Frog: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={90} ry={66} fill={GRN} stroke={INK} strokeWidth={7} />
    <circle cx={-44} cy={-40} r={30} fill={GRN} stroke={INK} strokeWidth={7} /><circle cx={44} cy={-40} r={30} fill={GRN} stroke={INK} strokeWidth={7} />
    <circle cx={-44} cy={-44} r={12} fill={INK} /><circle cx={44} cy={-44} r={12} fill={INK} />
    <path d="M-40 40 Q 0 70 40 40" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} mood="neutral" />{f < F.battery && <Frog x={540} y={820} s={1.2} />}</g>
);
const S1_Battery: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Battery x={700} y={960} s={1.0} level={lerp(1, 0.55, eio(ramp(f, F.fullest, F.savelater)))} />
    <PenText f={f} at={F.battery} dur={18} x={540} y={540} text="WILLPOWER = BATTERY" fs={50} fill={INK} under={YEL} />
    {f >= F.fullest && <Chip x={560} y={1220} w={560} label="FULLEST IN THE MORNING" hue={GRN} p={pop(f, F.fullest, 12)} fs={30} />}
    <Narr f={f} />
  </g>
);
const S2_Empty: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Battery x={740} y={960} s={1.0} level={0.12} />
    <g transform="translate(400 920)" opacity={clamp01(pop(f, F.savelater, 14))}><rect x={-80} y={-80} width={160} height={160} rx={16} fill={RED} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#fff">HARD</text></g>
    <PenText f={f} at={F.savelater} dur={18} x={540} y={520} text="EMPTY BY LATER" fs={56} fill={RED} stroke={INKC} sw={6} under={RED} />
    {f >= F.emptytank && <Chip x={560} y={1230} w={540} label="ATTACKING ON EMPTY" hue={RED} p={pop(f, F.emptytank, 12)} fs={30} />}
    <Narr f={f} />
  </g>
);
const S3_Zeigarnik: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform={`translate(700 ${820 + Math.sin(f * 0.12) * 12})`} opacity={clamp01(pop(f, F.hangs, 14))}><rect x={-90} y={-70} width={180} height={140} rx={14} fill="#fff" stroke={INK} strokeWidth={6} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={RED}>TO-DO</text>
      {f >= F.nagging && [...Array(3)].map((_, i) => <text key={i} x={-40 + i * 44} y={-100 - Math.sin(f * 0.2 + i) * 10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={RED}>!</text>)}
    </g>
    <PenText f={f} at={F.zeigarnik} dur={18} x={540} y={520} text="ZEIGARNIK EFFECT" fs={50} fill={INK} under={YEL} />
    {f >= F.nagging && <Chip x={560} y={1230} w={580} label="YOUR BRAIN KEEPS NAGGING" hue={RED} p={pop(f, F.nagging, 12)} fs={28} />}
    <Narr f={f} x={300} y={1510} s={0.74} mood="surprised" />
  </g>
);
const S4_DoFirst: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    {/* downhill after the hard task */}
    <path d="M200 760 L520 760 L940 1120" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp01(pop(f, F.dofirst, 14))} />
    <Frog x={380} y={700} s={0.8} />
    {f >= F.easyafter && <g transform={`translate(${lerp(560, 880, eio(ramp(f, F.easyafter, F.eatfrog)))} ${lerp(820, 1070, eio(ramp(f, F.easyafter, F.eatfrog)))})`}><circle r={40} fill={YEL} stroke={INK} strokeWidth={6} /></g>}
    <PenText f={f} at={F.dofirst} dur={18} x={540} y={540} text="WORST FIRST" fs={62} fill={GRN} stroke={INKC} sw={6} under={GRN} />
    {f >= F.peakenergy && <Chip x={560} y={1230} w={600} label="PEAK ENERGY WHEN IT COUNTS" hue={GRN} p={pop(f, F.peakenergy, 12)} fs={26} />}
    <Narr f={f} x={300} y={1510} s={0.72} mood="happy" />
  </g>
);
const S5_Eat: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky />
    <g transform="translate(540 860)"><Frog x={0} y={0} s={1.3} />{f >= F.eatfrog + 20 && <g transform="translate(90 -90)"><circle r={40} fill={GRN} /><path d="M-18 0 l12 14 l24 -30" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}</g>
    <PenText f={f} at={F.eatfrog} dur={16} x={540} y={520} text="EAT THE FROG" fs={62} fill={GRN} stroke={INKC} sw={6} under={GRN} />
    {f >= F.enjoy && <Stamp f={f} at={F.enjoy} x={540} y={1200} text="THEN ENJOY YOUR DAY" hue={YEL} fs={46} rot={-5} />}
    <Narr f={f} x={300} y={1510} s={0.74} wave={f > F.enjoy ? 1 : 0} mood="happy" />
  </g>
);
const S6_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} mood="happy" /></g>
);

export const FrogFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.battery, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.battery, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.battery, to: F.savelater, tr: "push", render: () => <S1_Battery f={f} />, cam: [[F.battery, { x: 540, y: 850, z: 1.1 }], [F.fullest, { x: 560, y: 950, z: 1.08 }], [F.savelater, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.savelater, to: F.anothertrap, tr: "whip", render: () => <S2_Empty f={f} />, cam: [[F.savelater, { x: 540, y: 850, z: 1.1 }], [F.emptytank, { x: 560, y: 950, z: 1.08 }], [F.anothertrap, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.anothertrap, to: F.dofirst, tr: "wipe", render: () => <S3_Zeigarnik f={f} />, cam: [[F.anothertrap, { x: 540, y: 850, z: 1.1 }], [F.nagging, { x: 560, y: 950, z: 1.08 }], [F.dofirst, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.dofirst, to: F.eatfrog, tr: "zoom", render: () => <S4_DoFirst f={f} />, cam: [[F.dofirst, { x: 540, y: 850, z: 1.1 }], [F.easyafter, { x: 600, y: 950, z: 1.06 }], [F.eatfrog, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.eatfrog, to: F.sub, tr: "flash", render: () => <S5_Eat f={f} />, cam: [[F.eatfrog, { x: 540, y: 850, z: 1.1 }], [F.sub, { x: 540, y: 950, z: 1.04 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S6_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.battery, 0.08], [F.savelater, 0.08], [F.zeigarnik, 0.08], [F.dofirst, 0.08], [F.eatfrog, 0.1], [F.enjoy, 0.1]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="DO IT FIRST" sub="EAT THE FROG" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="frog" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
