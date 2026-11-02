import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, Heart, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, part2: 89, s1: 127, keepgoing: 162, perf: 225, applause: 281,
  s2: 356, broken: 393, hereyouare: 467,
  s3: 511, cry: 548, courage: 592,
  s4: 685, askhelp: 722, wisdom: 858,
  s5: 899, hope: 936, better: 976, power: 1072,
  ptg: 1120, scar: 1194, stronger: 1256, sub: 1309,
};
const HOST = { ...CAST[43], skin: "#f8dcc0" }; // Marathoner, light skin
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={44} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Sun: React.FC<{ f: number; x: number; y: number; s: number }> = ({ f, x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`rotate(${f * 0.4})`}>{[...Array(12)].map((_, i) => <rect key={i} x={-7} y={-150} width={14} height={54} rx={7} fill={YLW} opacity={0.8} transform={`rotate(${i * 30})`} />)}</g><circle r={80} fill={YLW} stroke={INK} strokeWidth={6} /></g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f >= F.part2 && f < F.s1 && <g transform={`translate(540 760) rotate(-6)`} opacity={clamp01(pop(f, F.part2, 12))}><rect x={-150} y={-54} width={300} height={108} rx={16} fill={INK} /><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={YEL}>PART 2</text></g>}
  </g>
);
const S1_Keep: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.keepgoing} n={1} text="KEEP GOING" />
    <Narr f={f} />
    {/* footprints forward */}
    {[...Array(6)].map((_, i) => <ellipse key={i} cx={430 + i * 80} cy={1000 + (i % 2) * 36} rx={22} ry={34} fill={INK} opacity={clamp01(pop(f, F.keepgoing + i * 5, 10)) * 0.5} transform={`rotate(20 ${430 + i * 80} ${1000})`} />)}
    {f >= F.applause && <Chip x={560} y={1210} w={540} label="NO APPLAUSE NEEDED" hue={GRN} p={pop(f, F.applause, 12)} fs={32} />}
  </g>
);
const S2_Survived: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.broken} n={2} text="SURVIVED" />
    <Narr f={f} mood="neutral" />
    {/* shield, cracked but whole */}
    <g transform="translate(700 920) scale(1.1)" opacity={clamp01(pop(f, F.broken, 14))}>
      <path d="M0 -110 L80 -70 L80 20 Q80 90 0 120 Q-80 90 -80 20 L-80 -70 Z" fill={YLW} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M0 -90 l-16 60 l20 20 l-10 60" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />
    </g>
    {f >= F.hereyouare && <Chip x={560} y={1240} w={520} label="STILL STANDING" hue={GRN} p={pop(f, F.hereyouare, 12)} fs={32} />}
  </g>
);
const S3_Cry: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.cry} n={3} text="YOU CRY" />
    <Narr f={f} mood="neutral" />
    {/* teardrop + heart */}
    <g transform="translate(700 900)" opacity={clamp01(pop(f, F.cry, 14))}>
      <path d="M0 -70 Q 44 -10 44 20 A 44 44 0 1 1 -44 20 Q -44 -10 0 -70 Z" fill={BLU} opacity={0.85} />
      <Heart x={0} y={10} s={1.0} c="#fff" />
    </g>
    {f >= F.courage && <Chip x={560} y={1210} w={520} label="CRYING = COURAGE" hue={BLU} p={pop(f, F.courage, 12)} fs={32} />}
  </g>
);
const S4_Help: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.askhelp} n={4} text="ASK HELP" />
    <Narr f={f} />
    {/* two hands clasping (simplified) */}
    <g transform="translate(700 920)" opacity={clamp01(pop(f, F.askhelp, 14))} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-120 40 q 40 -40 90 -10 q 20 12 40 0" />
      <path d="M120 40 q -40 -40 -90 -10" />
      <circle cx={0} cy={28} r={26} fill={YLW} stroke={INK} strokeWidth={8} />
    </g>
    {f >= F.wisdom && <Chip x={560} y={1230} w={560} label="NEEDING OTHERS = WISDOM" hue={GRN} p={pop(f, F.wisdom, 12)} fs={28} />}
  </g>
);
const S5_Hope: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s5} kAt={F.hope} n={5} text="STILL HOPE" />
    <g transform="translate(540 1020)" opacity={clamp01(pop(f, F.hope, 14))}><Sun f={f} x={0} y={0} s={1.1} /><line x1={-300} y1={70} x2={300} y2={70} stroke={INK} strokeWidth={6} /></g>
    <Narr f={f} x={300} y={1510} s={0.74} mood="happy" />
    {f >= F.better && <Chip x={560} y={1240} w={540} label="YOU STILL BELIEVE" hue={YLW} p={pop(f, F.better, 12)} fs={32} textColor={INK} />}
  </g>
);
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["KEEP GOING", "SURVIVED", "YOU CRY", "ASK HELP", "STILL HOPE"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={44} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.ptg + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(220 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={44} fill={INK}>{it}</text></g>; })}
      {f >= F.scar && <Stamp f={f} at={F.scar} x={440} y={1250} text="STRONGER THAN YOU KNOW" hue={YEL} fs={48} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const Stronger2Film: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Keep f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.applause, { x: 560, y: 950, z: 1.1 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Survived f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.hereyouare, { x: 560, y: 950, z: 1.1 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Cry f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.courage, { x: 560, y: 950, z: 1.1 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_Help f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.wisdom, { x: 560, y: 950, z: 1.1 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.ptg, tr: "push", render: () => <S5_Hope f={f} />, cam: [[F.s5, { x: 540, y: 900, z: 1.1 }], [F.better, { x: 560, y: 980, z: 1.08 }], [F.ptg, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.ptg, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.ptg, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.keepgoing, 0.08], [F.broken, 0.08], [F.cry, 0.08], [F.askhelp, 0.08], [F.hope, 0.08], [F.scar, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 MORE" sub="SIGNS YOU'RE STRONGER" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="stronger2" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
