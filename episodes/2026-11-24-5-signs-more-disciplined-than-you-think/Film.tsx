import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FontStyle, ramp, eio, eout, pop, clamp01, lerp, mix, rnd, VW, VH } from "./kit";
import { Narration, Sfx, Cue, Caps, Brand, Chip, Stamp, Outro, FONT, YEL, INKC, Director, Shot, talkFor } from "./factkit";
import { Person, CAST } from "./Humans";
import { WORDS, CHUNKS, TOTAL, ENV, SPK } from "./words";
import { Sky, Shadow, PenText, Header, Cover, LBG0 as BG0, LINK as INK, LGRN as GRN, LRED as RED, LBLU as BLU, LYLW as YLW, LMUT as MUT } from "./listkit";

const F = {
  title: 17, s1: 97, feel: 132, def: 194,
  s2: 275, promise: 311, trust: 396,
  s3: 471, delay: 508, superpower: 556,
  s4: 653, baddays: 689, unmot: 813,
  s5: 859, bounce: 896, again: 1009,
  realize: 1064, sub: 1174,
};
const HOST = { ...CAST[27], skin: "#f8dcc0" };
const hostTalk = (f: number) => talkFor(f, "host", SPK, ENV);
const Narr: React.FC<{ f: number; x?: number; y?: number; s?: number; wave?: 0 | 1; mood?: "happy" | "neutral" | "surprised" }> = ({ f, x = 300, y = 1510, s = 0.78, wave = 0, mood = "happy" }) => (
  <g><Shadow x={x} y={y + 2} w={120 * s} /><g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 5}) scale(${s})`}><Person d={HOST} f={f} seed={27} talk={hostTalk(f)} wave={wave} mood={mood} /></g></g>
);
const Check: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 54 }) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill={GRN} /><path d={`M${-r * 0.44} 0 l${r * 0.3} ${r * 0.34} l${r * 0.6} ${-r * 0.74}`} stroke="#fff" strokeWidth={r * 0.18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Lone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round">
    <circle cx={0} cy={-80} r={30} fill={YEL} /><line x1={0} y1={-50} x2={0} y2={34} /><line x1={0} y1={-24} x2={-30} y2={4} /><line x1={0} y1={-24} x2={30} y2={4} /><line x1={0} y1={34} x2={-26} y2={92} /><line x1={0} y1={34} x2={26} y2={92} />
  </g>
);

const S0_Intro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Narr f={f} x={540} y={1470} s={0.95} wave={f > F.title + 10 && f < F.s1 ? 1 : 0} />
    {f < F.s1 && <g opacity={0.9}><circle cx={540} cy={780} r={120} fill="none" stroke={GRN} strokeWidth={16} /><Check x={540} y={780} r={70} /></g>}
  </g>
);
const S1_Anyway: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s1} kAt={F.feel} n={1} text="DO IT ANYWAY" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.feel, 14))}>
      <g transform="translate(680 840)"><path d="M-120 0 a60 60 0 0 1 24 -74 a56 56 0 0 1 96 -8 a56 56 0 0 1 96 8 a60 60 0 0 1 24 74 a56 56 0 0 1 -72 36 h-96 a56 56 0 0 1 -72 -36 z" fill="#fff" stroke={INK} strokeWidth={6} /><text x={12} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={MUT}>DON'T FEEL</text><text x={12} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill={MUT}>LIKE IT</text></g>
      {f >= F.def && <Check x={720} y={1000} r={48} />}
    </g>
    {f >= F.def && <Chip x={560} y={1240} w={540} label="THAT'S DISCIPLINE" hue={GRN} p={pop(f, F.def, 12)} fs={32} />}
  </g>
);
const S2_Promise: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s2} kAt={F.promise} n={2} text="KEPT PROMISE" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.promise, 14))} transform="translate(700 870)">
      <circle r={96} fill={YLW} stroke={INK} strokeWidth={7} /><circle r={72} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="6 10" />
      <path d="M-30 110 l14 44 l16 -24 l16 24 l14 -44" fill={RED} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Check x={0} y={-4} r={44} />
    </g>
    {f >= F.trust && <Chip x={560} y={1240} w={560} label="BUILDS SELF-TRUST" hue={GRN} p={pop(f, F.trust, 12)} fs={30} />}
  </g>
);
const S3_Delay: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s3} kAt={F.delay} n={3} text="DELAY REWARD" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.delay, 14))}>
      <g transform="translate(600 900)"><rect x={-80} y={-60} width={160} height={120} rx={12} fill={RED} stroke={INK} strokeWidth={6} /><rect x={-80} y={-60} width={160} height={40} rx={12} fill={YLW} stroke={INK} strokeWidth={6} /><line x1={0} y1={-60} x2={0} y2={60} stroke={INK} strokeWidth={6} /><path d="M0 -60 q-40 -44 -70 -20 q20 24 70 20 q50 4 70 -20 q-30 -24 -70 20" fill={YLW} stroke={INK} strokeWidth={5} /></g>
      <g transform="translate(820 880)"><circle r={60} fill="#fff" stroke={INK} strokeWidth={7} /><line x1={0} y1={0} x2={0} y2={-38} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 3})`} /><line x1={0} y1={0} x2={26} y2={0} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 1.2})`} /><circle r={6} fill={INK} /></g>
    </g>
    {f >= F.superpower && <Chip x={560} y={1240} w={560} label="QUIET SUPERPOWER" hue={BLU} p={pop(f, F.superpower, 12)} fs={30} />}
  </g>
);
const S4_ShowUp: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Header f={f} sAt={F.s4} kAt={F.baddays} n={4} text="SHOW UP" />
    <Narr f={f} />
    <g opacity={clamp01(pop(f, F.baddays, 14))}>
      <g transform="translate(700 760)"><path d="M-120 0 a56 56 0 0 1 20 -70 a52 52 0 0 1 90 -6 a52 52 0 0 1 90 10 a50 50 0 0 1 -10 66 z" fill={MUT} stroke={INK} strokeWidth={6} />{[-70, -20, 30, 80].map((dx, i) => <line key={i} x1={dx} y1={20} x2={dx - 14} y2={70} stroke={BLU} strokeWidth={7} strokeLinecap="round" opacity={clamp01(Math.sin(f * 0.3 + i) * 0.5 + 0.7)} />)}</g>
      <Lone x={700} y={1050} s={1.0} />
    </g>
    {f >= F.unmot && <Chip x={560} y={1250} w={580} label="EVEN UNMOTIVATED" hue={GRN} p={pop(f, F.unmot, 12)} fs={30} />}
  </g>
);
const S5_Bounce: React.FC<{ f: number }> = ({ f }) => {
  const t = (f - F.bounce) * 0.08;
  const by = 920 - Math.abs(Math.sin(t)) * 220;
  return (
    <g><Sky /><Header f={f} sAt={F.s5} kAt={F.bounce} n={5} text="BOUNCE BACK" />
      <Narr f={f} />
      <g opacity={clamp01(pop(f, F.bounce, 14))}>
        <line x1={460} y1={1000} x2={940} y2={1000} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <circle cx={700} cy={by} r={46} fill={GRN} stroke={INK} strokeWidth={7} />
        <path d="M660 920 q40 -120 80 0" stroke={MUT} strokeWidth={5} strokeDasharray="4 10" fill="none" />
      </g>
      {f >= F.again && <Chip x={560} y={1240} w={560} label="START AGAIN FAST" hue={GRN} p={pop(f, F.again, 12)} fs={30} />}
    </g>
  );
};
const S6_Recap: React.FC<{ f: number }> = ({ f }) => {
  const items = ["DO IT ANYWAY", "KEPT PROMISE", "DELAY REWARD", "SHOW UP", "BOUNCE BACK"];
  return (
    <g><Sky />
      <Shadow x={880} y={1572} w={95} /><g transform={`translate(880 ${1570 + Math.sin(f * 0.08) * 5}) scale(0.7)`}><Person d={HOST} f={f} seed={27} talk={hostTalk(f)} wave={0} mood="happy" /></g>
      {items.map((it, i) => { const p = pop(f, F.realize + i * 7, 10); return <g key={i} opacity={clamp01(p)} transform={`translate(200 ${540 + i * 112})`}><circle cx={0} cy={-12} r={28} fill={GRN} /><path d="M-13 -12 l10 12 l20 -26" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={56} y={2} fontFamily={FONT} fontWeight={800} fontSize={40} fill={INK}>{it}</text></g>; })}
      {f >= F.realize + 50 && <Stamp f={f} at={F.realize + 50} x={450} y={1250} text="MORE SELF-CONTROL" hue={YEL} fs={46} rot={-5} />}
    </g>
  );
};
const S7_Outro: React.FC<{ f: number }> = ({ f }) => (
  <g><Sky /><Outro f={f} at={F.sub} light /><Narr f={f} x={540} y={1510} s={0.82} wave={1} /></g>
);

export const DisciplinedFilm: React.FC = () => {
  const f = useCurrentFrame();
  const SHOTS: Shot[] = [
    { from: 0, to: F.s1, render: () => <S0_Intro f={f} />, cam: [[0, { x: 540, y: 1000, z: 1.16 }], [F.s1, { x: 540, y: 1000, z: 1.08 }]] },
    { from: F.s1, to: F.s2, tr: "push", render: () => <S1_Anyway f={f} />, cam: [[F.s1, { x: 540, y: 850, z: 1.1 }], [F.def, { x: 560, y: 950, z: 1.08 }], [F.s2, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s2, to: F.s3, tr: "whip", render: () => <S2_Promise f={f} />, cam: [[F.s2, { x: 540, y: 850, z: 1.1 }], [F.trust, { x: 560, y: 950, z: 1.08 }], [F.s3, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s3, to: F.s4, tr: "wipe", render: () => <S3_Delay f={f} />, cam: [[F.s3, { x: 540, y: 850, z: 1.1 }], [F.superpower, { x: 560, y: 950, z: 1.08 }], [F.s4, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s4, to: F.s5, tr: "zoom", render: () => <S4_ShowUp f={f} />, cam: [[F.s4, { x: 540, y: 850, z: 1.1 }], [F.unmot, { x: 560, y: 950, z: 1.08 }], [F.s5, { x: 540, y: 950, z: 1.06 }]] },
    { from: F.s5, to: F.realize, tr: "push", render: () => <S5_Bounce f={f} />, cam: [[F.s5, { x: 540, y: 850, z: 1.1 }], [F.again, { x: 560, y: 950, z: 1.08 }], [F.realize, { x: 540, y: 950, z: 1.05 }]] },
    { from: F.realize, to: F.sub, tr: "flash", render: () => <S6_Recap f={f} />, cam: [[F.realize, { x: 500, y: 900, z: 1.06 }], [F.sub, { x: 540, y: 980, z: 1.02 }]] },
    { from: F.sub, to: TOTAL + 1, tr: "push", render: () => <S7_Outro f={f} />, cam: [[F.sub, { x: 540, y: 1000, z: 1.1 }], [TOTAL, { x: 540, y: 1000, z: 1.0 }]] },
  ];
  const PUNCH: [number, number][] = [[F.feel, 0.08], [F.promise, 0.08], [F.delay, 0.08], [F.baddays, 0.08], [F.bounce, 0.08], [F.realize + 50, 0.12]];
  const SFX: Cue[] = [[F.sub + 34, "click", 0.3]];
  const fade = Math.min(eout(ramp(f, 0, 6)), 1 - ramp(f, TOTAL - 16, TOTAL - 2));
  return (
    <AbsoluteFill style={{ background: BG0 }}>
      <FontStyle />
      <Director f={f} shots={SHOTS} punches={PUNCH} shakes={[]} />
      <svg width={VW} height={VH} viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0 }}>
        <Brand f={f} light />
        <Cover f={f} word="5 SIGNS" sub="YOU'RE DISCIPLINED" />
      </svg>
      <Caps f={f} words={WORDS} chunks={CHUNKS} accent={INK} theme="light" hide={f < 24} />
      <AbsoluteFill style={{ background: BG0, opacity: 1 - fade, pointerEvents: "none" }} />
      <Narration slug="disciplined" total={TOTAL} />
      <Sfx cues={SFX} />
    </AbsoluteFill>
  );
};
